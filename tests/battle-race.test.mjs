// XP battles (owner, 2026-10-26): whole battles played against the real referee
// (server/battle-referee.mjs) with an in-memory database, so the rules hold end to end:
// +5 right (more in a combo), −2 wrong, 0 skip, most XP wins, level → sudden death,
// triple threat and tag team, revenge, win streaks, giant killer, rival of the week,
// 5-minute invites, leaving finishes you, no question twice, nobody can fake a score.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import {
  addToStats, BREAKER_XP, COMBO, COUNTS, formOf, GIANT_POINTS, IDLE_MS, INVITE_MS, pairPoints, pickQuestions, pointsByQuestion, pointsFor, REVENGE_MS, REVENGE_XP, RIGHT_XP, runOfWins, STREAK_COINS, SUDDEN_MS, SUDDEN_PAUSE_MS, tierFor, weekOf, WIN_BONUS_XP, WRONG_XP,
} from '../api/_battle-rules.mjs';
import { handleBattle } from '../server/battle-referee.mjs';
import * as app from '../src/data/battle-race-rules.ts';
import { mergeMovedStats } from '../server/battle-move.mjs';
import { payBattleStreak, handleCoinAction } from '../server/coin-bank.mjs';
import { memoryAdmin } from './helpers/memory-admin.mjs';

const { BATTLE_RULES } = app;

const read = (file) => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'));
const BANK = read('public/battle-bank/hb2-biochemistry.json');
const COURSE = { kind: 'hb', id: 'hb2-biochemistry', name: 'Biochemistry', topicIds: ['fatty-acid-biosynthesis'], topicNames: ['Fatty Acid Biosynthesis'] };

function memoryStore() {
  const docs = new Map();
  let version = 0;
  const put = (path, data) => docs.set(path, { data: structuredClone(data), version: String(++version) });
  const conflict = () => Object.assign(new Error('precondition'), { code: 9 });
  const store = {
    docs,
    notes: [],
    async getRoom(id) { const d = docs.get(`rooms/${id}`); return d ? { room: structuredClone(d.data), version: d.version } : null; },
    async saveRoom(room, v) { if (docs.get(`rooms/${room.id}`)?.version !== v) throw conflict(); put(`rooms/${room.id}`, room); },
    async createRoom(room, key) { put(`keys/${room.id}`, key); put(`rooms/${room.id}`, room); },
    async getKey(id) { return docs.get(`keys/${id}`)?.data ?? null; },
    async getStats(uid) { const d = docs.get(`stats/${uid}`); return d ? { stats: structuredClone(d.data), version: d.version } : null; },
    async saveStats(uid, stats, v) { if ((docs.get(`stats/${uid}`)?.version ?? null) !== v) throw conflict(); put(`stats/${uid}`, stats); },
    async openRooms(uid) { return [...docs].filter(([k, d]) => k.startsWith('rooms/') && d.data.players.includes(uid) && d.data.open).map(([, d]) => structuredClone(d.data)); },
    async notify(to, note) { store.notes.push({ to, ...note }); },
    coins: [],
    async payCoins(uid, room) { store.coins.push({ uid, room }); },
  };
  return store;
}

function game(store = memoryStore()) {
  let clock = 1_800_000_000_000;
  const call = (uid, body) => handleBattle({ uid, body, store, loadBank: async (id) => (id === BANK.id ? BANK : null), now: () => clock });
  return { store, call, tick: (ms) => { clock += ms; }, now: () => clock };
}

async function started(g, options = {}) {
  const { room } = await g.call('amaAmaAma', { action: 'create', opponent: { uid: 'kofiKofiK', name: 'kofi' }, course: COURSE, count: 10, difficulty: 'mixed', ...options });
  await g.call('kofiKofiK', { action: 'accept', id: room.id });
  await g.call('amaAmaAma', { action: 'ready', id: room.id });
  const live = await g.call('kofiKofiK', { action: 'ready', id: room.id });
  g.tick(5_000);
  return live.room;
}

const keyOf = (g, id) => g.store.docs.get(`keys/${id}`).data.answers;

test('the app and the server agree on the rules', () => {
  assert.equal(BATTLE_RULES.right, RIGHT_XP);
  assert.equal(BATTLE_RULES.wrong, WRONG_XP);
  assert.equal(BATTLE_RULES.winBonus, WIN_BONUS_XP);
  assert.deepEqual(BATTLE_RULES.counts, COUNTS);
  assert.equal(BATTLE_RULES.inviteMinutes * 60_000, INVITE_MS);
  assert.equal(BATTLE_RULES.idleSeconds * 1000, IDLE_MS);
  assert.deepEqual(BATTLE_RULES.combo, COMBO);
  assert.deepEqual([BATTLE_RULES.revenge, BATTLE_RULES.revengeHours * 3_600_000, BATTLE_RULES.breaker, BATTLE_RULES.giantPoints, BATTLE_RULES.streakCoins, BATTLE_RULES.suddenSeconds * 1000], [REVENGE_XP, REVENGE_MS, BREAKER_XP, GIANT_POINTS, STREAK_COINS, SUDDEN_MS]);
  for (const marks of ['rrrrrr', 'rrwrrrs', 'sw']) assert.deepEqual(app.pointsByQuestion(marks), pointsByQuestion(marks));
  for (const a of [5, 6, 8, null, -2]) for (const b of [5, 6, 8, null, -2]) assert.equal(app.pairPoints(a, b), pairPoints(a, b));
  assert.equal(app.battleWeek(1_800_000_000_000), weekOf(1_800_000_000_000));
});

test('fatty acid biosynthesis is in the biochemistry battle bank', () => {
  const index = read('public/battle-bank/index.json');
  const biochemistry = index.courses.find((course) => course.id === 'hb2-biochemistry');
  const topic = biochemistry.topics.find((item) => item.id === 'fatty-acid-biosynthesis');
  assert.ok(topic, 'Fatty Acid Biosynthesis is offered');
  assert.ok(topic.easy + topic.medium + topic.hard + topic.unrated >= 30, 'enough for a 30-question battle');
});

test('questions: the chosen topics only, never twice, the chosen difficulty first', () => {
  const { questions, answers, note } = pickQuestions(BANK, { topicIds: ['fatty-acid-biosynthesis'], difficulty: 'medium', count: 30, seed: 'x' });
  assert.equal(questions.length, 30);
  assert.equal(new Set(questions.map((q) => q.id)).size, 30, 'no repeats');
  assert.equal(new Set(questions.map((q) => q.prompt)).size, 30, 'no repeated prompts');
  assert.ok(questions.every((q) => q.topic === 'fatty-acid-biosynthesis'));
  assert.ok(questions.every((q) => q.level === 'medium'));
  assert.equal(note, null);
  assert.ok(questions.every((q) => !('answer' in q)), 'the players never get the answers');
  answers.forEach((answer, i) => assert.ok(answer >= 0 && answer < questions[i].options.length));
  // Hard has only a few on this topic: topped up from the nearest level, and the room says so.
  const hard = pickQuestions(BANK, { topicIds: ['fatty-acid-biosynthesis'], difficulty: 'hard', count: 20, seed: 'y' });
  assert.equal(hard.questions.length, 20);
  assert.match(hard.note, /Hard/);
  assert.ok(hard.questions.filter((q) => q.level === 'hard').length >= 1);
  // The same seed gives both players the same battle.
  assert.deepEqual(pickQuestions(BANK, { topicIds: [], difficulty: 'mixed', count: 10, seed: 's' }), pickQuestions(BANK, { topicIds: [], difficulty: 'mixed', count: 10, seed: 's' }));
});

test('a whole battle: +5 right, −2 wrong, 0 skip; most XP wins and takes the bonus', async () => {
  const g = game();
  const room = await started(g);
  const key = keyOf(g, room.id);
  assert.equal(room.status, 'live');
  assert.equal(room.answers, null, 'answers are hidden while playing');
  const wrong = (i) => (key[i] + 1) % room.questions[i].options.length;
  for (let i = 0; i < 10; i++) {
    g.tick(1_000);
    // Ama: all right except question 3 wrong and 4 skipped. Kofi: right on the even ones, wrong on the odd ones.
    await g.call('amaAmaAma', { action: 'answer', id: room.id, index: i, pick: i === 3 ? wrong(i) : i === 4 ? 'skip' : key[i] });
    await g.call('kofiKofiK', { action: 'answer', id: room.id, index: i, pick: i % 2 ? wrong(i) : key[i] });
  }
  const { room: done } = await g.call('amaAmaAma', { action: 'get', id: room.id });
  assert.equal(done.status, 'done');
  assert.equal(done.sides.amaAmaAma.score, 5 + 5 + 6 - 2 + 0 + 5 + 5 + 6 + 6 + 8);
  assert.equal(done.sides.kofiKofiK.score, 5 * RIGHT_XP + 5 * WRONG_XP);
  assert.equal(done.sides.amaAmaAma.marks, 'rrrwsrrrrr');
  assert.equal(done.winner, 'amaAmaAma');
  assert.deepEqual(done.xp, { amaAmaAma: 44 + WIN_BONUS_XP, kofiKofiK: 15 });
  assert.deepEqual(done.answers, key, 'answers are shown once it is over');
  const stats = g.store.docs.get('stats/amaAmaAma').data;
  assert.equal(stats.wins, 1);
  assert.equal(stats.points, pointsFor('win', done));
  assert.equal(g.store.docs.get('stats/kofiKofiK').data.losses, 1);
});

test('combo: the 3rd right in a row is worth 6, the 5th 8, and a wrong answer or a skip ends it', () => {
  assert.deepEqual(pointsByQuestion('rrrrrrwrrrsr'), [5, 5, 6, 6, 8, 8, -2, 5, 5, 6, null, 5]);
});

/** Everyone answers every question: `plan` gives each player's marks, e.g. { ama: 'rrw…' }. */
async function play(g, room, plan) {
  const key = keyOf(g, room.id);
  for (const [uid, marks] of Object.entries(plan)) {
    for (const [i, mark] of [...marks].entries()) {
      g.tick(1_000);
      const pick = mark === 's' ? 'skip' : mark === 'r' ? key[i] : (key[i] + 1) % room.questions[i].options.length;
      await g.call(uid, { action: 'answer', id: room.id, index: i, pick });
    }
  }
  return (await g.call(room.players[0], { action: 'get', id: room.id })).room;
}
const ALL = 'r'.repeat(10);
const NONE = 's'.repeat(10);
const spareOf = (g, id) => g.store.docs.get(`keys/${id}`).data.spare;

test('level on XP: sudden death, and the first right answer wins', async () => {
  const g = game();
  const room = await started(g);
  const level = await play(g, room, { amaAmaAma: ALL, kofiKofiK: ALL });
  assert.equal(level.status, 'live');
  assert.equal(level.winner, null);
  assert.ok(!level.questions.some((question) => question.id === level.sudden.question.id), 'a new question');
  assert.ok(!('answer' in level.sudden.question) && level.answers === null, 'its answer stays on the server');
  const [first, second] = spareOf(g, room.id);
  await assert.rejects(g.call('amaAmaAma', { action: 'sudden', id: room.id, round: 0, pick: first.answer }), /countdown/);
  g.tick(SUDDEN_PAUSE_MS);
  // Both wrong: nobody wins it, so another question follows.
  const wrong = (spare) => (spare.answer + 1) % spare.question.options.length;
  const miss = await g.call('amaAmaAma', { action: 'sudden', id: room.id, round: 0, pick: wrong(first) });
  assert.deepEqual(miss.result, { right: false, correct: first.answer });
  await assert.rejects(g.call('amaAmaAma', { action: 'sudden', id: room.id, round: 0, pick: first.answer }), /already answered/);
  const { room: next } = await g.call('kofiKofiK', { action: 'sudden', id: room.id, round: 0, pick: wrong(first) });
  assert.equal(next.sudden.round, 1);
  g.tick(SUDDEN_PAUSE_MS);
  const { room: done } = await g.call('kofiKofiK', { action: 'sudden', id: room.id, round: 1, pick: second.answer });
  assert.equal(done.status, 'done');
  assert.equal(done.winner, 'kofiKofiK');
  assert.deepEqual(done.xp, { amaAmaAma: 70, kofiKofiK: 70 + WIN_BONUS_XP });
  assert.deepEqual(done.sudden.past.map((item) => item.winner), [null, 'kofiKofiK']);
});

test('sudden death nobody answers runs out as a draw, and leaving it hands over the win', async () => {
  const g = game();
  const room = await started(g);
  await play(g, room, { amaAmaAma: ALL, kofiKofiK: ALL });
  let latest;
  for (let round = 0; round < 3; round++) {
    g.tick(SUDDEN_PAUSE_MS + SUDDEN_MS + 1);
    latest = (await g.call('amaAmaAma', { action: 'get', id: room.id })).room;
  }
  assert.equal(latest.status, 'done');
  assert.equal(latest.winner, 'draw');
  assert.equal(g.store.docs.get('stats/amaAmaAma').data.draws, 1);

  const again = game();
  const other = await started(again);
  await play(again, other, { amaAmaAma: ALL, kofiKofiK: ALL });
  const { room: done } = await again.call('amaAmaAma', { action: 'leave', id: other.id });
  assert.equal(done.winner, 'kofiKofiK');
});

test('level with someone who left: the one still here wins', async () => {
  const g = game();
  const room = await started(g);
  await g.call('amaAmaAma', { action: 'leave', id: room.id });
  const done = await play(g, room, { kofiKofiK: NONE });
  assert.equal(done.winner, 'kofiKofiK');
  assert.equal(done.sudden, null);
});

test('tag team: a question scores the average of the two answers', () => {
  const [right, wrong, skip] = [5, -2, null];
  assert.equal(pairPoints(right, right), 5);
  assert.equal(pairPoints(right, skip), 2.5);
  assert.equal(pairPoints(right, wrong), 2);
  assert.equal(pairPoints(wrong, right), 2);
  assert.equal(pairPoints(skip, skip), 0);
  assert.equal(pairPoints(wrong, skip), -1);
  assert.equal(pairPoints(wrong, wrong), -2);
});

async function group(g, body) {
  const { room } = await g.call('amaAmaAma', { action: 'create', course: COURSE, count: 10, difficulty: 'mixed', ...body });
  const guests = room.players.slice(1);
  for (const uid of guests) await g.call(uid, { action: 'accept', id: room.id });
  let live;
  for (const uid of room.players) live = await g.call(uid, { action: 'ready', id: room.id });
  g.tick(5_000);
  return live.room;
}

test('tag team: two against two, one shared score, and both winners take the bonus', async () => {
  const g = game();
  const room = await group(g, { mode: 'tag', partner: { uid: 'efuaEfuaE' }, opponents: [{ uid: 'kofiKofiK' }, { uid: 'yawYawYaw' }] });
  assert.equal(room.status, 'live');
  assert.deepEqual(room.teams, { amaAmaAma: 'a', efuaEfuaE: 'a', kofiKofiK: 'b', yawYawYaw: 'b' });
  const done = await play(g, room, { amaAmaAma: `rrwws${'s'.repeat(5)}`, efuaEfuaE: `rswss${'s'.repeat(5)}`, kofiKofiK: NONE, yawYawYaw: NONE });
  const stats = (uid) => g.store.docs.get(`stats/${uid}`).data;
  // 5 + 2.5 − 2 − 1 = 4.5 against 0.
  assert.equal(stats('amaAmaAma').recent[0].mine, 4.5);
  assert.equal(stats('yawYawYaw').recent[0].theirs, 4.5);
  assert.equal(app.sideScore([done.sides.amaAmaAma, done.sides.efuaEfuaE], 10), 4.5, 'the app shows the same score');
  assert.deepEqual(done.winners, ['amaAmaAma', 'efuaEfuaE']);
  // XP is each player's own answers, plus the bonus.
  assert.deepEqual(done.xp, { amaAmaAma: 6 + WIN_BONUS_XP, efuaEfuaE: 3 + WIN_BONUS_XP, kofiKofiK: 0, yawYawYaw: 0 });
  assert.equal(stats('efuaEfuaE').wins, 1);
  assert.equal(stats('yawYawYaw').losses, 1);
  assert.equal(stats('yawYawYaw').revenge, undefined, 'revenge is one on one');
});

test('tag team: a question counts once both teammates have answered it', async () => {
  const g = game();
  const room = await group(g, { mode: 'tag', partner: { uid: 'efuaEfuaE' }, opponents: [{ uid: 'kofiKofiK' }, { uid: 'yawYawYaw' }] });
  const key = keyOf(g, room.id);
  const { room: half } = await g.call('amaAmaAma', { action: 'answer', id: room.id, index: 0, pick: key[0] });
  const score = (from) => app.sideScore([from.sides.amaAmaAma, from.sides.efuaEfuaE], 10);
  assert.equal(score(half), 0);
  const { room: left } = await g.call('efuaEfuaE', { action: 'leave', id: room.id });
  assert.equal(score(left), 2.5, 'one who left has skipped the rest');
});

test('triple threat: everyone for themselves, one winner, and only the level two play sudden death', async () => {
  const g = game();
  const room = await group(g, { mode: 'triple', opponents: [{ uid: 'kofiKofiK' }, { uid: 'yawYawYaw' }] });
  const level = await play(g, room, { amaAmaAma: ALL, kofiKofiK: NONE, yawYawYaw: ALL });
  assert.deepEqual(level.sudden.players, ['amaAmaAma', 'yawYawYaw']);
  g.tick(SUDDEN_PAUSE_MS);
  const [spare] = spareOf(g, room.id);
  await assert.rejects(g.call('kofiKofiK', { action: 'sudden', id: room.id, round: 0, pick: spare.answer }), /not in this/);
  const { room: done } = await g.call('yawYawYaw', { action: 'sudden', id: room.id, round: 0, pick: spare.answer });
  assert.deepEqual(done.winners, ['yawYawYaw']);
  assert.equal(g.store.docs.get('stats/kofiKofiK').data.losses, 1);
  assert.equal(g.store.docs.get('stats/amaAmaAma').data.losses, 1);
});

test('a group starts only when everyone is in, and one no ends the invite', async () => {
  const g = game();
  const make = () => g.call('amaAmaAma', { action: 'create', mode: 'triple', opponents: [{ uid: 'kofiKofiK' }, { uid: 'yawYawYaw' }], course: COURSE, count: 10, difficulty: 'mixed' });
  const { room } = await make();
  assert.deepEqual(g.store.notes.map((note) => note.to), ['kofiKofiK', 'yawYawYaw']);
  assert.equal((await g.call('kofiKofiK', { action: 'accept', id: room.id })).room.status, 'invited');
  const { room: off } = await g.call('yawYawYaw', { action: 'decline', id: room.id });
  assert.deepEqual([off.status, off.declinedBy], ['declined', 'yawYawYaw']);
  const { room: next } = await make();
  await g.call('kofiKofiK', { action: 'accept', id: next.id });
  assert.equal((await g.call('yawYawYaw', { action: 'accept', id: next.id })).room.status, 'lobby');
  for (const body of [{ mode: 'triple', opponents: [{ uid: 'kofiKofiK' }] }, { mode: 'tag', partner: { uid: 'kofiKofiK' }, opponents: [{ uid: 'kofiKofiK' }, { uid: 'yawYawYaw' }] }, { mode: 'triple', opponents: [{ uid: 'amaAmaAma' }, { uid: 'yawYawYaw' }] }, { mode: 'constructor' }]) {
    await assert.rejects(g.call('amaAmaAma', { action: 'create', course: COURSE, count: 10, difficulty: 'mixed', ...body }), { status: 400 });
  }
});

/** One duel that `winner` wins. */
async function duel(g, from, to, winner) {
  const { room } = await g.call(from, { action: 'create', opponent: { uid: to, name: to }, name: from, course: COURSE, count: 10, difficulty: 'easy' });
  await g.call(to, { action: 'accept', id: room.id });
  await g.call(from, { action: 'ready', id: room.id });
  await g.call(to, { action: 'ready', id: room.id });
  g.tick(5_000);
  return play(g, room, { [winner]: ALL, [winner === from ? to : from]: NONE });
}
const kinds = (room, uid) => room.bonuses[uid].map((bonus) => bonus.kind);

test('revenge: a loser has 24 hours, winning pays 10 more, and it settles the matter', async () => {
  const g = game();
  await duel(g, 'kofiKofiK', 'amaAmaAma', 'kofiKofiK');
  const back = await duel(g, 'amaAmaAma', 'kofiKofiK', 'amaAmaAma');
  assert.deepEqual(back.revenge, ['amaAmaAma']);
  assert.equal(back.xp.amaAmaAma, 70 + WIN_BONUS_XP + REVENGE_XP);
  // Losing to someone taking revenge opens no new one, so wins can't be traded all day.
  assert.deepEqual((await duel(g, 'kofiKofiK', 'amaAmaAma', 'kofiKofiK')).revenge, []);
  g.tick(REVENGE_MS + 1);
  const late = await duel(g, 'amaAmaAma', 'kofiKofiK', 'amaAmaAma');
  assert.deepEqual(kinds(late, 'amaAmaAma'), ['win']);
});

test('win streaks: 5 in a row pays coins, and ending one pays the breaker', async () => {
  const g = game();
  for (let i = 0; i < 5; i++) await duel(g, 'amaAmaAma', i % 2 ? 'yawYawYaw' : 'kofiKofiK', 'amaAmaAma');
  assert.equal(g.store.docs.get('stats/amaAmaAma').data.streak, 5);
  assert.deepEqual(g.store.coins.map((item) => item.uid), ['amaAmaAma']);
  const ended = await duel(g, 'efuaEfuaE', 'amaAmaAma', 'efuaEfuaE');
  assert.deepEqual(ended.form.amaAmaAma, { last: ['win', 'win', 'win', 'win', 'win'], streak: 5, coinsToday: true, bounty: 0 });
  assert.ok(kinds(ended, 'efuaEfuaE').includes('breaker'));
  assert.equal(g.store.docs.get('stats/amaAmaAma').data.streak, 0);
  assert.equal(g.store.docs.get('stats/amaAmaAma').data.bestStreak, 5);
  // Records from before streaks work theirs out, and a draw does not end a run.
  assert.equal(runOfWins([{ result: 'win' }, { result: 'draw' }, { result: 'win' }, { result: 'loss' }]), 2);
  assert.deepEqual(formOf(null, 0), { last: [], streak: 0, coinsToday: false, bounty: 0 });
});

test('giant killer: beating a higher tier earns 2 more battle points', async () => {
  const g = game();
  await g.store.saveStats('kofiKofiK', { wins: 9, losses: 0, draws: 0, points: 27, played: 9, recent: [] }, null);
  const done = await duel(g, 'amaAmaAma', 'kofiKofiK', 'amaAmaAma');
  assert.ok(kinds(done, 'amaAmaAma').includes('giant'));
  assert.equal(g.store.docs.get('stats/amaAmaAma').data.points, 3 + GIANT_POINTS);
});

test('rival of the week: the running score with whoever you battle most, new every Monday', async () => {
  const g = game();
  await duel(g, 'amaAmaAma', 'kofiKofiK', 'amaAmaAma');
  await duel(g, 'amaAmaAma', 'yawYawYaw', 'amaAmaAma');
  const second = await duel(g, 'kofiKofiK', 'amaAmaAma', 'kofiKofiK');
  assert.deepEqual([second.week.wins, second.week.losses], [0, 1], 'the room knows the score before it');
  const { week } = g.store.docs.get('stats/amaAmaAma').data;
  const rival = app.rivalOfWeek(week, g.now());
  assert.deepEqual([rival.uid, rival.wins, rival.losses], ['kofiKofiK', 1, 1]);
  assert.equal(app.rivalOfWeek(week, g.now() + 7 * 86_400_000), null);
  assert.equal(weekOf(Date.parse('2026-12-27T23:59:00Z')), '2026-12-21');
  assert.equal(weekOf(Date.parse('2026-12-28T00:00:00Z')), '2026-12-28');
});

test('the 5-win coins are paid by the server only, once a day', async () => {
  const mainAdmin = memoryAdmin({ 'users/ama': { username: 'ama_k', coins: 5 } });
  const now = Date.parse('2026-12-27T12:00:00Z');
  assert.equal((await payBattleStreak({ mainAdmin, uid: 'ama', roomId: 'rabc123456', now })).body.balance, 5 + STREAK_COINS);
  assert.equal((await payBattleStreak({ mainAdmin, uid: 'ama', roomId: 'rabc123456', now })).body.balance, null);
  assert.equal((await payBattleStreak({ mainAdmin, uid: 'ama', roomId: 'rother12345', now })).status, 429);
  assert.equal((await handleCoinAction({ mainAdmin, liveAdmin: null, uid: 'ama', body: { kind: 'battle', ref: 'rfake123456' }, now })).status, 400);
});

test('a record from before match types still adds up, and a moved record keeps its run', () => {
  const room = { id: 'rold1234567', status: 'done', players: ['a', 'b'], challenger: { uid: 'a', name: 'ama' }, opponent: { uid: 'b', name: 'kofi' }, count: 10, difficulty: 'easy', endedAt: 1_800_000_000_000, winner: 'a', sides: { a: { score: 10 }, b: { score: 5 } } };
  const stats = addToStats({ wins: 2, losses: 0, draws: 0, points: 6, played: 2, recent: [{ id: 'x', result: 'win' }, { id: 'y', result: 'win' }] }, room, 'a');
  assert.equal(stats.streak, 3);
  assert.equal(stats.recent[0].withName, 'kofi');
  assert.equal(mergeMovedStats({ wins: 3, losses: 1, streak: 3, recent: [] }, { wins: 1, losses: 0, streak: 1, recent: [] }).streak, 4);
  assert.equal(mergeMovedStats({ wins: 3, losses: 1, streak: 3, recent: [] }, { wins: 1, losses: 1, streak: 1, recent: [] }).streak, 1);
});

test('scores cannot be faked: only the next question, only real options, no replays', async () => {
  const g = game();
  const room = await started(g);
  const key = keyOf(g, room.id);
  await assert.rejects(g.call('amaAmaAma', { action: 'answer', id: room.id, index: 5, pick: key[5] }), /already been answered/);
  await assert.rejects(g.call('amaAmaAma', { action: 'answer', id: room.id, index: 0, pick: 9 }), /Pick an option/);
  await g.call('amaAmaAma', { action: 'answer', id: room.id, index: 0, pick: key[0] });
  g.tick(1_000);
  await assert.rejects(g.call('amaAmaAma', { action: 'answer', id: room.id, index: 0, pick: key[0] }), /already been answered/);
  await assert.rejects(g.call('someoneElse', { action: 'answer', id: room.id, index: 0, pick: key[0] }), /could not be found/);
  const { room: now } = await g.call('amaAmaAma', { action: 'get', id: room.id });
  assert.equal(now.sides.amaAmaAma.score, RIGHT_XP);
  // Nothing about a score is taken from the request.
  await g.call('amaAmaAma', { action: 'answer', id: room.id, index: 1, pick: key[1], score: 999 });
  assert.equal((await g.call('amaAmaAma', { action: 'get', id: room.id })).room.sides.amaAmaAma.score, 2 * RIGHT_XP);
});

test('no answers before the countdown ends', async () => {
  const g = game();
  const { room } = await g.call('amaAmaAma', { action: 'create', opponent: { uid: 'kofiKofiK' }, course: COURSE, count: 10, difficulty: 'easy' });
  await g.call('kofiKofiK', { action: 'accept', id: room.id });
  await g.call('amaAmaAma', { action: 'ready', id: room.id });
  await g.call('kofiKofiK', { action: 'ready', id: room.id });
  await assert.rejects(g.call('amaAmaAma', { action: 'answer', id: room.id, index: 0, pick: 0 }), /countdown/);
});

test('a challenge expires after 5 minutes', async () => {
  const g = game();
  const { room } = await g.call('amaAmaAma', { action: 'create', opponent: { uid: 'kofiKofiK' }, course: COURSE, count: 20, difficulty: 'mixed' });
  assert.equal(g.store.notes.length, 1, 'the other player is told');
  g.tick(INVITE_MS + 1);
  await assert.rejects(g.call('kofiKofiK', { action: 'accept', id: room.id }), /expired/);
  assert.equal((await g.call('kofiKofiK', { action: 'get', id: room.id })).room.status, 'expired');
  assert.deepEqual((await g.call('kofiKofiK', { action: 'mine' })).rooms, []);
});

test('leaving mid-battle finishes you where you are; going quiet does too', async () => {
  const g = game();
  const room = await started(g);
  const key = keyOf(g, room.id);
  await g.call('amaAmaAma', { action: 'answer', id: room.id, index: 0, pick: key[0] });
  await g.call('amaAmaAma', { action: 'leave', id: room.id });
  for (let i = 0; i < 3; i++) {
    g.tick(1_000);
    await g.call('kofiKofiK', { action: 'answer', id: room.id, index: i, pick: key[i] });
  }
  g.tick(IDLE_MS + 1);
  const { room: done } = await g.call('kofiKofiK', { action: 'get', id: room.id });
  assert.equal(done.status, 'done');
  assert.equal(done.sides.amaAmaAma.left, true);
  assert.equal(done.sides.kofiKofiK.left, true);
  assert.equal(done.winner, 'kofiKofiK');
});

test('a rematch points the old room at the new one', async () => {
  const g = game();
  const room = await started(g);
  await g.call('amaAmaAma', { action: 'leave', id: room.id });
  await g.call('kofiKofiK', { action: 'leave', id: room.id });
  const { room: next } = await g.call('kofiKofiK', { action: 'create', opponent: { uid: 'amaAmaAma' }, course: COURSE, count: 10, difficulty: 'mixed', rematchOf: room.id });
  assert.equal((await g.call('amaAmaAma', { action: 'get', id: room.id })).room.rematch, next.id);
});

test('tiers climb with battle points', () => {
  assert.equal(tierFor(0).name, 'Bronze');
  assert.equal(tierFor(10).name, 'Silver');
  assert.equal(tierFor(24).next.needed, 1);
  assert.equal(tierFor(500).name, 'Apex');
  assert.equal(tierFor(500).next, null);
  assert.equal(pointsFor('win', { difficulty: 'hard', count: 30 }), 5);
  assert.equal(pointsFor('draw', { difficulty: 'easy', count: 10 }), 1);
  assert.equal(pointsFor('loss', { difficulty: 'hard', count: 30 }), 0);
});
