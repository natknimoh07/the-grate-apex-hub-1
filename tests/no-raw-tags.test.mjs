// Lesson text is written with tags (<i>E. coli</i>). Places that show plain text must get it without them
// (owner, 2027-01-02: HB3 lesson titles showed "<i>E. coli</i>" on the course page).
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import test from 'node:test';

import { parseRecent } from '@/data/activity-rules';
import { HB1_IDEAS } from '@/data/hb1-ideas';
import { HB1_LOCAL_LESSONS, hb1LessonMeta } from '@/data/hb1-lessons';
import { buildPractice, toQuestion } from '@/data/legacy-questions';

const TAG = /<\/?[a-z][^>]*>|&(?:lt|gt|amp|quot);/i;
const json = (path) => JSON.parse(readFileSync(new URL(`../public/${path}`, import.meta.url), 'utf8'));
const strings = (value) => (typeof value === 'string' ? [value] : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []);
const clean = (value, where) => strings(value).forEach((text) => assert.ok(!TAG.test(text), `${where} shows a tag: ${text}`));

test('lesson lists show titles, summaries and section names without tags', () => {
  for (const lesson of HB1_LOCAL_LESSONS) clean(hb1LessonMeta(lesson), lesson.id);
  for (const [id, [, title]] of Object.entries(HB1_IDEAS)) clean(title, id);
});

test('questions and their topic labels have no tags, in every bank', () => {
  for (const file of readdirSync(new URL('../public/curriculum/', import.meta.url)).filter((name) => name.endsWith('.json'))) {
    const course = file.replace('.json', '');
    for (const set of json(`curriculum/${file}`).sets ?? []) {
      clean(set.name, file);
      const ready = set.questions.filter((question) => Array.isArray(question.o));
      for (const question of ready) clean({ ...toQuestion(question, { course, concept: '' }), id: '' }, `${file} ${question.id}`);
    }
  }
  const micro = json('curriculum/hb3micro.json').sets.flatMap((set) => set.questions);
  clean(buildPractice(micro, { course: 'hb3micro' }, 200, 'seed').map((question) => ({ ...question, id: '' })), 'practice');
});

test('battle topics have no tags in their names', () => {
  for (const course of json('battle-bank/index.json').courses) for (const topic of course.topics) clean(topic.title, `${course.id} ${topic.id}`);
});

test('milestones saved before the fix are shown without tags', () => {
  const now = Date.now();
  assert.equal(parseRecent([{ k: 'lesson', t: 'Enterobacteriaceae 1: <i>E. coli</i>', at: now }], now)[0].t, 'Enterobacteriaceae 1: E. coli');
});

test('picture captions and notes lose their tags before they are drawn', () => {
  const source = readFileSync(new URL('../src/components/learning/legacy-blocks.tsx', import.meta.url), 'utf8');
  assert.match(source, /caption: plainText\(b\.cap\)/);
  assert.match(source, /note: b\.note && plainText\(b\.note\)/);
});
