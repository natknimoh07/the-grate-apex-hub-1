// Each HB2 lesson's practice also asks the past exam questions about that lesson
// (owner, 2026-12-06). The map is made by scripts/past-questions-by-lesson.mjs.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

import { findLesson, getLessonPastQuestions, getSubjectTopics, getLessonQuizBank, registerLessonPastQuestions } from '@/data/curriculum';
import { PAST_QUESTION_LESSONS } from '@/data/past-question-lessons';
import { toQuestion } from '@/data/legacy-questions';

test('every mapped past question exists, is on its lesson’s topic, and has one lesson only', () => {
  const owner = new Map();
  for (const [course, lessons] of Object.entries(PAST_QUESTION_LESSONS)) {
    const bank = JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8'));
    const byId = new Map(bank.sets.flatMap((set) => set.questions).map((q) => [q.id, q]));
    for (const [lessonId, ids] of Object.entries(lessons)) {
      const found = findLesson(lessonId);
      assert.ok(found, `${lessonId} is not a lesson`);
      for (const id of ids.split(' ')) {
        const q = byId.get(id);
        assert.ok(q, `${course} has no question ${id}`);
        assert.equal(q.tp, found.topic.id, `${id} is on topic ${q.tp}, not ${found.topic.id}`);
        assert.ok(!owner.has(`${course}:${id}`), `${id} is given to two lessons (${owner.get(`${course}:${id}`)} and ${lessonId})`);
        owner.set(`${course}:${id}`, lessonId);
      }
    }
  }
  assert.ok(owner.size > 1500, `only ${owner.size} past questions were given a lesson`);
});

// Strict (owner, 2026-12-22): a lesson practises only past questions it really covers, so a lesson may have none.
// But no past question may go unaccounted for: each is either given to a lesson or listed, with the
// lesson that came closest, in docs/past-question-lesson-gaps.json, to be taught (scripts/past-questions-by-lesson.mjs).
test('every past question on a topic with lessons is given to a lesson or listed as a gap', () => {
  const subjects = { anatomy: 'hb2-anatomy', biochemistry: 'hb2-biochemistry', physiology: 'hb2-physiology' };
  const gaps = JSON.parse(readFileSync('docs/past-question-lesson-gaps.json', 'utf8')).gaps;
  for (const [subject, course] of Object.entries(subjects)) {
    const bank = JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8'));
    const given = new Set(Object.values(PAST_QUESTION_LESSONS[course] ?? {}).flatMap((ids) => ids.split(' ')));
    const listed = new Set((gaps[course] ?? []).map((item) => item.id));
    const topicIds = new Set(getSubjectTopics(subject).map((topic) => topic.id));
    const seen = new Set();
    for (const q of bank.sets.flatMap((set) => set.questions)) {
      if (!topicIds.has(q.tp) || seen.has(q.id)) continue;
      seen.add(q.id);
      assert.ok(given.has(q.id) || listed.has(q.id), `${course} question ${q.id} (${q.tp}) is neither in a lesson nor in the gap list`);
      assert.ok(!(given.has(q.id) && listed.has(q.id)), `${q.id} is both given to a lesson and listed as a gap`);
    }
  }
});

test('past questions are marked as such, and join the lesson’s quiz bank once loaded', () => {
  const course = 'hb2-biochemistry';
  const lessonId = Object.keys(PAST_QUESTION_LESSONS[course])[0];
  const bank = JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8'));
  const byId = new Map(bank.sets.flatMap((set) => set.questions).map((q) => [q.id, q]));
  const list = PAST_QUESTION_LESSONS[course][lessonId].split(' ').map((id) => toQuestion(byId.get(id), { course, concept: 'x' }));
  assert.ok(list.length > 0 && list.every((question) => question.past === true));
  const before = getLessonQuizBank(lessonId).length;
  assert.equal(getLessonPastQuestions(lessonId).length, 0);
  registerLessonPastQuestions(lessonId, list);
  assert.equal(getLessonQuizBank(lessonId).length, before + list.length);
  registerLessonPastQuestions(lessonId, []);
});

test('a lesson’s own questions are not marked as past questions', () => {
  const lessonId = Object.keys(PAST_QUESTION_LESSONS['hb2-biochemistry'])[0];
  assert.ok(getLessonQuizBank(lessonId).every((question) => question.past !== true));
});
