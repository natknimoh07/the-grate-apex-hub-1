import assert from 'node:assert/strict';
import { test } from 'node:test';

import { flowBlocks, placeFor } from '../src/data/picture-flow.ts';

const p = (id) => ({ k: 'p', id });
const pic = (id, extra = {}) => ({ k: 'illus', id, w: 600, h: 500, ...extra });
const show = (blocks) => flowBlocks(blocks).map(({ block, beside }) => `${block.id}${beside ? '*' : ''}`).join(' ');

test('a slide picture goes to the top, with the words beside it', () => {
  assert.equal(show([p('a'), p('b'), pic('S', { side: 1 })]), 'S* a b');
});
test('several slide pictures are spread through the words, not stacked', () => {
  assert.equal(show([p('a'), p('b'), p('c'), p('d'), pic('S', { side: 1 }), pic('T', { side: 1 })]), 'S* a b T* c d');
});
test('another picture stays in its place, beside the words only when words follow it', () => {
  assert.equal(show([p('a'), pic('X'), p('b')]), 'a X* b');
  assert.equal(show([p('a'), pic('X')]), 'a X');
  assert.equal(show([p('a'), pic('X'), { k: 'table', id: 't' }]), 'a X t');
});
test('a very wide picture keeps the full width', () => {
  assert.equal(show([pic('W', { w: 1200, h: 400 }), p('a')]), 'W a');
});
test('nothing is lost, even with more pictures than words, or only pictures', () => {
  assert.equal(flowBlocks([p('a'), ...['1', '2', '3'].map((id) => pic(id, { side: 1 }))]).length, 4);
  assert.equal(show([pic('S', { side: 1 })]), 'S');
  for (let n = 1; n < 6; n += 1) for (let i = 0; i < n; i += 1) assert.ok(placeFor(i, n, 2) < 2);
});
