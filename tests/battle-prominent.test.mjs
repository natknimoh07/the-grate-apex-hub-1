// Battles in more places (owner, 2026-12-27): the challenge pop-up, "battle a friend on this",
// profiles and chats, sharing a win, and the weekly board.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { addToBoard, BOARD_WINS_EACH, boardFor, rankBoard, wearsCrown, weekOf } from '../api/_battle-rules.mjs';
import { handleBattle } from '../server/battle-referee.mjs';
import { inviteToShow, invitesToCheck, QUIET } from '../src/data/battle-invite-rules.ts';
import { LEAST_BATTLE, topicsOfLesson } from '../src/data/battle-start-rules.ts';
import { winCard, winMessage, winShare } from '../src/data/battle-win-rules.ts';

const read = (file) => JSON.parse(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'));
const NOW = 1_800_000_000_000;

/** A finished one-on-one; `winner` null: a draw. */
const battle = (a, b, winner, at = NOW) => ({
  id: `r${at}`, players: [a, b], names: { [a]: a, [b]: b }, challenger: { uid: a, name: a }, opponent: { uid: b, name: b },
  winner: winner ?? 'draw', winners: winner ? [winner] : [], count: 10, difficulty: 'mixed', course: { name: 'Physiology' }, startAt: at - 60_000, endedAt: at,
  sides: { [a]: { score: 10 }, [b]: { score: 5 } },
});

test('the board counts wins, losses and draws, best first, and per class', () => {
  const classOf = { ama: 'HB2', kofi: 'HB2', esi: 'HB1' };
  let board = null;
  for (const room of [battle('ama', 'kofi', 'ama'), battle('ama', 'esi', 'esi', NOW + 1), battle('ama', 'esi', 'ama', NOW + 2), battle('kofi', 'esi', null, NOW + 3)]) board = addToBoard(board, room, classOf);
  assert.equal(board.of, weekOf(NOW));
  assert.deepEqual(rankBoard(board).map((row) => [row.uid, row.wins, row.losses, row.draws, row.place]), [['ama', 2, 1, 0, 1], ['esi', 1, 1, 1, 2]]);
  const mine = boardFor(board, 'esi');
  assert.equal(mine.myClass, 'HB1');
  assert.deepEqual(mine.tables.map((table) => [table.id, table.total]), [['HB1', 1], ['HB2', 1], ['all', 2]]);
  assert.equal(mine.tables[2].mine.place, 2);
  assert.ok(wearsCrown(board, 'ama') && wearsCrown(board, 'esi'));
  assert.ok(!wearsCrown(board, 'kofi') && !wearsCrown(board, 'nobody') && !wearsCrown(null, 'ama'));
});

test('beating the same person over and over stops counting', () => {
  let board = null;
  for (let i = 0; i < BOARD_WINS_EACH + 4; i++) board = addToBoard(board, battle('ama', 'kofi', 'ama', NOW + i));
  assert.equal(board.rows.ama.wins, BOARD_WINS_EACH);
  board = addToBoard(board, battle('ama', 'esi', 'ama', NOW + 50));
  assert.equal(board.rows.ama.wins, BOARD_WINS_EACH + 1, 'someone else still counts');
});

const BANK = read('public/battle-bank/hb2-biochemistry.json');
/** The referee with an in-memory database; `clash`: how many board saves lose a race first. */
function referee({ clash = 0, broken = false } = {}) {
  const docs = new Map();
  let version = 0;
  let lost = clash;
  let clock = NOW;
  const get = (path) => docs.get(path);
  const put = (path, data) => docs.set(path, { data: structuredClone(data), version: String(++version) });
  const store = {
    async getRoom(id) { const d = get(`rooms/${id}`); return d && { room: structuredClone(d.data), version: d.version }; },
    async saveRoom(room) { put(`rooms/${room.id}`, room); },
    async createRoom(room, key) { put(`keys/${room.id}`, key); put(`rooms/${room.id}`, room); },
    async getKey(id) { return get(`keys/${id}`)?.data ?? null; },
    async getStats(uid) { const d = get(`stats/${uid}`); return d ? { stats: structuredClone(d.data), version: d.version } : null; },
    async saveStats(uid, stats) { put(`stats/${uid}`, stats); },
    async openRooms() { return []; },
    async notify() {},
    async payCoins() {},
    async getBoard(week) { if (broken) throw new Error('down'); const d = get(`boards/${week}`); return d ? { board: structuredClone(d.data), version: d.version } : null; },
    async saveBoard(week, board) { if (lost-- > 0) throw Object.assign(new Error('precondition'), { code: 9 }); put(`boards/${week}`, board); },
    async classOf(uid) { return uid === 'amaAmaAma' ? 'HB2' : null; },
  };
  const call = (uid, body) => handleBattle({ uid, body, store, loadBank: async () => BANK, now: () => clock });
  /** Ama wins 5 to 0 by leaving after one right answer, once Kofi has left with none. */
  const play = async () => {
    const { room } = await call('amaAmaAma', { action: 'create', opponent: { uid: 'kofiKofiK', name: 'kofi' }, course: { kind: 'hb', id: BANK.id, name: 'Biochemistry', topicIds: [], topicNames: [] }, count: 10, difficulty: 'mixed' });
    await call('kofiKofiK', { action: 'accept', id: room.id });
    await call('amaAmaAma', { action: 'ready', id: room.id });
    await call('kofiKofiK', { action: 'ready', id: room.id });
    clock += 5_000;
    await call('amaAmaAma', { action: 'answer', id: room.id, index: 0, pick: get(`keys/${room.id}`).data.answers[0] });
    await call('kofiKofiK', { action: 'leave', id: room.id });
    return { invited: room, ended: (await call('amaAmaAma', { action: 'leave', id: room.id })).room };
  };
  return { call, play, store };
}

test('a finished battle goes on the board, once, even when two finish together', async () => {
  const game = referee({ clash: 2 });
  const { ended } = await game.play();
  assert.equal(ended.winner, 'amaAmaAma');
  await game.call('amaAmaAma', { action: 'get', id: ended.id });
  const { tables, myClass } = await game.call('amaAmaAma', { action: 'board' });
  assert.equal(myClass, 'HB2');
  assert.deepEqual(tables.map((table) => [table.id, table.top.map((row) => row.wins)]), [['HB2', [1]], ['all', [1]]]);
  // The crown shows on the next invite and on the winner's profile.
  const next = await game.play();
  assert.equal(next.invited.form.amaAmaAma.crown, true);
  assert.ok(!('crown' in next.invited.form.kofiKofiK));
  const seen = await game.call('kofiKofiK', { action: 'record', uid: 'amaAmaAma' });
  assert.equal(seen.crown, true);
  assert.equal(seen.played, 2);
  assert.deepEqual(seen.week, { wins: 0, losses: 2 }, 'from the side of whoever is looking');
});

test('a problem with the board never spoils a battle', async () => {
  const quiet = console.error;
  console.error = () => {};
  try {
    const game = referee({ broken: true });
    assert.equal((await game.play()).ended.winner, 'amaAmaAma');
    assert.equal((await game.store.getStats('amaAmaAma')).stats.wins, 1);
    assert.equal((await game.call('kofiKofiK', { action: 'record', uid: 'amaAmaAma' })).crown, false);
  } finally { console.error = quiet; }
});

test('the pop-up: new invites only, once each, and never over a quiz', () => {
  const note = (id, more = {}) => ({ kind: 'battle', read: false, at: NOW - 1_000, href: `/social/battle?room=${id}`, ...more });
  const [a, b, c, d] = ['raaaaaaaa1', 'rbbbbbbbb1', 'rcccccccc1', 'rdddddddd1'];
  assert.deepEqual(invitesToCheck([note(a), note(b, { read: true }), note(c, { at: NOW - 3_600_000 }), note(d), { ...note(a), kind: 'like' }, note('x', { href: '/social/battle?id=old' })], new Set([d]), NOW), [a]);

  const room = { id: a, status: 'invited', challenger: { uid: 'kofi' }, players: ['kofi', 'me'], accepted: { kofi: true, me: false }, expiresAt: NOW + 60_000 };
  const show = (change = {}, path = '/learn', closed = []) => inviteToShow([{ ...room, ...change }], 'me', closed, NOW, path)?.id ?? null;
  assert.equal(show(), a);
  assert.equal(show({}, '/learn/lesson'), a, 'reading a lesson is fine');
  for (const path of ['/learn/quiz', '/learn/mock-exam', '/learn/mock-session', '/learn/hb-practice', '/learn/apex', '/learn/spotter', '/learn/review', '/social/battle', '/games/pathway-lab', '/live', '/live/host']) {
    assert.equal(show({}, path), null, path);
    assert.ok(QUIET.test(path));
  }
  assert.equal(show({ status: 'cancelled' }), null);
  assert.equal(show({ expiresAt: NOW }), null);
  assert.equal(show({ accepted: { kofi: true, me: true } }), null);
  assert.equal(show({ challenger: { uid: 'me' } }), null);
  assert.equal(show({}, '/learn', [a]), null);
});

test('every HB1 lesson has a battle, mostly about that lesson', async () => {
  const { HB1_PRACTICE_IDS } = await import('@/data/hb1-lessons/practice-ids');
  const index = read('public/battle-bank/index.json').courses;
  const courses = index.filter((course) => !course.id.startsWith('hb2-') && course.id !== 'med-terms').map((course) => ({ ...course, questions: read(`public/curriculum/${course.id}.json`).sets.flatMap((set) => set.questions) }));
  const shares = [];
  for (const [lesson, ids] of Object.entries(HB1_PRACTICE_IDS)) {
    const mine = new Set(ids);
    const course = courses.map((item) => [item, item.questions.filter((q) => mine.has(q.id)).length]).sort((x, y) => y[1] - x[1])[0][0];
    const topics = topicsOfLesson(ids, course.questions, course.topics);
    const size = course.topics.filter((topic) => topics.includes(topic.id)).reduce((sum, topic) => sum + topic.easy + topic.medium + topic.hard + topic.unrated, 0);
    assert.ok(size >= LEAST_BATTLE, `${lesson} has ${size} battle questions`);
    const asked = course.questions.filter((q) => topics.includes(q.t?.trim()));
    shares.push(asked.filter((q) => mine.has(q.id)).length / asked.length);
  }
  shares.sort((x, y) => x - y);
  assert.ok(shares[shares.length >> 1] > 0.85, 'a usual lesson’s battle is about that lesson');
  assert.deepEqual(topicsOfLesson(['none'], courses[0].questions, courses[0].topics), []);
});

test('the win picture and its words', () => {
  const side = (mine, score, ...names) => ({ mine, score, people: names.map((name) => ({ uid: `u-${name}`, name })) });
  const card = winCard({ sides: [side(false, 60, 'kofi'), side(true, 85, 'ama')], course: 'Physiology', count: 20, ended: 4 });
  assert.equal(card.headline, 'I WON');
  assert.deepEqual(card.sides, [{ names: ['@ama'], score: '85' }, { names: ['@kofi'], score: '60' }]);
  assert.deepEqual(card.uids, ['u-ama', 'u-kofi']);
  assert.equal(winMessage(card), 'I beat @kofi 85 to 60 in an XP battle on Physiology! ⚔️ Ended a run of 4 wins 🔥 Think you can beat me?');
  assert.ok(winShare(card, 'https://x.test/a').message.endsWith('\nhttps://x.test/a'));
  const tag = winCard({ sides: [side(true, 40, 'ama', 'esi'), side(false, 12.5, 'kofi', 'yaw')], course: 'Anatomy', count: 10, ended: 2 });
  assert.equal(tag.brag, null, 'two in a row is not a run');
  assert.match(winMessage(tag), /^We beat @kofi and @yaw 40 to 12\.5/);
  const triple = winCard({ sides: [side(false, 5, 'kofi'), side(true, 40, 'ama'), side(false, 9, 'yaw')], course: 'Anatomy', count: 10, ended: 0 });
  assert.match(winMessage(triple), /^I beat @kofi and @yaw with 40 XP/);
});
