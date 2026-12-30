// The weekly quest with a friend (owner, 2026-12-30), played against an in-memory database.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { FRIEND_QUEST_COINS } from '../server/coin-bank.mjs';
import { handleFriendQuest, LEAST_EACH, targetFor, usualXp, weekOf, xpInWeek } from '../server/friend-quest.mjs';
import { memoryAdmin } from './helpers/memory-admin.mjs';

const NOW = Date.parse('2027-01-13T12:00:00Z'); // Wednesday
const WEEK = '2027-01-11';
const HOUR = 3_600_000;
const event = (amount, at) => ({ amount, at, label: 'x', type: 'quiz' });

function world() {
  const follows = Object.fromEntries([['ama', 'kofi'], ['kofi', 'ama'], ['ama', 'esi'], ['esi', 'ama'], ['ama', 'yaw']].map(([a, b]) => [`follows/${a}_${b}`, { follower: a }]));
  const main = memoryAdmin({ ...follows, ...Object.fromEntries(['ama', 'kofi', 'esi', 'yaw'].map((id) => [`users/${id}`, { username: `${id}_x`, coins: 10 }])) });
  const live = memoryAdmin({
    'xpLedgers/ama': { xpEvents: { 'quiz:a': event(400, Date.parse('2027-01-05T10:00:00Z')), 'quiz:b': event(100, NOW - HOUR), _guard: { at: NOW } } },
    'xpLedgers/kofi': { xpEvents: { 'quiz:c': event(200, Date.parse('2027-01-05T10:00:00Z')) } },
  });
  const home = memoryAdmin();
  let now = NOW;
  const ask = (uid, body = {}) => handleFriendQuest({ mainAdmin: main, liveAdmin: live, home, notesDb: home.db, uid, body, now });
  const earn = (uid, amount) => live.db.doc(`xpLedgers/${uid}`).get().then((snap) => live.db.doc(`xpLedgers/${uid}`).set({ xpEvents: { ...(snap.data()?.xpEvents ?? {}), [`quiz:${uid}:${now}`]: event(amount, now) } }));
  return { main, live, home, ask, earn, later: (ms) => { now += ms; } };
}

describe('Friend quest', () => {
  it('counts the week, a usual week and the target', () => {
    assert.equal(weekOf(NOW), WEEK);
    assert.equal(weekOf(Date.parse('2027-01-17T23:59:00Z')), WEEK, 'Sunday night is still this week');
    const ledger = { xpEvents: { a: event(100, NOW), b: event(-20, NOW), 'quiz:battle-stake:r': event(500, NOW), c: event(300, Date.parse('2027-01-08T00:00:00Z')) } };
    assert.equal(xpInWeek(ledger, WEEK), 100, 'penalties and stakes are left out');
    assert.equal(usualXp(ledger, WEEK), 300);
    assert.equal(usualXp(null, WEEK), 150);
    assert.deepEqual([[0, 0], [400, 200], [9000, 9000]].map(([a, b]) => targetFor(a, b)), [300, 650, 3000]);
  });

  it('starts between friends, tells the friend, and is the same for both', async () => {
    const { ask, home } = world();
    assert.equal((await ask('ama')).body.quest, null);
    const { status, body } = await ask('ama', { step: 'start', friend: 'kofi' });
    assert.equal(status, 200);
    assert.deepEqual({ target: body.quest.target, mine: body.quest.mine, theirs: body.quest.theirs, name: body.quest.friend.name }, { target: 650, mine: 100, theirs: 0, name: 'kofi_x' });
    const kofi = (await ask('kofi')).body.quest;
    assert.deepEqual([kofi.friend.uid, kofi.mine, kofi.theirs, kofi.target], ['ama', 0, 100, 650]);
    assert.equal(home.read(`users/kofi/notifications/friendquest_${WEEK}_ama`).fromName, 'ama_x');
  });

  it('refuses strangers, blocked people, yourself and a second quest', async () => {
    const { ask, main } = world();
    assert.equal((await ask('ama', { step: 'start', friend: 'yaw' })).body.code, 'not-friends', 'yaw does not follow back');
    assert.equal((await ask('ama', { step: 'start', friend: 'ama' })).status, 400);
    assert.equal((await ask('ama', { step: 'start', friend: '../x' })).status, 400);
    await main.db.doc('blocks/esi_ama').set({ at: 1 });
    assert.equal((await ask('ama', { step: 'start', friend: 'esi' })).body.code, 'not-friends');
    await ask('ama', { step: 'start', friend: 'kofi' });
    assert.equal((await ask('ama', { step: 'start', friend: 'kofi' })).body.code, 'mine-taken');
    await main.db.doc('follows/esi_kofi').set({}); await main.db.doc('follows/kofi_esi').set({});
    assert.equal((await ask('esi', { step: 'start', friend: 'kofi' })).body.code, 'theirs-taken');
  });

  it('pays both once, only when both took part', async () => {
    const { ask, earn, later, main, home } = world();
    await ask('ama', { step: 'start', friend: 'kofi' });
    await earn('ama', 700);
    later(2 * 60_000);
    assert.equal((await ask('ama')).body.quest.done, false, 'kofi has not taken part yet');
    later(2 * 60_000);
    await earn('kofi', LEAST_EACH);
    const both = await Promise.all([ask('ama'), ask('kofi')]);
    assert.ok(both.every(({ body }) => body.quest.done));
    later(2 * 60_000);
    await ask('ama');
    for (const uid of ['ama', 'kofi']) assert.equal(main.read(`users/${uid}`).coins, 10 + FRIEND_QUEST_COINS, uid);
    assert.equal(Object.values(home.paths()).filter((path) => path.startsWith('friendQuestPairs/')).length, 1);
  });

  it('a finished week is still paid when it is first looked at the week after, and a new quest can start', async () => {
    const { ask, earn, later, main } = world();
    await ask('ama', { step: 'start', friend: 'kofi' });
    later(HOUR);
    await earn('ama', 600);
    await earn('kofi', 100);
    later(6 * 24 * HOUR);
    const { quest } = (await ask('kofi')).body;
    assert.deepEqual([quest.done, quest.over], [true, true]);
    assert.equal(main.read('users/ama').coins, 10 + FRIEND_QUEST_COINS);
    assert.equal((await ask('kofi', { step: 'start', friend: 'ama' })).status, 200);
  });

  it('says it is not connected when grate-apex-8 is missing', async () => {
    assert.equal((await handleFriendQuest({ mainAdmin: memoryAdmin(), liveAdmin: memoryAdmin(), home: null, uid: 'ama', body: {} })).status, 503);
  });
});
