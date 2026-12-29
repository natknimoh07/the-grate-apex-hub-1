// "Asked in past papers" (owner, 2026-12-22): statements that teach past-exam ideas no lesson text covered
// (src/data/past-facts/). Every statement names real bank questions of its lesson's own topic.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { findLesson } from '@/data/curriculum';
import { PAST_FACTS, PAST_SKIPS, pastFactQuestionIds } from '@/data/past-facts';
import { PAST_QUESTION_LESSONS } from '@/data/past-question-lessons';

const COURSES = ['hb2-anatomy', 'hb2-biochemistry', 'hb2-physiology'];
const banks = COURSES.map((course) => ({ course, ids: new Map(JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8')).sets.flatMap((set) => set.questions).map((q) => [q.id, q])) }));

test('every statement is on a real lesson, short, plain text, and names real questions of that lesson’s topic', () => {
  let questions = 0;
  for (const [lessonId, facts] of Object.entries(PAST_FACTS)) {
    const found = findLesson(lessonId);
    assert.ok(found, `${lessonId} is not a lesson`);
    for (const f of facts) {
      assert.ok(f.t.length >= 40 && f.t.length <= 900, `${lessonId}: statement length ${f.t.length}`);
      assert.ok(!/[*<>`]|==|slide \d/i.test(f.t), `${lessonId}: markup or slide number in "${f.t.slice(0, 40)}"`);
      assert.ok(/[.)]$/.test(f.t), `${lessonId}: "${f.t.slice(0, 40)}" does not end with a full stop`);
      const ids = pastFactQuestionIds(f);
      assert.ok(ids.length > 0, `${lessonId}: a statement names no question`);
      for (const id of ids) {
        const q = banks.map((b) => b.ids.get(id)).find(Boolean);
        assert.ok(q, `${lessonId}: no past question ${id}`);
        assert.equal(q.tp, found.topic.id, `${id} is on topic ${q.tp} but its statement is in ${lessonId}`);
        questions++;
      }
    }
  }
  // Lower than the 300 of before 2026-12-29: split True/False statements became whole questions.
  assert.ok(questions > 250, `only ${questions} questions are taught`);
});

test('a lesson shows its statements, and each question goes to the lesson that teaches it', () => {
  const given = new Map();
  for (const lessons of Object.values(PAST_QUESTION_LESSONS)) for (const [lessonId, ids] of Object.entries(lessons)) for (const id of ids.split(' ')) given.set(id, lessonId);
  for (const [lessonId, facts] of Object.entries(PAST_FACTS)) {
    const lesson = findLesson(lessonId).lesson;
    assert.equal(lesson.pastFacts?.length, facts.length, `${lessonId} does not show its statements`);
    for (const f of facts) for (const id of pastFactQuestionIds(f)) assert.equal(given.get(id), lessonId, `${id} should be practised in ${lessonId}`);
  }
});

test('a question is taught once, and a skipped question has a reason', () => {
  // A question with several options may have a statement for each, all in the one lesson that practises it.
  const seen = new Map();
  for (const [lessonId, facts] of Object.entries(PAST_FACTS)) for (const f of facts) for (const id of pastFactQuestionIds(f)) {
    assert.ok(!seen.has(id) || seen.get(id) === lessonId, `${id} is taught by two lessons`);
    seen.set(id, lessonId);
  }
  for (const [id, reason] of Object.entries(PAST_SKIPS)) {
    assert.ok(!seen.has(id), `${id} is both taught and skipped`);
    assert.ok(reason.length > 20, `${id}: give the reason`);
  }
  const gaps = JSON.parse(readFileSync('docs/past-question-lesson-gaps.json', 'utf8')).gaps;
  for (const list of Object.values(gaps)) for (const item of list) assert.ok(PAST_SKIPS[item.id], `${item.id} is a gap with no statement and no reason: teach it in src/data/past-facts/`);
});
