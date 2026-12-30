// The side menu button's words go for good a week after its first tap (owner, 2026-12-30). Run with: npm test
import assert from 'node:assert/strict';
import { test } from 'node:test';

const { menuLabelRetired } = await import('@/data/menu-button-rules');
const DAY = 86_400_000;

test('the words beside the menu button stay until a week after the first tap', () => {
  const tapped = 1_000_000;
  assert.equal(menuLabelRetired(undefined, tapped + 99 * DAY), false, 'never tapped: still explained');
  assert.equal(menuLabelRetired(tapped, tapped), false);
  assert.equal(menuLabelRetired(tapped, tapped + 7 * DAY - 1), false);
  assert.equal(menuLabelRetired(tapped, tapped + 7 * DAY), true);
});
