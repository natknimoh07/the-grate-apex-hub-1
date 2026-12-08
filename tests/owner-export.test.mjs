import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { test } from 'node:test';

import { isExportOwner, quizExportHtml } from '../src/data/owner-export.ts';

const hash = (text) => createHash('sha256').update(text).digest('hex');

test('only the listed email can export', async () => {
  const hashes = [hash('owner@example.com')];
  assert.equal(await isExportOwner(' Owner@Example.com ', hashes), true);
  assert.equal(await isExportOwner('student@example.com', hashes), false);
  assert.equal(await isExportOwner(null, hashes), false);
  assert.equal(await isExportOwner('owner@example.com', []), false);
});

test('the printed page lists the questions, then answers that match the shuffled letters', () => {
  const options = ['Liver', 'Kidney', 'Spleen', 'Lung'];
  const html = quizExportHtml([{ id: 'q1', type: 'choice', prompt: 'Which <organ>?', concept: 'c', options, answer: 2, explanation: 'Because.' }], 'Test');
  assert.ok(html.includes('Which &lt;organ&gt;?'));
  const shown = [...html.matchAll(/<li>(.*?)<\/li>/g)].map((match) => match[1]);
  assert.deepEqual([...shown].sort(), [...options].sort());
  assert.ok(html.indexOf('<h2>Answers</h2>') > html.indexOf('<li>'));
  assert.ok(html.includes(`${'ABCD'[shown.indexOf('Spleen')]}. Spleen`));
});
