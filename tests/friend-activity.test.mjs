import assert from 'node:assert/strict';
import { test } from 'node:test';

import { ACTIVITY_KEPT, addRecent, describeRecent, parseRecent } from '../src/data/activity-rules.ts';

const NOW = Date.UTC(2026, 11, 21, 12);
const DAY = 86_400_000;

test('a new milestone goes first and the same one is kept once', () => {
  const first = addRecent([], { k: 'lesson', t: 'Glycolysis', at: NOW - 3000 }, NOW);
  const again = addRecent(first, { k: 'lesson', t: 'Glycolysis', at: NOW }, NOW);
  assert.equal(again.length, 1);
  assert.equal(again[0].at, NOW);
});

test('only the latest few milestones are kept', () => {
  let list = [];
  for (let i = 0; i < 10; i += 1) list = addRecent(list, { k: 'lesson', t: `Lesson ${i}`, at: NOW - (10 - i) * 1000 }, NOW);
  assert.equal(list.length, ACTIVITY_KEPT);
  assert.equal(list[0].t, 'Lesson 9');
});

test('milestones older than 14 days, odd shapes and far-future times are dropped', () => {
  const cleaned = parseRecent([
    { k: 'lesson', t: 'Old', at: NOW - 15 * DAY },
    { k: 'lesson', t: 'Fine', at: NOW - DAY },
    { k: 'bad', t: 'Wrong kind', at: NOW },
    { k: 'topic', t: 'Future', at: NOW + 5 * DAY },
    { k: 'apex', t: 12, at: NOW },
    null,
    'text',
  ], NOW);
  assert.deepEqual(cleaned.map((item) => item.t), ['Fine']);
  assert.deepEqual(parseRecent('nothing', NOW), []);
});

test('what the card says for each kind', () => {
  assert.equal(describeRecent({ k: 'lesson', t: 'Glycolysis' }), 'completed “Glycolysis”');
  assert.equal(describeRecent({ k: 'topic', t: 'Enzymes' }), 'finished the topic “Enzymes”');
  assert.equal(describeRecent({ k: 'apex', t: '' }), 'took on the Apex Challenge');
});
