import assert from 'node:assert/strict';
import test from 'node:test';

import { held, MAX_ZOOM, moved, UNZOOMED } from '../src/data/zoom-rules.ts';

const picture = { width: 300, height: 200 };
const frame = { width: 300, height: 400 };

test('pinching keeps what is under the fingers there', () => {
  const zoom = moved(UNZOOMED, { x: 50, y: 20 }, { x: 50, y: 20 }, 2);
  assert.deepEqual(zoom, { scale: 2, x: -50, y: -20 });
});

test('the scale stays between the whole picture and the most', () => {
  assert.equal(held(moved(UNZOOMED, { x: 0, y: 0 }, { x: 0, y: 0 }, 50), picture, frame).scale, MAX_ZOOM);
  assert.deepEqual(held({ scale: 0.4, x: 30, y: 30 }, picture, frame), UNZOOMED);
});

test('the picture cannot be dragged out of its frame', () => {
  // At 1.5x it is 450 x 300: it may slide 75 sideways, and not at all up or down (the frame is taller).
  assert.deepEqual(held({ scale: 1.5, x: 500, y: 90 }, picture, frame), { scale: 1.5, x: 75, y: 0 });
});
