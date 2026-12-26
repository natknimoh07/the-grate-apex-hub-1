import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { eraseAt, groupPads, isEmptyPad, mergePad, pageHeightFor, PAGE_HEIGHT, parseInk } from '../src/data/lesson-pads-rules.ts';

const pad = (more = {}) => ({ lessonId: 'a', title: 'A', group: 'Anatomy', topic: 'Histology', text: '', strokes: [], at: 1, ...more });
const line = (y) => ({ c: 0, w: 4, p: [0, y, 100, y] });

test('the eraser takes away only the line it touches', () => {
  const strokes = [line(10), line(500)];
  assert.deepEqual(eraseAt(strokes, 50, 12), [strokes[1]]);
  assert.equal(eraseAt(strokes, 50, 250), strokes);
});

test('the page grows to hold everything written on it', () => {
  assert.equal(pageHeightFor([]), PAGE_HEIGHT);
  assert.equal(pageHeightFor([line(2000)]), 2200);
});

test('a note changed on two devices keeps both', () => {
  const remote = pad({ text: 'from the tablet', strokes: [line(1)], at: 5 });
  const merged = mergePad(pad({ text: 'from the laptop', strokes: [line(2)], at: 4, base: 2, dirty: true }), remote);
  assert.match(merged.text, /from the tablet/);
  assert.match(merged.text, /from the laptop/);
  assert.equal(merged.strokes.length, 2);
});

test('the newer account copy wins over an unchanged one, and a note deleted elsewhere goes', () => {
  assert.equal(mergePad(pad({ text: 'old', base: 1 }), pad({ text: 'new', at: 9 })).text, 'new');
  assert.equal(mergePad(pad({ text: 'old', base: 1 }), null), undefined);
  assert.equal(mergePad(pad({ text: 'not sent yet', dirty: true }), null).text, 'not sent yet');
});

test('notes are sorted by course then topic, and empty ones are left out', () => {
  const groups = groupPads([pad({ text: 'x' }), pad({ lessonId: 'b', group: 'Anatomy', topic: 'Embryology', text: 'y' }), pad({ lessonId: 'c' })]);
  assert.deepEqual(groups.map((g) => g.group), ['Anatomy']);
  assert.deepEqual(groups[0].topics.map((t) => t.topic), ['Embryology', 'Histology']);
  assert.ok(isEmptyPad(pad({ text: '  ' })));
  assert.deepEqual(parseInk('not json'), []);
});

test('the account may hold lesson notes, owner only, and Review notes is in Start here', () => {
  const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
  assert.match(read('firestore.grate-apex.rules'), /match \/progress\/\{uid\}\/lessonPads\/\{padId\}/);
  assert.match(read('src/app/learn/index.tsx'), /label: 'Start here', ids: \[[^\]]*'notes'/);
});
