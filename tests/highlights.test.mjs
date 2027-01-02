// The learner's highlights in lessons (owner, 2026-12-30). Run with: npm test
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { accountCopy, addHighlight, findHighlight, highlightAt, mergeHighlights, trimSpan } from '../src/data/highlight-rules.ts';

const TEXT = 'The heart has four chambers. The heart pumps blood to the lungs and to the body. Valves keep blood moving one way.';
const span = (words, from = 0) => { const start = TEXT.indexOf(words, from); return { start, end: start + words.length }; };
const wordsOf = (text, item) => { const found = findHighlight(text, item); return found && text.slice(found.start, found.end); };

describe('highlights', () => {
  it('finds the same words again, and the right one of two equal words', () => {
    const second = span('The heart', 10);
    const [item] = addHighlight(TEXT, [], second);
    assert.deepEqual(findHighlight(TEXT, item), second);
  });

  it('follows the words when the page shows more text before them', () => {
    const [item] = addHighlight(TEXT, [], span('pumps blood'));
    assert.equal(wordsOf(`Part 2 of 9. A new opening paragraph. ${TEXT}`, item), 'pumps blood');
  });

  it('shows on another page only where the sentence is the same', () => {
    const [short] = addHighlight(TEXT, [], span('blood'));
    assert.equal(findHighlight('Red cells carry oxygen in blood, plasma carries the rest.', short), null);
    const [long] = addHighlight(TEXT, [], span('Valves keep blood moving one way.'));
    assert.equal(wordsOf('Summary: Valves keep blood moving one way.', long), 'Valves keep blood moving one way.');
  });

  it('joins highlights that touch, and leaves the others alone', () => {
    let items = addHighlight(TEXT, [], span('four chambers'));
    items = addHighlight(TEXT, items, span('pumps blood'));
    items = addHighlight(TEXT, items, span('blood to the lungs'));
    assert.deepEqual(items.map((item) => item.q), ['four chambers', 'pumps blood to the lungs']);
  });

  it('knows the highlight under a tap, so that one can be removed', () => {
    const items = addHighlight(TEXT, [], span('four chambers'));
    const inside = TEXT.indexOf('chambers') + 2;
    assert.equal(highlightAt(TEXT, items, { start: inside, end: inside }), items[0]);
    assert.equal(highlightAt(TEXT, items, { start: 0, end: 0 }), undefined);
  });

  it('drops spaces at the ends of a selection', () => {
    assert.deepEqual(trimSpan('  ab ', { start: 0, end: 5 }), { start: 2, end: 4 });
    assert.equal(trimSpan('   ', { start: 0, end: 3 }), null);
  });

  it('keeps the newer copy of each lesson, so a removed highlight stays removed', () => {
    const item = { q: 'a', p: '', s: '', o: 0 };
    const merged = mergeHighlights({ one: { at: 5, items: [] }, two: { at: 1, items: [item] } }, { one: { at: 3, items: [item] }, two: { at: 9, items: [] } });
    assert.deepEqual(merged, { one: { at: 5, items: [] }, two: { at: 9, items: [] } });
  });

  it('sends a small copy to the account, the newest lessons first', () => {
    const all = Object.fromEntries(Array.from({ length: 100 }, (_, i) => [`lesson-${i}`, { at: i, items: [{ q: 'x'.repeat(2000), p: '', s: '', o: 0 }] }]));
    const copy = accountCopy(all);
    assert.ok(JSON.stringify(copy).length < 62_000);
    assert.ok(copy['lesson-99'] && !copy['lesson-0']);
  });
});

it('a highlight keeps its colour, and another colour beside it stays its own', () => {
  const text = 'Iron sits in the middle of haem and binds oxygen there.';
  const one = addHighlight(text, [], { start: 0, end: 4 }, 2);
  assert.equal(one[0].c, 2);
  const two = addHighlight(text, one, { start: 4, end: 9 }, 3);
  assert.deepEqual(two.map((item) => item.c), [2, 3]);
  assert.equal(addHighlight(text, one, { start: 4, end: 9 }, 2).length, 1);
  assert.equal('c' in addHighlight(text, [], { start: 0, end: 4 })[0], false);
});
