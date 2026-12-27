// What each start reads from the account (quota work, 2026-12-27): data/learning/cloud-cursor.ts.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { FULL_EVERY_MS, nextMark, OVERLAP_MS, parseMark, planRead, UPLOAD_MARGIN_MS } from '../src/data/learning/cloud-cursor.ts';

const NOW = 1_800_000_000_000;
const mark = { key: 'u:live', cursor: NOW - 60_000, syncedAt: NOW - 50_000, fullAt: NOW - 1000, count: 40 };

test('the first read, another learner or project, lost records and old marks read everything', () => {
  for (const plan of [
    planRead(null, 'u:live', 0, NOW),
    planRead(mark, 'v:live', 40, NOW),
    planRead(mark, 'u:main', 40, NOW),
    planRead(mark, 'u:live', 39, NOW),
    planRead({ ...mark, cursor: 0 }, 'u:live', 40, NOW),
    planRead({ ...mark, fullAt: NOW - FULL_EVERY_MS }, 'u:live', 40, NOW),
    planRead({ ...mark, fullAt: NOW + 60_000 }, 'u:live', 40, NOW),
  ]) assert.deepEqual(plan, { since: null, uploadAfter: 0 });
});

test('after that only what is new is read, with a little overlap', () => {
  assert.deepEqual(planRead(mark, 'u:live', 45, NOW), { since: mark.cursor - OVERLAP_MS, uploadAfter: mark.syncedAt - UPLOAD_MARGIN_MS });
});

test('a short read keeps the date of the last full one; a full read renews it', () => {
  const short = nextMark(mark, 'u:live', planRead(mark, 'u:live', 45, NOW), 0, 45, NOW);
  assert.deepEqual(short, { key: 'u:live', cursor: mark.cursor, syncedAt: NOW, fullAt: mark.fullAt, count: 45 });
  const full = nextMark(mark, 'u:live', { since: null, uploadAfter: 0 }, NOW - 5, 41, NOW);
  assert.deepEqual(full, { key: 'u:live', cursor: NOW - 5, syncedAt: NOW, fullAt: NOW, count: 41 });
  assert.deepEqual(parseMark(JSON.stringify(full)), full);
  for (const bad of [null, '', 'x', '{}', '{"key":"u"}']) assert.equal(parseMark(bad), null);
});

test('the histories and their watchers ask only for what is new', () => {
  const read = (path) => readFileSync(new URL(`../src/data/${path}`, import.meta.url), 'utf8');
  for (const file of ['quiz-history.ts', 'question-history.ts', 'learning/events.ts']) {
    assert.match(read(file), /planRead\(mark, key \?\? ''/);
    assert.match(read(file), /nextMark\(mark, key, plan/);
  }
  const sync = read('learning-sync.ts');
  assert.equal(sync.match(/savedAfter\(/g).length >= 5, true);
  // A watcher that matches the whole history is charged for all of it at every start.
  assert.doesNotMatch(sync, /limit\(LEARNING_EVENT_LIMIT\)\),\n\s+\(snap\)/);
});
