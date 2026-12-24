// The Godot games' generated content is what the lessons' own data gives today.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const { FILES, textOf } = await import('../scripts/games/export-content.mjs');

for (const [file, make] of Object.entries(FILES)) test(`${file} is up to date`, () => {
  assert.ok(readFileSync(file, 'utf8').replace(/\r\n/g, '\n') === textOf(make()), 'run scripts/games/export-content.mjs, then scripts/games/build.sh');
});

test('both games carry the same link to the app', () => {
  const link = (game) => readFileSync(`games/${game}/scripts/autoload/app_link.gd`, 'utf8').replace(/\r\n/g, '\n');
  assert.equal(link('pathway-lab'), link('med-term-scramble'));
});
