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
        assert.equal(q.tp ?? q.lt, found.topic.id, `${id} is on topic ${q.tp ?? q.lt}, not ${found.topic.id}`);
        assert.ok(!owner.has(`${course}:${id}`), `${id} is given to two lessons (${owner.get(`${course}:${id}`)} and ${lessonId})`);
        owner.set(`${course}:${id}`, lessonId);
      }
    }
  }
  assert.ok(owner.size > 1500, `only ${owner.size} past questions were given a lesson`);
});

test('every lesson whose topic has past questions practises some of them', () => {
  const subjects = { anatomy: 'hb2-anatomy', biochemistry: 'hb2-biochemistry', physiology: 'hb2-physiology' };
  for (const [subject, course] of Object.entries(subjects)) {
    const bank = JSON.parse(readFileSync(`public/curriculum/${course}.json`, 'utf8'));
    const perTopic = new Map();
    for (const q of bank.sets.flatMap((set) => set.questions)) if (q.tp ?? q.lt) perTopic.set(q.tp ?? q.lt, (perTopic.get(q.tp ?? q.lt) ?? new Set()).add(q.id));
    for (const topic of getSubjectTopics(subject)) {
      const have = perTopic.get(topic.id)?.size ?? 0;
      if (have < topic.lessons.length) continue; // too few questions to give every lesson one
      for (const lesson of topic.lessons) {
        const count = (PAST_QUESTION_LESSONS[course]?.[lesson.id] ?? '').split(' ').filter(Boolean).length;
        assert.ok(count > 0, `${lesson.id} has no past questions although its topic has ${have}`);
      }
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
