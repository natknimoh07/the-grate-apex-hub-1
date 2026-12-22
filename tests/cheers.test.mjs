import assert from 'node:assert/strict';
import { test } from 'node:test';

import { currentRun, longestRun, recapCheer, STREAK_MILESTONES, streakCheer } from '../src/data/learning/cheers.ts';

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
