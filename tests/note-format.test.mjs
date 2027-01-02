import assert from 'node:assert/strict';
import test from 'node:test';

import { applyMarks, enter, join, listItem, marksOf, nextSize, packFormat, pieces, readFormat, replace, toggleList, trimRich, typedList } from '../src/data/note-format.ts';
import { mergePad } from '../src/data/lesson-pads-rules.ts';
import { addToMine, readSharedPad, sharedPadOf } from '../src/data/note-share-rules.ts';
import { fitLines, layNote } from '../src/data/note-pages-rules.ts';
import { spokenText } from '../src/data/spoken-text.ts';
import { jpegPdf } from '../src/lib/jpeg-pdf.ts';

const plain = (text) => ({ text, spans: [] });

test('marks are set, shared, and taken away without touching the words', () => {
  let note = applyMarks(plain('haem is red'), 0, 4, { b: 1 });
  note = applyMarks(note, 2, 7, { c: 1 });
  assert.equal(note.text, 'haem is red');
  assert.deepEqual(note.spans, [[0, 2, { b: 1 }], [2, 4, { b: 1, c: 1 }], [4, 7, { c: 1 }]]);
  assert.deepEqual(marksOf(note, 0, 4), { b: 1 });
  assert.deepEqual(marksOf(note, 0, 11), {});
  assert.deepEqual(applyMarks(note, 0, 11, { b: undefined, c: undefined }).spans, []);
  assert.equal(pieces(note).map((p) => p.text).join(''), note.text);
});

test('typing inside bold stays bold, and what follows moves along', () => {
  const note = replace({ text: 'ab cd', spans: [[0, 2, { b: 1 }], [3, 5, { i: 1 }]] }, 2, 2, 'X');
  assert.equal(note.text, 'abX cd');
  assert.deepEqual(note.spans, [[0, 3, { b: 1 }], [4, 6, { i: 1 }]]);
  assert.deepEqual(replace(note, 0, 6, '').spans, []);
});

test('sizes go up and down in steps and stop at the ends', () => {
  assert.equal(nextSize(14, true), 16);
  assert.equal(nextSize(12, false), 12);
  assert.equal(nextSize(28, true), 28);
});

test('lists: on, off, and from one kind to the other', () => {
  const on = toggleList(plain('one\ntwo\n\nthree'), 0, 14, 'number');
  assert.equal(on.rich.text, '1. one\n2. two\n\n3. three');
  assert.equal(toggleList(on.rich, 0, on.rich.text.length, 'number').rich.text, 'one\ntwo\n\nthree');
  assert.equal(toggleList(on.rich, 0, 5, 'bullet').rich.text, '• one\n2. two\n\n3. three');
  // The selection stays on the same words.
  const word = toggleList(plain('a\nword'), 2, 6, 'bullet');
  assert.equal(word.rich.text.slice(word.start, word.end), 'word');
});

test('Enter goes on with a list, counts again below, and ends it on an empty item', () => {
  const next = enter(plain('1. one\n2. two'), 6, 6);
  assert.equal(next.rich.text, '1. one\n2. \n3. two');
  assert.equal(next.start, 10);
  const over = enter(next.rich, 10, 10);
  assert.equal(over.rich.text, '1. one\n\n3. two');
  assert.equal(enter(plain('plain'), 2, 2).rich.text, 'pl\nain');
  assert.equal(enter(plain('• x'), 3, 3).rich.text, '• x\n• ');
});

test('"- " at the start of a line makes a bullet, and nowhere else', () => {
  assert.equal(typedList(plain('a\n- '), 4).rich.text, 'a\n• ');
  assert.equal(typedList(plain('a - '), 4), null);
  assert.equal(listItem('1.5 mg'), null);
});

test('formatting is kept only for the words it was made for, and only marks the app knows', () => {
  const note = applyMarks(plain('haem'), 0, 4, { b: 1, h: 2 });
  const saved = JSON.parse(JSON.stringify(packFormat(note)));
  assert.deepEqual(readFormat('haem', saved), note.spans);
  assert.deepEqual(readFormat('haem b', saved), []);
  assert.deepEqual(readFormat('haem', { n: 4, s: [[0, 99, { b: 1, f: 77, z: 900, x: 'url(evil)' }], 'no', [3]] }), [[0, 4, { b: 1 }]]);
  assert.equal(packFormat(plain('haem')), undefined);
});

test('formatting follows a note through merging, sharing and adding to mine', () => {
  const base = { lessonId: 'a', title: 'A', group: 'G', topic: 'T', strokes: [] };
  const merged = mergePad({ ...base, text: 'mine', spans: [[0, 4, { b: 1 }]], at: 4, base: 2, dirty: true }, { ...base, text: 'theirs', spans: [[0, 6, { i: 1 }]], at: 5 });
  assert.equal(merged.text, 'theirs\n\nmine');
  assert.deepEqual(merged.spans, [[0, 6, { i: 1 }], [8, 12, { b: 1 }]]);
  const sent = readSharedPad(JSON.parse(JSON.stringify(sharedPadOf({ ...base, text: '  haem is red', spans: [[2, 6, { c: 1 }]], at: 1 }))));
  assert.equal(sent.text, 'haem is red');
  const kept = addToMine({ text: 'mine', strokes: [], spans: [[0, 4, { b: 1 }]] }, sent, 'Ama');
  assert.equal(kept.text, 'mine\n\nFrom Ama:\nhaem is red');
  assert.deepEqual(kept.spans.map(([a, b]) => kept.text.slice(a, b)), ['mine', 'haem']);
  // A note from an older app has no formatting, and is still a note.
  assert.equal(readSharedPad({ title: 'A', group: '', topic: '', text: 'x', ink: '' }).fmt, undefined);
  assert.deepEqual(join(plain('a'), ' ', plain('b')), plain('a b'));
  assert.deepEqual(trimRich({ text: ' a ', spans: [[0, 3, { b: 1 }]] }), { text: 'a', spans: [[0, 1, { b: 1 }]] });
});

test('a page: lines fit the width, lists hang, and long words are cut', () => {
  const measure = (text) => text.length * 10;
  const lines = layNote(plain('• one two three\naaaaaaaaaaaaaaaaaaaaaaaaa'), 100, 14, measure);
  assert.ok(lines.every((line) => line.runs.every((run) => run.x + run.text.trimEnd().length * 10 <= 100)));
  assert.equal(lines.flatMap((line) => line.runs).map((run) => run.text).join('').replace(/\s/g, ''), '•onetwothree' + 'a'.repeat(25));
  assert.equal(lines[1].runs[0].x, 20);
  assert.deepEqual(fitLines([30, 30, 30], 50, 70), [[0], [1, 2]]);
});

test('reading aloud: formulas and signs become words', () => {
  assert.equal(spokenText('• CO₂ → HCO₃⁻'), 'CO2 to HCO3');
  assert.equal(spokenText('1. Uroporphyrinogen III'), 'Uroporphyrinogen 3');
});

test('the PDF holds each page, and its index points at the right places', () => {
  const pdf = jpegPdf([{ bytes: new Uint8Array([255, 216, 1]), width: 10, height: 14 }, { bytes: new Uint8Array([255, 216]), width: 10, height: 14 }], 'Haem (I)');
  const text = Buffer.from(pdf).toString('latin1');
  assert.match(text, /^%PDF-1\.4/);
  assert.match(text, /\/Count 2/);
  const at = Number(/startxref\n(\d+)/.exec(text)[1]);
  assert.equal(text.slice(at, at + 4), 'xref');
  const offsets = [...text.slice(at).matchAll(/^(\d{10}) 00000 n/gm)].map((m) => Number(m[1]));
  offsets.forEach((offset, i) => assert.ok(text.slice(offset).startsWith(`${i + 1} 0 obj`)));
});
