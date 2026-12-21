// The Christmas logo (data/seasonal-logo.ts): the Santa hat is on from 21 Dec 2026 to the
// end of 3 Jan 2027 (device day), then the plain mark returns.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { santaHatOn, SANTA_HAT_FROM, SANTA_HAT_UNTIL } = await import('@/data/seasonal-logo');
const at = (y, m, d, h = 12) => new Date(y, m - 1, d, h).getTime();

describe('Santa hat on the logo', () => {
  it('is worn from 21 December 2026 to the end of 3 January 2027', () => {
    assert.equal(SANTA_HAT_FROM, '2026-12-21');
    assert.equal(SANTA_HAT_UNTIL, '2027-01-03');
    assert.equal(santaHatOn(at(2026, 12, 21, 0)), true);
    assert.equal(santaHatOn(at(2026, 12, 25)), true);
    assert.equal(santaHatOn(at(2027, 1, 1)), true);
    assert.equal(santaHatOn(new Date(2027, 0, 3, 23, 59).getTime()), true);
  });
  it('is gone before and after', () => {
    assert.equal(santaHatOn(new Date(2026, 11, 20, 23, 59).getTime()), false);
    assert.equal(santaHatOn(at(2027, 1, 4, 0)), false);
    assert.equal(santaHatOn(at(2027, 6, 1)), false);
  });
});
