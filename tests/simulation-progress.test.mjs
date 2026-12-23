// What is remembered about each simulation (data/simulations/progress-rules.ts).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { cleanRecords, dueSimulations, mergeRecords, statusOf, withChallenge, withPredictions, REVISIT_DAYS } = await import('@/data/simulations/progress-rules');
const DAY = 24 * 60 * 60 * 1000;
const T = Date.UTC(2026, 11, 23);

describe('simulation progress', () => {
  it('is done after the predictions and every challenge, in either order', () => {
    assert.equal(statusOf(undefined, T), 'new');
    const predicted = withPredictions(undefined, ['q1'], ['a', 'b'], T);
    assert.equal(statusOf(predicted, T), 'started');
    const one = withChallenge(predicted, 'a', ['a', 'b'], T);
    assert.equal(statusOf(one, T), 'started');
    const both = withChallenge(one, 'b', ['a', 'b'], T);
    assert.equal(statusOf(both, T), 'started', 'a missed prediction still has to be put right');
    assert.equal(statusOf(withPredictions(both, [], ['a', 'b'], T), T), 'done');
    assert.equal(statusOf(withPredictions(withChallenge(undefined, 'a', ['a'], T), [], ['a'], T), T), 'done');
    assert.equal(statusOf(withPredictions(undefined, [], [], T), T), 'done', 'no challenge: the predictions finish it');
  });

  it('comes back after 3 days, then after longer gaps, each round counted once', () => {
    let record = withPredictions(undefined, [], [], T);
    let now = T;
    REVISIT_DAYS.forEach((days, round) => {
      assert.equal(statusOf(record, now + days * DAY - 1), 'done');
      now += days * DAY;
      assert.equal(statusOf(record, now), 'due');
      record = withPredictions(record, [], [], now);
      assert.equal(record.revisits, round + 1);
      assert.equal(withPredictions(record, ['q'], [], now + 1000).revisits, round + 1, 'repeating at once is not another round');
    });
  });

  it('counts a later round only once nothing is missed', () => {
    const later = T + 4 * DAY;
    const round = withPredictions(withPredictions(undefined, [], [], T), ['q1'], [], later);
    assert.equal(statusOf(round, later), 'due');
    assert.equal(round.revisits, 0);
    const fixed = withPredictions(round, [], [], later + 1000);
    assert.equal(fixed.revisits, 1);
    assert.equal(statusOf(fixed, later + 1000), 'done');
  });

  it('lists the simulations waiting to be repeated, the latest first', () => {
    const records = { old: withPredictions(undefined, [], [], T - 9 * DAY), newer: withPredictions(undefined, [], [], T - 4 * DAY), fresh: withPredictions(undefined, [], [], T), begun: withPredictions(undefined, ['q'], [], T - 9 * DAY) };
    assert.deepEqual(dueSimulations(records, T).map((item) => item.lessonId), ['newer', 'old']);
  });

  it('puts them in the bell as one entry', async () => {
    const { buildNotifications } = await import('@/data/notifications');
    const base = { memory: { concepts: new Map() }, events: [], streak: 0, lastActivityDate: null, xp: 0, now: T };
    const bell = (simulations) => buildNotifications({ ...base, simulations }).filter((item) => item.id.startsWith('sim-due-'));
    assert.equal(bell([]).length, 0);
    const [one] = bell([{ lessonId: 'l1', dueAt: T, revisits: 0, name: 'Heart' }]);
    assert.match(String(one.href), /simulation\?lesson=l1/);
    const two = bell([{ lessonId: 'l2', dueAt: T, revisits: 1, name: 'Lungs' }, { lessonId: 'l1', dueAt: T - DAY, revisits: 0, name: 'Heart' }]);
    assert.equal(two.length, 1);
    assert.match(two[0].body, /Lungs and 1 more/);
    assert.notEqual(two[0].id, one.id, 'another one due is news');
  });

  it('joins two devices without losing anything', () => {
    const phone = { l1: withChallenge(withPredictions(undefined, ['q1'], ['a', 'b'], T), 'a', ['a', 'b'], T) };
    const laptop = { l1: withChallenge(withPredictions(undefined, [], ['a', 'b'], T + 5), 'b', ['a', 'b'], T + 5), l2: withPredictions(undefined, [], [], T) };
    const joined = mergeRecords(phone, laptop);
    assert.deepEqual([...joined.l1.solved].sort(), ['a', 'b']);
    assert.deepEqual(joined.l1.missed, [], 'the newer predictions say what was missed');
    assert.ok(joined.l2);
  });

  it('is finished when two devices together did everything', () => {
    const phone = { l1: withPredictions(undefined, [], ['a'], T) };
    const laptop = { l1: withChallenge(undefined, 'a', ['a'], T + 5) };
    const joined = mergeRecords(phone, laptop).l1;
    // The merge does not know the list of challenges; the next save settles it.
    assert.equal(statusOf(withPredictions(joined, [], ['a'], T + 9), T + 9), 'done');
    assert.equal(statusOf(withChallenge(joined, 'a', ['a'], T + 9), T + 9), 'done');
  });

  it('ignores damaged records', () => {
    assert.deepEqual(cleanRecords(null), {});
    assert.deepEqual(cleanRecords([1]), {});
    assert.deepEqual(cleanRecords({ l1: { predicted: 'x', solved: [1, 'a'] }, l2: null }), { l1: { predicted: 0, missed: [], solved: ['a'], done: 0, revisits: 0, last: 0 } });
  });
});
