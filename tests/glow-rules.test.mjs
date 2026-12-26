import assert from 'node:assert/strict';
import test from 'node:test';

const { AWAY_MS, GLOW_MS, glowLeft, opensAgain } = await import('../src/data/glow-rules.ts');

test('a glow lasts one minute from when it is first seen, however late that is', () => {
  assert.equal(GLOW_MS, 60_000);
  assert.equal(glowLeft(undefined, 10 * 60_000), 60_000);
  assert.equal(glowLeft(500_000, 500_000), 60_000);
  assert.equal(glowLeft(500_000, 540_000), 20_000);
  assert.equal(glowLeft(500_000, 560_000), 0);
  assert.equal(glowLeft(500_000, 900_000), 0);
});

test('it glows again only after a long time away', () => {
  assert.equal(opensAgain(0, AWAY_MS * 2), false);
  assert.equal(opensAgain(1000, 1000 + AWAY_MS - 1), false);
  assert.equal(opensAgain(1000, 1000 + AWAY_MS), true);
});
