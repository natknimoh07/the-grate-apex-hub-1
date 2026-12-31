import assert from 'node:assert/strict';
import { test } from 'node:test';

import { readFileSync } from 'node:fs';

import { currentRun, longestRun, longestRunBySitting, recapCheer, runView, STREAK_MILESTONES, streakCheer } from '../src/data/learning/cheers.ts';

test('a cheer appears only at a milestone of answers right in a row', () => {
  for (let streak = 1; streak <= 60; streak += 1) {
    assert.equal(streakCheer(streak, 1) !== null, STREAK_MILESTONES.includes(streak), `streak ${streak}`);
  }
  assert.match(streakCheer(10, 0).title, /10/);
});

test('runs are counted from the answers in order', () => {
  assert.equal(currentRun([true, true, false, true, true, true]), 3);
  assert.equal(longestRun([true, true, false, true, true, true, false]), 3);
  assert.equal(longestRun([]), 0);
});

test('the recap always says something kind, and names a long run', () => {
  const low = recapCheer({ right: 2, total: 10, longest: 1 });
  assert.ok(low.title && low.text);
  assert.match(recapCheer({ right: 9, total: 10, longest: 7 }).text, /7 right in a row/);
});

const rights = (count, topic) => Array.from({ length: count }, () => ({ right: true, topic }));
const miss = { right: false };

test('a run is described with the answer that made it', () => {
  assert.equal(runView(rights(2), 0).run, 2);
  assert.equal(runView(rights(2), 0).cheer, null);
  assert.equal(runView(rights(5), 0, 1).cheer.title, '5 in a row');
  assert.equal(runView([...rights(4), miss], 0).ended, 4);
  assert.match(runView([...rights(4), miss], 0, 1).note, /skipped beat/);
  assert.equal(runView([...rights(2), miss], 0).note, null, 'a short run ends without a word');
  assert.equal(runView([...rights(4), miss, ...rights(2)], 0, 1).note, 'Back in rhythm');
  assert.deepEqual(runView([], 0), { run: 0, cheer: null, record: false, note: null, ended: 0 });
});

test('a topic is named only when the whole run is on it and the quiz has others', () => {
  assert.equal(runView([{ right: true, topic: 'Heart' }, ...rights(3, 'Kidney')].slice(0, 4), 0).cheer, null);
  assert.match(runView([{ right: false, topic: 'Heart' }, ...rights(5, 'Kidney')], 0, 1).cheer.text, /All 5 on Kidney/);
  assert.doesNotMatch(runView(rights(5, 'Kidney'), 0).cheer.text, /Kidney/);
});

test('the longest run yet is said once, and only when there was one worth beating', () => {
  assert.equal(runView(rights(3), 2).record, false);
  assert.equal(runView(rights(8), 7).record, true);
  assert.match(runView(rights(8), 7, 1).cheer.text, /longest run yet.*7/);
  assert.equal(runView(rights(9), 7).record, false);
  assert.match(runView(rights(6), 8).note, /Two short/);
  assert.match(runView(rights(8), 8).note, /One more beats/);
});

test('the best so far is counted within one sitting, in order', () => {
  const answer = (sessionId, attemptedAt, correct) => ({ sessionId, attemptedAt, correct });
  assert.equal(longestRunBySitting([answer('a', 2, true), answer('a', 1, true), answer('b', 3, true), answer('a', 4, false), answer('a', 5, true)]), 2);
  assert.equal(longestRunBySitting([{ attemptedAt: 1, correct: true }]), 0);
});

test('the run is part of the answer, never a banner above the question', () => {
  const session = readFileSync('src/components/learning/question-session.tsx', 'utf8');
  assert.doesNotMatch(session, /CheerBanner|<RunStrip/);
  assert.match(readFileSync('src/components/question-card.tsx', 'utf8'), /correct && run\?\.cheer \? <RunStrip/);
});
