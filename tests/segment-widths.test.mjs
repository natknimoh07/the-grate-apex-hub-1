import assert from 'node:assert/strict';
import { test } from 'node:test';

import { labelWidth, segmentWidths } from '../src/data/segment-widths.ts';

const sum = (list) => list.reduce((total, part) => total + part, 0);
// The button rows on a 390 px phone.
const PHONE = 340;

test('parts are equal when every label fits', () => {
  const { widths, wrap } = segmentWidths(['Courses', 'Atlas'], PHONE);
  assert.deepEqual(widths, [170, 170]);
  assert.equal(wrap, false);
});

test('a longer label gets more room instead of being cut off', () => {
  for (const labels of [
    ['15 min', '30 min', '45 min', '1 h', '1 h 30', '2 h'],
    ['A few minutes', 'Half an hour', 'An hour +'],
    ['Discover', 'App guide', 'What’s new', 'About'],
  ]) {
    const { widths, wrap } = segmentWidths(labels, PHONE);
    assert.equal(wrap, false, labels.join());
    assert.ok(Math.abs(sum(widths) - PHONE) < 0.01);
    labels.forEach((label, i) => assert.ok(widths[i] >= labelWidth(label), `${label} is cut off`));
  }
});

test('labels that cannot fit side by side take a second line', () => {
  const { widths, wrap } = segmentWidths(['HB1 · Semester 1', 'HB1 · Semester 2', 'HB2 · Semester 1'], PHONE);
  assert.equal(wrap, true);
  assert.ok(Math.abs(sum(widths) - PHONE) < 0.01);
});

test('nothing is measured yet: no widths', () => {
  assert.deepEqual(segmentWidths(['A', 'B'], 0).widths, [0, 0]);
});
