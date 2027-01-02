import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import test from 'node:test';

const { WRITTEN_PAPERS } = await import('../src/data/written-questions/index.ts');
const { HB1_LOCAL_LESSONS } = await import('../src/data/hb1-lessons/index.ts');

const questions = WRITTEN_PAPERS.flatMap((paper) => paper.questions);
const lessons = new Set(HB1_LOCAL_LESSONS.map((lesson) => lesson.id));

test('written questions have their own ids, a model answer and a real lesson', () => {
  assert.equal(new Set(questions.map((q) => q.id)).size, questions.length);
  for (const question of questions) {
    assert.ok(question.q.trim().length > 5, question.id);
    assert.ok(question.answer.length && question.answer.every((point) => point.trim()), question.id);
    if (question.img) assert.ok(existsSync(`public${question.img}`), `${question.id}: ${question.img}`);
    if (question.lesson) assert.ok(lessons.has(question.lesson), `${question.id}: ${question.lesson}`);
  }
});

test('a model answer fits what the AI marker reads', () => {
  for (const question of questions) {
    assert.ok(question.answer.length <= 20, question.id);
    assert.ok(question.answer.every((point) => point.length <= 600), question.id);
  }
});

test('the written page is a hidden route and is reached from the course page', () => {
  assert.ok(existsSync('src/app/learn/written.tsx'));
  for (const file of ['src/components/app-tabs.web.tsx', 'src/components/app-tabs.tsx']) assert.match(readFileSync(file, 'utf8'), /name="learn\/written"/);
  assert.match(readFileSync('src/app/learn/hb-course.tsx', 'utf8'), /routes\.written\(/);
});
