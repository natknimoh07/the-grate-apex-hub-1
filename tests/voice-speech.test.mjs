import assert from 'node:assert/strict';
import { test } from 'node:test';

import { heardSomething, speakableText, speechChunks } from '../src/lib/voice-speech.ts';

test('speakableText drops Markdown, links and emoji', () => {
  assert.equal(speakableText('## Heart\n**Systole** is when the ventricles contract 🎉. See https://example.com now.'), 'Heart Systole is when the ventricles contract . See now.');
});

test('speechChunks keeps short replies whole and splits long ones at sentence ends', () => {
  assert.deepEqual(speechChunks('Glycolysis happens in the cytoplasm. It makes two ATP.'), ['Glycolysis happens in the cytoplasm. It makes two ATP.']);
  const long = Array.from({ length: 8 }, (_, i) => `Sentence number ${i} explains one small idea about the kidney.`).join(' ');
  const chunks = speechChunks(long);
  assert.ok(chunks.length > 1);
  assert.ok(chunks.every((chunk) => chunk.length <= 180));
  assert.equal(chunks.join(' '), long);
});

test('speechChunks cuts one very long sentence and handles empty replies', () => {
  const run = Array.from({ length: 60 }, () => 'word').join(' ');
  assert.ok(speechChunks(run).every((chunk) => chunk.length <= 180));
  assert.deepEqual(speechChunks('  **  ** '), []);
});

test('heardSomething ignores silence and noise', () => {
  assert.equal(heardSomething(''), false);
  assert.equal(heardSomething(' . '), false);
  assert.equal(heardSomething('what is the vagus nerve'), true);
});

import { rankVoices } from '../src/lib/voice-speech.ts';

test('the best sounding English voice comes first', () => {
  const ranked = rankVoices([
    { name: 'eSpeak English', lang: 'en-GB' },
    { name: 'Fred', lang: 'en-US' },
    { name: 'Deutsch', lang: 'de-DE' },
    { name: 'Google UK English Female', lang: 'en-GB' },
    { name: 'Microsoft Sonia Online (Natural) - English (United Kingdom)', lang: 'en-GB' },
  ]);
  assert.equal(ranked[0].name.startsWith('Microsoft Sonia'), true);
  assert.equal(ranked[1].name, 'Google UK English Female');
  assert.equal(ranked.some((v) => v.lang === 'de-DE'), false);
  assert.equal(ranked[ranked.length - 1].name === 'eSpeak English' || ranked[ranked.length - 1].name === 'Fred', true);
});
