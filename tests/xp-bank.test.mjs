// XP added by the server (server/xp-bank.mjs, 2026-12-24).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { bankUploads, checkedLeagueBody, DAILY_XP, handleXpAction, honestLeagueRow, mostInWeek, streakChanges } from '../server/xp-bank.mjs';
import { memoryAdmin } from './helpers/memory-admin.mjs';

const { applyUploads, cloudLedgerOf } = await import('@/data/learning/xp-ledger');
const NOW = Date.parse('2026-12-24T12:00:00Z');
const DAY = 86_400_000;
const up = (key, amount, extra = {}) => ({ key, amount, at: NOW - 1000, label: 'x', type: key.split(':')[0], countXp: true, ...extra });
const stored = (result) => ({ xp: result.xp, xpEvents: { ...result.xpEvents, _guard: result.guard }, xpSeq: result.xpSeq });

describe('the server XP ledger', () => {
  it('agrees with the app’s own ledger for ordinary rewards', () => {
    const uploads = [up('lesson:a-1', 50), up('quiz:q1', 42), up('quiz:q2', -8), up('practice:old', 30, { countXp: false }), up('lesson:a-1', 50)];
    const before = { xp: 100, xpSeq: 4, xpEvents: { 'quiz:q0': { amount: 100, at: 5, label: '', type: 'quiz' } } };
    const app = applyUploads(cloudLedgerOf(before), uploads);
    const server = bankUploads(before, uploads, NOW);
    for (const field of ['xp', 'xpSeq', 'xpEvents', 'duplicates', 'changed']) assert.deepEqual(server[field], app[field], field);
  });

  it('holds a made-up reward to what it can be worth', () => {
    assert.equal(bankUploads({}, [up('lesson:a-1', 999_999)], NOW).xp, 150);
    assert.equal(bankUploads({}, [up('practice:qotd:2026-12-24', 9000)], NOW).xp, 45);
    assert.equal(bankUploads({}, [up('money:x', 50), up('quiz:n', Number.NaN)], NOW).changed, false);
  });

  it('stops at the daily allowance, however many uploads, and gives a new one each day', () => {
    let ledger = {};
    let result;
    for (let i = 0; i < 20; i++) { result = bankUploads(ledger, [up(`quiz:${i}`, 2500)], NOW); ledger = stored(result); }
    assert.equal(result.xp, 3 * DAILY_XP);
    result = bankUploads(ledger, Array.from({ length: 5 }, (_, i) => up(`quiz:next${i}`, 2500, { at: NOW + DAY })), NOW + DAY);
    assert.equal(result.xp, 4 * DAILY_XP);
  });

  it('counts a phone’s offline week in full', () => {
    const start = stored(bankUploads({}, [up('quiz:0', 1)], NOW));
    const week = Array.from({ length: 70 }, (_, i) => up(`quiz:off${i}`, 200, { at: NOW + i * 1000 }));
    assert.equal(bankUploads(start, week, NOW + 7 * DAY).xp, 1 + 14_000);
  });

  it('never dates a reward in the future, and a penalty never goes below 0', () => {
    const result = bankUploads({}, [up('quiz:f', 10, { at: NOW + 9 * DAY }), up('quiz:p', -500)], NOW);
    assert.equal(result.xpEvents['quiz:f'].at, NOW);
    assert.equal(result.xp, 0);
  });

  it('keeps a newer study day from another device', () => {
    assert.deepEqual(streakChanges({ lastActivityDate: '2026-12-24' }, { current_streak: 3, last_activity_date: '2026-12-23' }), {});
    assert.equal(streakChanges({ lastActivityDate: '2026-12-23' }, { current_streak: 3, last_activity_date: '2026-12-24' }).streak, 3);
  });
});

describe('XP actions', () => {
  const run = (live, main, action, body = {}) => handleXpAction({ action, mainAdmin: main, liveAdmin: live, uid: 'ama', body, now: () => NOW });
  const setUp = () => ({
    live: memoryAdmin({ 'learningMoves/ama': { movedAt: 1 }, 'xpLedgers/ama': { xp: 10, xpSeq: 1, xpEvents: {}, lessonProgress: { 'a-1': 5 }, reviewSchedule: [1] } }),
    main: memoryAdmin({ 'users/ama': { username: 'ama_k', hall: 'HB2', semester: 1 } }),
  });

  it('saves the XP, leaves the other records, and updates the leaderboard', async () => {
    const { live, main } = setUp();
    const { status, body } = await run(live, main, 'xp-upload', { uploads: [up('lesson:a-1', 50)], stats: { current_streak: 2, last_activity_date: '2026-12-24' } });
    assert.equal(status, 200);
    assert.equal(body.xp, 60);
    assert.equal(body.scored, true);
    assert.ok(!('_guard' in body.xpEvents));
    const saved = live.read('xpLedgers/ama');
    assert.deepEqual([saved.lessonProgress, saved.reviewSchedule, saved.streak], [{ 'a-1': 5 }, [1], 2]);
    assert.deepEqual([main.read('scores/ama').xp, main.read('scores/ama').username], [60, 'ama_k']);
  });

  it('counts both when two devices write at once', async () => {
    const { live, main } = setUp();
    await Promise.all([run(live, main, 'xp-upload', { uploads: [up('quiz:1', 20)] }), run(live, main, 'xp-upload', { uploads: [up('quiz:2', 30)] })]);
    assert.equal(live.read('xpLedgers/ama').xp, 60);
  });

  it('a reset clears the XP but not the allowance already used', async () => {
    const { live, main } = setUp();
    await run(live, main, 'xp-upload', { uploads: Array.from({ length: 6 }, (_, i) => up(`quiz:${i}`, 2500)) });
    await run(live, main, 'xp-reset');
    assert.equal(live.read('xpLedgers/ama').xp, 0);
    await run(live, main, 'xp-upload', { uploads: [up('quiz:again', 2500)] });
    assert.equal(live.read('xpLedgers/ama').xp, 0);
  });

  it('leaves a learner whose records have not moved to the app', async () => {
    assert.equal((await handleXpAction({ action: 'xp-upload', mainAdmin: memoryAdmin(), liveAdmin: memoryAdmin(), uid: 'new1', body: {} })).status, 409);
  });
});

describe('league rows', () => {
  const ledger = { xp: 5000, xpEvents: { 'quiz:1': { amount: 300, at: Date.parse('2026-12-22T10:00:00Z') }, 'quiz:0': { amount: 700, at: Date.parse('2026-12-15T10:00:00Z') }, _guard: { left: 1, seen: 1 } } };

  it('shows no more than the ledger does', () => {
    assert.equal(mostInWeek(ledger, '2026-12-21'), 300);
    const row = honestLeagueRow({ week: '2026-12-21', tier: 1, weeklyXp: 90_000, league: { week: '2026-12-21', tier: 1, startXp: 0, weeklyXp: 90_000, xpWeek: '2026-12-21' } }, ledger);
    assert.deepEqual([row.weeklyXp, row.league.weeklyXp, row.league.startXp], [300, 300, 4700]);
  });

  it('leaves an honest save as it is, also over the turn of the week', () => {
    const body = { week: '2026-12-14', weeklyXp: 700, league: { week: '2026-12-14', tier: 1, startXp: 4000, weeklyXp: 700, xpWeek: '2026-12-14', nextWeek: '2026-12-21', nextXp: 300 } };
    assert.deepEqual(honestLeagueRow(body, ledger), body);
  });

  it('still saves when the ledger can not be read', async () => {
    const broken = { db: { doc: () => ({ get: async () => { throw new Error('quota exceeded'); } }) } };
    assert.equal((await checkedLeagueBody({ liveAdmin: broken, uid: 'zed', body: { week: '2026-12-21', weeklyXp: 250 } })).weeklyXp, 250);
  });
});
