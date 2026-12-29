// Past questions are asked whole, not one option at a time (owner, 2026-12-29;
// scripts/merge-split-statements.mjs).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { toQuestion } from '../src/data/legacy-questions.ts';

const COURSES = ['hb2-anatomy', 'hb2-biochemistry', 'hb2-physiology'];
const sets = (course) => JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8')).sets;

test('no paper asks the same stem as several True or False questions in a row', () => {
  const stem = (q) => (q.o.join() === 'True,False' ? /^([\s\S]*?)(?:: |\n\s*\n\s*(?:\([A-J]\)|Statement:))/.exec(q.q)?.[1] : undefined);
  for (const course of COURSES) for (const set of sets(course)) set.questions.forEach((q, i) => {
    const mine = stem(q);
    if (!mine || /^true or false$/i.test(mine)) return;
    assert.notEqual(stem(set.questions[i + 1] ?? { o: [] }), mine, `${course} ${set.id} ${q.id}: run scripts/merge-split-statements.mjs`);
  });
});

test('a "select all" question keeps every right option', () => {
  let found = 0;
  for (const course of COURSES) for (const set of sets(course)) for (const q of set.questions) {
    if (!q.as) continue;
    found++;
    assert.equal(q.a, q.as[0], q.id);
    assert.ok(q.as.every((i) => i >= 0 && i < q.o.length), q.id);
    const asked = toQuestion(q, { course, concept: 'x' });
    assert.equal(asked.type, 'multi', q.id);
    assert.deepEqual(asked.answers, q.as, q.id);
  }
  assert.ok(found > 100);
});
