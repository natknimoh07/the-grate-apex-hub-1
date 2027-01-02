// Every question's answers are option numbers that exist (a word in their place marks every pick wrong).
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';

const FOLDER = new URL('../public/curriculum/', import.meta.url);

test('the right options of every bank question are numbers of its options', () => {
  const wrong = [];
  for (const file of readdirSync(FOLDER).filter((name) => name.endsWith('.json'))) {
    const bank = JSON.parse(readFileSync(new URL(file, FOLDER), 'utf8'));
    for (const set of bank.sets ?? []) {
      for (const question of set.questions ?? []) {
        if (question.kind === 'input') continue;
        const picks = question.as ?? [question.a];
        if (!picks.every((i) => Number.isInteger(i) && i >= 0 && i < question.o.length)) wrong.push(`${file} ${set.id} ${question.id}`);
        else if (question.as && question.a !== question.as[0]) wrong.push(`${file} ${set.id} ${question.id} (a is not the first right option)`);
      }
    }
  }
  assert.deepEqual(wrong, []);
});
