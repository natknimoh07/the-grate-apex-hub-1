// The monthly badge (owner, 2026-12-30). Run with: npm test
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';

import { BADGE_QUESTS, badgeShelf, badgeYear, cleanBadges, mergeBadges, monthName, NO_BADGES, noteQuestDay, questsInMonth } from '../src/data/monthly-badge-rules.ts';

const day = (n, month = '2027-01') => `${month}-${String(n).padStart(2, '0')}`;

describe('Monthly badge', () => {
  it('is earned once, with the fortieth quest of the month', () => {
    let record = NO_BADGES;
    const wins = [];
    for (let n = 1; n <= 9; n += 1) {
      const step = noteQuestDay(record, day(n), 5, n);
      record = step.record;
      if (step.won) wins.push([n, step.won]);
    }
    assert.equal(BADGE_QUESTS, 40);
    assert.deepEqual(wins, [[8, '2027-01']]);
    assert.equal(questsInMonth(record, '2027-01'), 45);
  });

  it('counts a day once however often it is noted, and starts again each month keeping the badges', () => {
    let { record } = noteQuestDay(NO_BADGES, day(1), 3, 1);
    assert.equal(noteQuestDay(record, day(1), 3, 2).record, record, 'nothing new, nothing written');
    ({ record } = noteQuestDay(record, day(1), 5, 3));
    assert.equal(questsInMonth(record, '2027-01'), 5);
    record = { ...record, earned: { '2027-01': 9 } };
    ({ record } = noteQuestDay(record, day(1, '2027-02'), 2, 10));
    assert.deepEqual(record, { month: '2027-02', days: { '2027-02-01': 2 }, earned: { '2027-01': 9 } });
  });

  it('starts with January 2027 and joins two devices', () => {
    assert.equal(noteQuestDay(NO_BADGES, '2026-12-31', 5, 1).record, NO_BADGES);
    const a = { month: '2027-01', days: { [day(1)]: 5, [day(2)]: 1 }, earned: {} };
    const b = { month: '2027-01', days: { [day(2)]: 4 }, earned: { '2027-03': 7 } };
    assert.deepEqual(mergeBadges(a, b), { month: '2027-01', days: { [day(1)]: 5, [day(2)]: 4 }, earned: { '2027-03': 7 } });
    assert.deepEqual(cleanBadges({ month: '2027-01', days: { [day(1)]: 99, 'x': 3 }, earned: { nope: 1 } }), { month: '2027-01', days: { [day(1)]: 5 }, earned: {} });
    assert.deepEqual(cleanBadges(null), NO_BADGES);
  });

  it('has a picture for every month', () => {
    assert.equal(badgeYear('2026-12-30'), 2027);
    for (const month of badgeShelf(2027)) {
      assert.ok(monthName(month));
      assert.ok(existsSync(new URL(`../public/images/rewards/badge-${month.slice(5)}-v1.webp`, import.meta.url)), month);
    }
    assert.ok(existsSync(new URL('../public/images/rewards/badge-empty-v1.webp', import.meta.url)));
  });
});
