import assert from 'node:assert/strict';
import { test } from 'node:test';

import { friendWeeklyXp } from '../src/data/friend-weekly-xp.ts';

const WEEK = '2026-12-14';

test('a friend\'s figure saved for this week is shown', () => {
  assert.equal(friendWeeklyXp({ week: WEEK, xpWeek: WEEK, weeklyXp: 240 }, WEEK), 240);
});

test('a figure for an earlier week is not this week\'s XP', () => {
  assert.equal(friendWeeklyXp({ week: '2026-12-07', xpWeek: '2026-12-07', weeklyXp: 900 }, WEEK), 0);
});

test('after a week ends, the new week\'s XP saved as nextXp is used', () => {
  assert.equal(friendWeeklyXp({ week: '2026-12-07', xpWeek: '2026-12-07', weeklyXp: 900, nextWeek: WEEK, nextXp: 35 }, WEEK), 35);
});

test('an old entry without xpWeek counts for its own week', () => {
  assert.equal(friendWeeklyXp({ week: WEEK, weeklyXp: 80 }, WEEK), 80);
});

test('no league entry means unknown, not 0', () => {
  assert.equal(friendWeeklyXp(undefined, WEEK), null);
  assert.equal(friendWeeklyXp(null, WEEK), null);
  assert.equal(friendWeeklyXp({}, WEEK), null);
});

test('odd values never produce negative or non-number XP', () => {
  assert.equal(friendWeeklyXp({ xpWeek: WEEK, weeklyXp: -5 }, WEEK), 0);
  assert.equal(friendWeeklyXp({ xpWeek: WEEK, weeklyXp: 'lots' }, WEEK), 0);
});

test('freshestWeeklyXp: the live table row wins when it is higher, the profile figure stays otherwise', async () => {
  const { freshestWeeklyXp } = await import('../src/data/friend-weekly-xp.ts');
  assert.equal(freshestWeeklyXp(0, 240), 240);
  assert.equal(freshestWeeklyXp(null, 90), 90);
  assert.equal(freshestWeeklyXp(300, 240), 300);
  assert.equal(freshestWeeklyXp(null, undefined), null);
  assert.equal(freshestWeeklyXp(120, undefined), 120);
});
