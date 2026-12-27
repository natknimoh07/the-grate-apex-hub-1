// The optional battle rules (owner, 2026-12-27): stakes in XP or Apex Coins, raise or fold, all in and
// bounties, played through the real referee with the real coin and XP banks over in-memory databases.
// What matters most: nothing is made or lost, nothing is paid twice, and nobody plays for free.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import * as rules from '../api/_battle-rules.mjs';
import { handleBattle } from '../server/battle-referee.mjs';
import { balanceOf, payBack, setAside } from '../server/coin-bank.mjs';
import { bankUploads, handleXpAction, payXpBack, setXpAside, xpBalance } from '../server/xp-bank.mjs';
import * as app from '../src/data/battle-race-rules.ts';
import { memoryAdmin } from './helpers/memory-admin.mjs';

const BANK = JSON.parse(readFileSync(new URL('../public/battle-bank/hb2-biochemistry.json', import.meta.url), 'utf8'));
const [AMA, KOFI, YAW, EFUA] = ['amaAmaAma', 'kofiKofiK', 'yawYawYaw', 'efuaEfuaE'];
const ALL = [AMA, KOFI, YAW, EFUA];

function table({ coins = 100, xp = 100 } = {}) {
  const main = memoryAdmin(Object.fromEntries(ALL.map((uid) => [`users/${uid}`, { coins, username: uid.toLowerCase() }])));
  const live = memoryAdmin(Object.fromEntries(ALL.flatMap((uid) => [[`xpLedgers/${uid}`, { xp, xpEvents: {}, xpSeq: 1 }], [`learningMoves/${uid}`, { movedAt: 1 }]])));
  const db = memoryAdmin();
  let clock = Date.parse('2026-12-28T10:00:00Z');
  const read = async (path) => { const snap = await db.db.doc(path).get(); return snap.exists ? { data: snap.data(), version: snap.updateTime } : null; };
  const t = {
    main, live, db, broken: false,
    tick: (ms) => { clock += ms; },
    coins: (uid) => main.read(`users/${uid}`).coins,
    xp: (uid) => live.read(`xpLedgers/${uid}`).xp,
    room: (id) => db.read(`rooms/${id}`),
    stats: (uid) => db.read(`stats/${uid}`),
    setStats: (uid, stats) => db.db.doc(`stats/${uid}`).set(stats),
    call: (uid, body) => handleBattle({ uid, body, store, loadBank: async () => BANK, now: () => clock }),
  };
  const guard = (run) => async (move) => { if (t.broken) throw new Error('quota'); return run(move); };
  const store = {
    getRoom: async (id) => { const found = await read(`rooms/${id}`); return found && { room: found.data, version: found.version }; },
    saveRoom: (room, version) => { const slow = t.beforeSave; t.beforeSave = null; return (slow ? slow() : Promise.resolve()).then(() => db.db.doc(`rooms/${room.id}`).set(room, { updateTime: version })); },
    createRoom: async (room, key) => { await db.db.doc(`keys/${room.id}`).set(key); await db.db.doc(`rooms/${room.id}`).set(room); },
    getKey: async (id) => db.read(`keys/${id}`) ?? null,
    getStats: async (uid) => { const found = await read(`stats/${uid}`); return found && { stats: found.data, version: found.version }; },
    saveStats: (uid, stats, version) => db.db.doc(`stats/${uid}`).set(stats, version ? { updateTime: version } : { exists: false }),
    openRooms: async () => [],
    notify: async () => {},
    coins: { balance: (uid) => balanceOf({ mainAdmin: main, uid }), setAside: (move) => setAside({ mainAdmin: main, ...move }), payBack: guard((move) => payBack({ mainAdmin: main, ...move })) },
    xp: { balance: (uid) => xpBalance({ liveAdmin: live, uid }), setAside: (move) => setXpAside({ mainAdmin: main, liveAdmin: live, ...move }), payBack: guard((move) => payXpBack({ mainAdmin: main, liveAdmin: live, ...move })) },
  };
  return t;
}

const COURSE = { kind: 'hb', id: 'hb2-biochemistry', name: 'Biochemistry', topicIds: [], topicNames: [] };
async function open(t, options = {}) {
  const { room } = await t.call(AMA, { action: 'create', course: COURSE, count: 10, difficulty: 'mixed', name: 'ama', names: { [KOFI]: 'kofi' }, ...(options.mode ? {} : { opponent: { uid: KOFI } }), ...options });
  return room;
}
async function start(t, options) {
  const room = await open(t, options);
  for (const uid of room.players.slice(1)) await t.call(uid, { action: 'accept', id: room.id });
  let last;
  for (const uid of room.players) last = await t.call(uid, { action: 'ready', id: room.id });
  t.tick(5_000);
  return last.room;
}
/** Answers up to question `to`: right or wrong. */
async function play(t, id, uid, right, to = 10) {
  const { answers } = t.db.read(`keys/${id}`);
  let reply;
  for (let i = t.room(id).sides[uid].pos; i < to; i++) {
    t.tick(1_000);
    reply = await t.call(uid, { action: 'answer', id, index: i, pick: right ? answers[i] : (answers[i] + 1) % 2 });
  }
  return reply;
}
const refused = (run, words) => assert.rejects(run, (error) => { assert.match(error.message, words); return true; });

for (const kind of ['coins', 'xp']) {
  test(`winner takes all, in ${kind}: the stake moves once and nothing is made or lost`, async () => {
    const t = table();
    const room = await start(t, { stake: 25, stakeIn: kind });
    assert.deepEqual([t[kind](AMA), t[kind](KOFI)], [75, 75], 'set aside at the start');
    await play(t, room.id, AMA, true);
    const { room: done } = await play(t, room.id, KOFI, false);
    assert.equal(done.status, 'done');
    assert.equal(done.paidOut, true);
    assert.deepEqual([t[kind](AMA), t[kind](KOFI)], [125, 75]);
    for (const uid of [AMA, KOFI, AMA]) await t.call(uid, { action: 'get', id: room.id });
    assert.deepEqual([t[kind](AMA), t[kind](KOFI)], [125, 75], 'opening the result again pays nothing');
    const other = kind === 'coins' ? 'xp' : 'coins';
    assert.deepEqual([t[other](AMA), t[other](KOFI)], [100, 100], 'the other kind is untouched');
  });

  test(`${kind}: a payout that fails is made later, once`, async () => {
    const t = table();
    const room = await start(t, { stake: 10, stakeIn: kind });
    await play(t, room.id, AMA, true);
    t.broken = true;
    await play(t, room.id, KOFI, false);
    assert.deepEqual([t[kind](AMA), t[kind](KOFI)], [90, 90]);
    t.broken = false;
    await Promise.all([AMA, KOFI].map((uid) => t.call(uid, { action: 'get', id: room.id })));
    assert.deepEqual([t[kind](AMA), t[kind](KOFI)], [110, 90]);
  });

  test(`${kind}: leaving just as the stakes are taken gives everything back`, async () => {
    const t = table();
    // The last Ready takes the stakes while the other player leaves.
    const room = await open(t, { stake: 25, stakeIn: kind });
    await t.call(KOFI, { action: 'accept', id: room.id });
    await t.call(AMA, { action: 'ready', id: room.id });
    t.beforeSave = () => t.call(AMA, { action: 'leave', id: room.id });
    await assert.rejects(t.call(KOFI, { action: 'ready', id: room.id }));
    assert.equal(t.room(room.id).status, 'cancelled');
    assert.deepEqual([t[kind](AMA), t[kind](KOFI)], [100, 100]);
  });

  test(`${kind}: whoever can’t pay at Ready stops the battle and nobody loses anything`, async () => {
    const t = table();
    const room = await open(t, { stake: 50, stakeIn: kind });
    await t.call(KOFI, { action: 'accept', id: room.id });
    if (kind === 'coins') await t.main.db.doc(`users/${KOFI}`).update({ coins: 3 });
    else await t.live.db.doc(`xpLedgers/${KOFI}`).update({ xp: 3 });
    await t.call(AMA, { action: 'ready', id: room.id });
    const { room: closed } = await t.call(KOFI, { action: 'ready', id: room.id });
    assert.equal(closed.status, 'cancelled');
    assert.deepEqual(closed.closedFor, { reason: kind, uid: KOFI });
    assert.deepEqual([t[kind](AMA), t[kind](KOFI)], [100, 3]);
  });

  test(`${kind}: at most 100 a day, and 3 staked battles with the same person`, async () => {
    const t = table({ coins: 500, xp: 500 });
    for (let i = 0; i < 3; i++) {
      const room = await start(t, { stake: 10, stakeIn: kind });
      await play(t, room.id, AMA, true);
      await play(t, room.id, KOFI, false);
    }
    assert.equal((await start(t, { stake: 10, stakeIn: kind })).closedFor.reason, 'same');
    const pass = kind === 'coins' ? (ref, amount) => setAside({ mainAdmin: t.main, uid: YAW, kind: 'stake', ref, amount }) : (ref, amount) => setXpAside({ mainAdmin: t.main, liveAdmin: t.live, uid: YAW, ref, amount });
    assert.deepEqual([await pass('r1', 50), await pass('r2', 50), await pass('r3', 10)], [null, null, 'day']);
  });
}

test('triple threat and tag team share the pot evenly', async () => {
  const t = table();
  const triple = await start(t, { mode: 'triple', opponents: [{ uid: KOFI }, { uid: YAW }], stake: 10 });
  await play(t, triple.id, KOFI, false); await play(t, triple.id, YAW, false); await play(t, triple.id, AMA, true);
  assert.deepEqual(ALL.map(t.coins), [120, 90, 90, 100]);
  const tag = await start(t, { mode: 'tag', partner: { uid: EFUA }, opponents: [{ uid: KOFI }, { uid: YAW }], stake: 25, stakeIn: 'xp' });
  for (const uid of ALL) await play(t, tag.id, uid, uid === AMA || uid === EFUA);
  assert.deepEqual(ALL.map(t.xp), [125, 75, 75, 125]);
});

test('raise or fold: only from halfway, matched doubles it, a fold or silence loses the first stake', async () => {
  for (const [reply, expected] of [['match', [120, 80]], ['fold', [110, 90]], ['silence', [110, 90]], ['leave', [110, 90]]]) {
    const t = table();
    const room = await start(t, { stake: 10, canRaise: true });
    assert.equal(t.coins(AMA), 80, 'room for one raise is set aside');
    await play(t, room.id, AMA, true, 4);
    await refused(t.call(AMA, { action: 'raise', id: room.id }), /halfway/);
    await play(t, room.id, AMA, true, 5);
    await t.call(AMA, { action: 'raise', id: room.id });
    await refused(t.call(AMA, { action: 'match', id: room.id }), /other player/);
    await refused(t.call(KOFI, { action: 'answer', id: room.id, index: 0, pick: 0 }), /Match the raise/);
    if (reply === 'silence') { t.tick(rules.RAISE_MS + 1_000); await t.call(AMA, { action: 'get', id: room.id }); }
    else await t.call(KOFI, { action: reply, id: room.id });
    if (reply === 'match') { await play(t, room.id, KOFI, false); await play(t, room.id, AMA, true); }
    assert.equal(t.room(room.id).status, 'done', reply);
    assert.deepEqual([t.coins(AMA), t.coins(KOFI)], expected, reply);
  }
});

test('a raiser who leaves does not win by it', async () => {
  const t = table();
  const room = await start(t, { stake: 10, canRaise: true });
  await play(t, room.id, AMA, false, 5);
  await t.call(AMA, { action: 'raise', id: room.id });
  await t.call(AMA, { action: 'leave', id: room.id });
  await play(t, room.id, KOFI, true);
  assert.deepEqual([t.coins(AMA), t.coins(KOFI)], [90, 110]);
});

test('all in: once, only before the question is seen, +15 or −10, and a skip is a miss', async () => {
  const t = table();
  const room = await start(t, { allIn: true });
  await refused(t.call(AMA, { action: 'allin', id: room.id, index: 0 }), /next question/);
  await t.call(AMA, { action: 'allin', id: room.id, index: 1 });
  await refused(t.call(AMA, { action: 'allin', id: room.id, index: 1 }), /already/);
  await play(t, room.id, AMA, true, 2);
  assert.equal(t.room(room.id).sides[AMA].score, 20);
  await t.call(KOFI, { action: 'allin', id: room.id, index: 1 });
  await play(t, room.id, KOFI, true, 1);
  t.tick(1_000);
  const { result } = await t.call(KOFI, { action: 'answer', id: room.id, index: 1, pick: 'skip' });
  assert.equal(result.gained, -10);
  const side = t.room(room.id).sides[KOFI];
  assert.equal(side.score, -5);
  assert.deepEqual(app.pointsByQuestion(side.marks, side.allIn), rules.pointsByQuestion(side.marks, side.allIn));
});

test('every extra rule is off unless it is asked for', async () => {
  const t = table();
  const room = await start(t);
  assert.deepEqual([room.stake, room.canRaise, room.allInRule], [0, false, false]);
  await refused(t.call(AMA, { action: 'allin', id: room.id, index: 1 }), /not played/);
  await play(t, room.id, AMA, true, 6);
  await refused(t.call(AMA, { action: 'raise', id: room.id }), /not played/);
  await play(t, room.id, AMA, true); await play(t, room.id, KOFI, false);
  assert.deepEqual([t.coins(AMA), t.xp(AMA)], [100, 100]);
});

test('no stake with someone who turned stakes off, or whose XP has not moved', async () => {
  // Someone no other test uses: the bank remembers who has moved.
  const newcomer = 'newNewNew';
  const t = table();
  await t.live.db.doc(`xpLedgers/${newcomer}`).set({ xp: 100 });
  const room = await open(t, { opponent: { uid: newcomer }, stake: 10, stakeIn: 'xp' });
  await refused(t.call(newcomer, { action: 'accept', id: room.id }), /can’t be staked yet/);
  await t.call(KOFI, { action: 'stakes', off: true });
  await refused(open(t, { stake: 10 }), /@kofi does not play staked battles/);
  await open(t);
  await refused(open(t, { stake: 11 }), /10, 25 or 50/);
  await refused(open(t, { stake: 10, stakeIn: 'gold' }), /XP or Apex Coins/);
  await refused(open(t, { stake: 50, canRaise: true }), /Raise or fold/);
});

test('an app can’t write its own stake entry and play for nothing', async () => {
  const forged = { key: 'quiz:battle-stake:r1', amount: 0, at: 5, type: 'quiz', label: '' };
  assert.equal(bankUploads({}, [forged]).changed, false);
  const t = table();
  await setXpAside({ mainAdmin: t.main, liveAdmin: t.live, uid: AMA, ref: 'r1', amount: 60 });
  await handleXpAction({ action: 'xp-upload', mainAdmin: t.main, liveAdmin: t.live, uid: AMA, body: { uploads: [{ key: 'quiz:q', amount: 5, at: 5, type: 'quiz' }] } });
  assert.equal(await setXpAside({ mainAdmin: t.main, liveAdmin: t.live, uid: AMA, ref: 'r2', amount: 45 }), 'day', 'an upload does not reset the daily limit');
});

test('a bounty goes to whoever beats them first, and an unclaimed one comes back after a week', async () => {
  const t = table();
  const run = { wins: 4, losses: 0, draws: 0, points: 12, played: 4, streak: 4, recent: Array.from({ length: 4 }, (_, i) => ({ id: `old${i}`, result: 'win' })) };
  await refused(t.call(YAW, { action: 'bounty', uid: KOFI, amount: 25 }), /3 or more wins/);
  await t.setStats(KOFI, run);
  await t.call(YAW, { action: 'bounty', uid: KOFI, amount: 25 });
  await t.call(EFUA, { action: 'bounty', uid: KOFI, amount: 10 });
  await refused(t.call(YAW, { action: 'bounty', uid: KOFI, amount: 25 }), /already/);
  assert.deepEqual([t.coins(YAW), t.coins(EFUA)], [75, 90]);
  await refused(t.call(YAW, { action: 'bounty-back', uid: KOFI }), /7 days/);
  const room = await start(t);
  assert.equal(room.form[KOFI].bounty, 35);
  await play(t, room.id, KOFI, false); await play(t, room.id, AMA, true);
  await t.call(AMA, { action: 'get', id: room.id });
  assert.equal(t.coins(AMA), 135);
  assert.deepEqual(t.stats(KOFI).bounty, []);
  assert.equal((await t.call(YAW, { action: 'bounty-back', uid: KOFI })).back, 0, 'a claimed one is gone');
  assert.equal(t.coins(YAW), 75);

  await t.setStats(KOFI, run);
  await t.call(YAW, { action: 'bounty', uid: KOFI, amount: 25 });
  t.tick(rules.BOUNTY_BACK_MS);
  assert.equal((await t.call(YAW, { action: 'bounty-back', uid: KOFI })).back, 25);
  assert.equal(t.coins(YAW), 75);
});

test('the app shows the server’s numbers', () => {
  const { BATTLE_RULES: shown } = app;
  assert.deepEqual(shown.stakes, rules.STAKES);
  assert.deepEqual([shown.mostStake, shown.dailyStake, shown.raiseSeconds * 1000, shown.allInRight, shown.allInWrong, shown.bountyDays * 86_400_000],
    [rules.MOST_STAKE, rules.DAILY_STAKE, rules.RAISE_MS, rules.ALL_IN_RIGHT, rules.ALL_IN_WRONG, rules.BOUNTY_BACK_MS]);
});
