// Daily quests tick by themselves when a lesson or quiz is finished outside the quest card
// (owner, 2026-12-24). Every screen that ends a lesson or a quiz must call markQuest.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const source = (file) => readFileSync(new URL(`../src/${file}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');

test('finishing an HB2 lesson ticks "Finish a lesson"', () => {
  assert.match(source('data/learning/actions.ts'), /markQuest\('lesson'\)/);
});

test('finishing an HB1 lesson ticks "Finish a lesson"', () => {
  const page = source('app/learn/hb-lesson.tsx');
  assert.match(page, /import \{ markQuest \} from '@\/data\/daily-quest'/);
  const finish = page.slice(page.indexOf('async function finishHb1'));
  assert.match(finish.slice(0, 700), /markQuest\('lesson'\)/);
});

test('handing in a quiz or review ticks its quest (quiz, review, sprint, weakest)', () => {
  const actions = source('data/learning/actions.ts');
  const rules = source('data/learning/quest-rules.ts');
  for (const quest of ['sprint', 'weakest', 'review', 'quiz']) assert.match(rules, new RegExp(`'${quest}'`));
  assert.match(actions, /const quest = questForQuiz\(/);
  assert.match(actions, /if \(quest\) void markQuest\(quest\)/);
});

test('finishing an HB practice ticks "Finish a quiz", but an Apex run does not', () => {
  const page = source('app/learn/hb-practice.tsx');
  assert.match(page, /import \{ markQuest \} from '@\/data\/daily-quest'/);
  assert.match(page, /if \(answered > 0 && !apex\) void markQuest\('quiz'\)/);
});
