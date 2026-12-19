// Answers saved a day at a time (2026-12-19): the pure rules, and that the app uses them.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import {
  AttemptQueue, dayOf, groupByDay, isDayKey, mergeById, nextResetAt, rowsOfDay, storable,
} from '../src/data/question-attempt-days.ts';

const row = (id, at, extra = {}) => ({ id, questionId: `q${id}`, topicId: 't', lessonId: 'l', concept: 'c', correct: true, attemptedAt: at, mode: 'practice', ...extra });
const T = Date.UTC(2026, 11, 19, 10, 0, 0);

test('a day is the UTC date', () => {
  assert.equal(dayOf(Date.UTC(2026, 11, 19, 23, 59, 59)), '2026-12-19');
  assert.equal(dayOf(Date.UTC(2026, 11, 20, 0, 0, 0)), '2026-12-20');
  assert.ok(isDayKey('2026-12-19'));
  assert.ok(!isDayKey('_migrated'));
});

test('answers are grouped by day, once each', () => {
  const groups = groupByDay([row('a', T), row('b', T + 1000), row('a', T), row('c', T + 86_400_000)]);
  assert.deepEqual([...groups.keys()], ['2026-12-19', '2026-12-20']);
  assert.equal(groups.get('2026-12-19').length, 2);
});

test('only whole answers are read from a day document', () => {
  const rows = rowsOfDay({ attempts: [row('a', T), { id: 'broken' }, null, { ...row('b', T), correct: 'yes' }] });
  assert.deepEqual(rows.map((r) => r.id), ['a']);
  assert.deepEqual(rowsOfDay(undefined), []);
  assert.deepEqual(rowsOfDay({ attempts: 'x' }), []);
});

test('lists merge into one, oldest first, an answer once', () => {
  const merged = mergeById([row('b', T + 5)], [row('a', T)], [row('b', T + 5)]);
  assert.deepEqual(merged.map((r) => r.id), ['a', 'b']);
});

test('storable drops undefined and rounds the time', () => {
  const copy = storable({ ...row('a', T + 0.4), extra: undefined });
  assert.equal(copy.attemptedAt, T);
  assert.ok(!('extra' in copy));
});

test('the allowance resets at the next 08:00 GMT', () => {
  assert.equal(nextResetAt(Date.UTC(2026, 11, 19, 7, 0)), Date.UTC(2026, 11, 19, 8, 0));
  assert.equal(nextResetAt(Date.UTC(2026, 11, 19, 8, 0)), Date.UTC(2026, 11, 20, 8, 0));
  assert.equal(nextResetAt(Date.UTC(2026, 11, 19, 23, 0)), Date.UTC(2026, 11, 20, 8, 0));
});

test('the queue holds an answer once and gives back only that learner\'s', () => {
  const queue = new AttemptQueue();
  queue.add('ann', [row('a', T), row('a', T), row('b', T)]);
  queue.add('ben', [row('c', T)]);
  assert.equal(queue.size, 3);
  assert.deepEqual(queue.take('ann').map((r) => r.id), ['a', 'b']);
  assert.equal(queue.size, 0);
  queue.putBack('ann', [row('a', T)]);
  assert.deepEqual(queue.take('ann').map((r) => r.id), ['a']);
});

const sync = readFileSync(new URL('../src/data/learning-sync.ts', import.meta.url), 'utf8').replace(/\r/g, '');

test('answers are written in batches, merged into the day, not one document each', () => {
  assert.match(sync, /export async function saveCloudQuestionAttempts[\s\S]*?attemptQueue\.add\(/);
  assert.match(sync, /attempts: arrayUnion\([^\n]*\{ merge: true \}/);
  // every day-document write merges (a plain set would wipe the day's earlier answers)
  for (const line of sync.split('\n').filter((l) => l.includes('arrayUnion('))) assert.match(line, /merge: true/);
});

test('the app falls back to the old way until the day rules are published, and spills over when live is out of writes', () => {
  assert.match(sync, /permission-denied[\s\S]{0,200}writeEach|writeEach[\s\S]{0,200}permission-denied/);
  assert.match(sync, /markLiveWritesExhausted\(\)/);
  assert.match(sync, /writeOverflowDays\(/);
});

test('what is waiting is written when the app is left', () => {
  assert.match(sync, /visibilitychange/);
  assert.match(sync, /AppState\.addEventListener/);
});

test('the review schedule copy waits longer', () => {
  const review = readFileSync(new URL('../src/data/review.ts', import.meta.url), 'utf8');
  assert.match(review, /20_000/);
});

test('day documents have rules in every learning project, and the overflow in grate-apex-8', () => {
  for (const file of ['firestore.grate-apex-live.rules', 'firestore.grate-apex-3.rules', 'firestore.grate-apex.rules']) {
    assert.match(readFileSync(new URL(`../${file}`, import.meta.url), 'utf8'), /questionAttemptDays\/\{dayId\}/, file);
  }
  assert.match(readFileSync(new URL('../firestore.grate-apex-8.rules', import.meta.url), 'utf8'), /learningOverflow\/\{uid\}\/questionAttemptDays\/\{dayId\}/);
  assert.match(readFileSync(new URL('../server/account-deletion.mjs', import.meta.url), 'utf8'), /learningOverflow\//);
});
