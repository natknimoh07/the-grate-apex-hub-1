import assert from 'node:assert/strict';
import test from 'node:test';

import { completedOnly, mergeRuns, runDone, runLesson, runNext, startsAfresh } from '../src/data/learning/topic-learn-rules.ts';

const ids = ['a', 'b', 'c'];
const run = (extra = {}) => ({ startedAt: 100, updatedAt: 100, done: [], ...extra });

test('a topic run opens the first lesson not yet done, counting lessons finished on their own page', () => {
  assert.equal(runLesson(ids, undefined, {}), 'a');
  assert.equal(runLesson(ids, run(), { a: 5 }), 'b');
  assert.deepEqual(runDone(ids, run({ done: ['b'] }), { a: 5 }), ['a', 'b']);
});

test('it reopens where the learner left off, unless that lesson has been finished since', () => {
  assert.equal(runLesson(ids, run({ at: 'c' }), {}), 'c');
  assert.equal(runLesson(ids, run({ at: 'c', done: ['c'] }), {}), 'a');
  assert.equal(runLesson(ids, run({ at: 'gone' }), {}), 'a');
});

test('going on finds the next lesson, then any skipped before it, then ends', () => {
  assert.equal(runNext(ids, [], 'a'), 'b');
  assert.equal(runNext(ids, ['b'], 'a'), 'c');
  assert.equal(runNext(ids, ['b'], 'c'), 'a');
  assert.equal(runNext(ids, ['a', 'b'], 'c'), null);
});

test('a covered topic can be gone through again from the start', () => {
  const learned = { a: 1, b: 2, c: 3 };
  assert.equal(runLesson(ids, run(), learned), null);
  assert.equal(runLesson(ids, run({ again: true }), learned), 'a');
  assert.equal(runLesson(ids, run({ again: true, done: ['a'] }), learned), 'b');
});

test('only a run finished earlier starts afresh, never a half-finished lesson', () => {
  const again = run({ again: true });
  const queue = [1, 2];
  assert.equal(startsAfresh(again, { startedAt: 50, position: 2, queue }), true);
  assert.equal(startsAfresh(again, { startedAt: 50, position: 1, queue }), false);
  assert.equal(startsAfresh(again, { startedAt: 150, position: 2, queue }), false);
  assert.equal(startsAfresh(run(), { startedAt: 50, position: 2, queue }), false);
});

test('two devices: the newer run wins, and the same run keeps the lessons of both', () => {
  assert.equal(mergeRuns(run(), run({ startedAt: 200 })).startedAt, 200);
  const merged = mergeRuns(run({ done: ['a'], at: 'b' }), run({ done: ['b'], at: 'c', updatedAt: 300 }));
  assert.deepEqual(merged.done.sort(), ['a', 'b']);
  assert.equal(merged.at, 'c');
});

test('a lesson answered to the end but not completed is opened again, so its XP is not lost', () => {
  assert.equal(runLesson(ids, run({ at: 'a' }), completedOnly({ a: 5 }, [])), 'a');
  assert.equal(runLesson(ids, run({ at: 'a' }), completedOnly({ a: 5 }, ['a'])), 'b');
});
