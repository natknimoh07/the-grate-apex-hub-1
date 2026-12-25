import assert from 'node:assert/strict';
import { test } from 'node:test';

import { rotateForSlot, stumpPercentages, suggestionSlot } from '../src/data/feed-suggestion-rules.ts';

test('a row of suggestions follows every tenth post', () => {
  const slots = Array.from({ length: 25 }, (_, index) => suggestionSlot(index));
  assert.deepEqual(slots.flatMap((slot, index) => (slot === null ? [] : [[index, slot]])), [[9, 0], [19, 1]]);
});

test('later rows start with other people and keep everyone', () => {
  assert.deepEqual(rotateForSlot([1, 2, 3, 4, 5], 1), [4, 5, 1, 2, 3]);
  assert.deepEqual(rotateForSlot([], 2), []);
});

test('stamp percentages add up to 100', () => {
  assert.deepEqual(stumpPercentages(4, 15), { right: 27, wrong: 73 });
  assert.deepEqual(stumpPercentages(1, 8), { right: 13, wrong: 87 });
  assert.deepEqual(stumpPercentages(0, 0), { right: 0, wrong: 0 });
});
