// A reading section polished on first read must look exactly like one polished up front,
// and must not do its work before it is read (start-up cost, data/lazy-chunk.ts).
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { lazyChunk } from '../src/data/lazy-chunk.ts';
import { publishedTopics } from '../src/data/curriculum.ts';

const section = () => ({
  title: 'Sodium',
  figure: 'fig-1',
  teach: ['Na⁺ moves in.', 'Then out.'],
  paragraphs: ['Lecture text about 5 mmol/L.'],
  keyPoints: ['One', 'Two'],
});

const shout = (chunk) => ({
  ...chunk,
  ...(chunk.teach ? { teach: chunk.teach.map((t) => t.toUpperCase()) } : {}),
  ...(chunk.paragraphs ? { paragraphs: chunk.paragraphs.map((t) => t.toUpperCase()) } : {}),
  ...(chunk.keyPoints ? { keyPoints: chunk.keyPoints.map((t) => t.toUpperCase()) } : {}),
});

test('a lazy section equals the eagerly transformed one, key for key', () => {
  const lazy = lazyChunk(section(), shout);
  assert.deepEqual(lazy, shout(section()));
  assert.equal(JSON.stringify(lazy), JSON.stringify(shout(section())));
  assert.deepEqual(Object.keys(lazy), Object.keys(section()));
});

test('the transform runs only when text is first read, and only once', () => {
  let calls = 0;
  const lazy = lazyChunk(section(), (chunk) => {
    calls += 1;
    return shout(chunk);
  });
  assert.equal(calls, 0);
  assert.equal(lazy.title, 'Sodium');
  assert.equal(lazy.figure, 'fig-1');
  assert.equal(calls, 0, 'fields the transform never changes do not trigger it');
  void lazy.teach;
  void lazy.paragraphs;
  void { ...lazy };
  assert.equal(calls, 1);
});

test('a field the section does not have stays absent', () => {
  const lazy = lazyChunk({ title: 'Plain' }, shout);
  assert.deepEqual(Object.keys(lazy), ['title']);
  assert.equal(lazy.teach, undefined);
});

test('every real section can be read and has text where it had teaching', () => {
  let sections = 0;
  for (const topic of publishedTopics) {
    for (const lesson of topic.lessons) {
      for (const chunk of lesson.chunks) {
        sections += 1;
        if (chunk.teach) assert.ok(chunk.teach.every((text) => typeof text === 'string' && text.length > 0));
      }
    }
  }
  assert.ok(sections > 1000);
});
