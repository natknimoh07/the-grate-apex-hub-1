// The learning engine's 2026-12-23 improvements: HB1 lessons and past questions
// count, reviews fit before the exam, typed recall, readiness, retention and
// anonymous question totals.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { builtTopics } from '@/data/topics';
import { conceptKeyForItem, getConceptEntry, getQuestion, getQuestionsByIds, getTopicQuestions, publishedTopics } from '@/data/curriculum';
import { HB1_LOCAL_LESSONS, hb1LessonMeta } from '@/data/hb1-lessons';
import { HB1_PRACTICE_IDS } from '@/data/hb1-lessons/practice-ids';
import { HB1_IDEAS } from '@/data/hb1-ideas';
import { askableBankQuestion, bankIdeaQuestionIds, buildBankIdeas } from '@/data/learning/bank-ideas';
import { toQuestion } from '@/data/legacy-questions';
import { dailyMixIds, topUpIds } from '@/data/learning/daily-practice';
import { beforeExam } from '@/data/learning/exam-horizon';
import { buildMemoryModel, extendMemoryModel, viewForExam } from '@/data/learning/memory';
import { lessonWeight, readinessPercent, studyNext } from '@/data/learning/readiness';
import { retentionOf } from '@/data/learning/retention';
import { emptyQueue, MAX_QUEUED, queueAnswers, queuedCount, shouldSend } from '@/data/learning/stats-queue';
import { DAY_MS } from '@/data/learning/time';
import { PAST_QUESTION_CONCEPTS } from '@/data/past-question-concepts';
import { PAST_QUESTION_LESSONS } from '@/data/past-question-lessons';
import { typedForm } from '@/data/typed-form';
import { cleanStats, handleStatsAction, judged } from '../api/_question-stats.mjs';

const T0 = Date.UTC(2026, 9, 1, 9);
const answer = (questionId, correct, day, mode = 'practice') => ({ questionId, lessonId: '', concept: '', correct, attemptedAt: T0 + day * DAY_MS, mode });

test('every HB1 lesson with practice questions is an idea (rerun scripts/learning-index.mjs)', () => {
  for (const lesson of HB1_LOCAL_LESSONS) {
    if (!(HB1_PRACTICE_IDS[lesson.id] ?? []).length) continue;
    assert.equal(HB1_IDEAS[lesson.id]?.[1], hb1LessonMeta(lesson).title, lesson.id);
  }
});

test('past questions are linked to an idea of their own lesson', () => {
  const lessonOf = new Map();
  let inLessons = 0;
  for (const [course, lessons] of Object.entries(PAST_QUESTION_LESSONS)) {
    for (const [lessonId, ids] of Object.entries(lessons)) {
      for (const id of ids.split(' ')) {
        lessonOf.set(`legacy:${course}:${id}`, lessonId);
        inLessons += 1;
      }
    }
  }
  let linked = 0;
  for (const [course, byConcept] of Object.entries(PAST_QUESTION_CONCEPTS)) {
    for (const [key, ids] of Object.entries(byConcept)) {
      assert.ok(getConceptEntry(key), `unknown concept ${key}`);
      for (const id of ids.split(' ')) {
        const full = `legacy:${course}:${id}`;
        assert.equal(getConceptEntry(key).lesson.id, lessonOf.get(full), full);
        assert.equal(conceptKeyForItem(full), key);
        assert.equal(conceptKeyForItem(`${full}:tf`), key);
        linked += 1;
      }
    }
  }
  assert.ok(linked / inLessons > 0.9, `${linked} of ${inLessons} linked`);
});

test('missing a past question shows in its idea', () => {
  const [course, byConcept] = Object.entries(PAST_QUESTION_CONCEPTS)[0];
  const [key, ids] = Object.entries(byConcept)[0];
  const id = `legacy:${course}:${ids.split(' ')[0]}`;
  const model = buildMemoryModel({ attempts: [answer(id, false, 0)], completions: [], now: T0 + DAY_MS });
  assert.equal(model.concepts.get(key).lastResult, 'incorrect');
});

test('HB1: answers and finishing a lesson make it an idea that falls due', () => {
  const lessonId = 'bmc-alkanes';
  const ids = bankIdeaQuestionIds(lessonId);
  assert.ok(ids.length > 5);
  const done = [{ lessonId, completedAt: T0 }];
  const wrong = buildBankIdeas([answer(ids[0], false, 1)], done, T0 + 3 * DAY_MS).get(lessonId);
  assert.equal(wrong.topicId, 'hb1:bmc');
  assert.equal(wrong.lastResult, 'incorrect');
  assert.equal(wrong.due, true);
  // A lesson not finished is remembered but not due.
  assert.equal(buildBankIdeas([answer(ids[0], false, 1)], [], T0 + 9 * DAY_MS).get(lessonId).due, false);
  // Daily 10 takes one of its questions, the missed one first.
  const picked = dailyMixIds([wrong], () => ids, (id) => (id === ids[2] ? { lastCorrect: false } : undefined), 10);
  assert.deepEqual(picked, [ids[2]]);
  // Two lessons still make a full Daily 10, at most five new questions from each.
  const filled = topUpIds(picked, [wrong], () => ids, () => undefined);
  assert.equal(filled.length, 6);
  assert.equal(new Set(filled).size, 6);
});

test('HB1: the real bank questions of a lesson can be asked', () => {
  const bank = JSON.parse(readFileSync('public/curriculum/bmc.json', 'utf8'));
  const loaded = new Map(bank.sets.flatMap((set) => set.questions).map((q) => [`legacy:bmc:${q.id}`, toQuestion(q, { course: 'bmc', concept: 'c' })]));
  const ids = bankIdeaQuestionIds('bmc-alkanes');
  assert.equal(ids.filter((id) => askableBankQuestion(loaded.get(id))).length, ids.length);
});

test('a question asked true/false or typed is the same question in memory, and extending equals rebuilding', () => {
  const question = publishedTopics.flatMap((topic) => getTopicQuestions(topic.id)).find((q) => typedForm(q));
  const attempts = [answer(question.id, true, 0), answer(`${question.id}:type`, true, 5)];
  const full = buildMemoryModel({ attempts, completions: [], now: T0 + 6 * DAY_MS });
  assert.equal(full.questions.get(question.id).correctStreak, 2);
  assert.equal(full.questions.size, 1);
  const grown = extendMemoryModel(buildMemoryModel({ attempts: attempts.slice(0, 1), completions: [], now: T0 + DAY_MS }), attempts.slice(1), T0 + 6 * DAY_MS);
  assert.deepEqual(grown.questions.get(question.id), full.questions.get(question.id));
});

test('the typed form of a question is found by its id and accepts the right option', () => {
  const question = builtTopics.flatMap((built) => built.questions).find((q) => getQuestion(q.id) && typedForm(q));
  const typed = getQuestion(`${question.id}:type`);
  assert.equal(typed.type, 'type');
  assert.equal(typed.accept[0].toLowerCase().length > 0, true);
  assert.equal(getQuestionsByIds([`${question.id}:type`]).length, 1);
  assert.equal(typedForm({ ...question, fixedOrder: true }), null);
  assert.equal(typedForm({ ...question, options: ['All of the above', 'b', 'c'], answer: 0 }), null);
});

test('with an exam ahead, the next review is never after halfway to it', () => {
  const record = { dueAt: T0 + 60 * DAY_MS, lastReviewedAt: T0 };
  const exam = T0 + 20 * DAY_MS;
  assert.equal(beforeExam(record, exam, T0).dueAt, T0 + 10 * DAY_MS);
  assert.equal(beforeExam(record, null, T0), record);
  assert.equal(beforeExam(record, T0 - DAY_MS, T0), record);
  // Already sooner: unchanged. Never less than a day after the review.
  assert.equal(beforeExam({ ...record, dueAt: T0 + 2 * DAY_MS }, exam, T0).dueAt, T0 + 2 * DAY_MS);
  assert.equal(beforeExam(record, T0 + 3600_000, T0).dueAt, T0 + DAY_MS);
  const model = buildMemoryModel({ attempts: [], completions: [{ lessonId: builtTopics[0].topic.lessons[0].id, completedAt: T0 }], now: T0 });
  assert.equal(viewForExam(model, null, T0).concepts.size, model.concepts.size);
});

test('retention counts right answers met again a week or more later', () => {
  const attempts = [answer('a', true, 0), answer('a', true, 8), answer('a', false, 20), answer('b', true, 0), answer('b', false, 2), answer('c', false, 0), answer('c', true, 30)];
  assert.deepEqual(retentionOf(attempts), { checked: 2, kept: 1 });
});

test('the totals queue holds only first answers and retention checks, and waits for enough', () => {
  const history = [answer('legacy:bmc:x', true, 0)];
  const queue = queueAnswers(emptyQueue(), [answer('legacy:bmc:x', false, 9), answer('legacy:bmc:y', true, 9), answer('legacy:bmc:y', false, 9)], history, () => 'bmc', T0);
  assert.deepEqual(queue.courses.bmc, { q: { 'legacy:bmc:y': [1, 1] }, kept: 0, checked: 1 });
  assert.equal(shouldSend(queue, T0), false);
  assert.equal(shouldSend(queue, T0 + 2 * DAY_MS), true);
  const many = queueAnswers(emptyQueue(), Array.from({ length: 200 }, (_, i) => answer(`legacy:bmc:${i}`, true, 0)), [], () => 'bmc', T0);
  assert.equal(queuedCount(many), MAX_QUEUED);
});

test('the server keeps only well-formed counts and never more than one per question', async () => {
  assert.deepEqual(cleanStats({ bmc: { q: { a: [5, 9], 'b.c': [1, 1] }, kept: 9, checked: 2 }, 'BAD/': { q: {} } }), { bmc: { q: { a: [1, 1] }, kept: 2, checked: 2 } });
  assert.deepEqual(judged({ q: { a: { r: 5, t: 30 }, b: { r: 29, t: 30 }, c: { r: 0, t: 3 } } }), { hard: [{ id: 'a', right: 5, total: 30 }], easy: [{ id: 'b', right: 29, total: 30 }] });
  const docs = new Map();
  const db = {
    doc: (path) => ({
      async get() { return { data: () => docs.get(path) }; },
      async set(data) { docs.set(path, data); },
      async update(changes) {
        const doc = docs.get(path);
        if (!doc) throw Object.assign(new Error('no document'), { code: 'NOT_FOUND' });
        for (const [key, sentinel] of Object.entries(changes)) {
          const parts = key.split('.');
          let at = doc;
          for (const part of parts.slice(0, -1)) at = at[part] ??= {};
          at[parts.at(-1)] = (at[parts.at(-1)] ?? 0) + sentinel.value;
        }
      },
    }),
  };
  const sent = await handleStatsAction({ body: { courses: { bmc: { q: { 'legacy:bmc:a': [1, 1] } } } }, statsAdmin: { db } });
  assert.equal(sent.status, 200);
  assert.deepEqual(docs.get('questionStats/bmc').q['legacy:bmc:a'], { r: 1, t: 1 });
  assert.deepEqual((await handleStatsAction({ body: {}, statsAdmin: null })).body, { saved: false });
});

test('readiness puts often-asked weak lessons first', () => {
  const row = (lessonId, past, mastery, state = 'learning') => ({ lessonId, title: lessonId, course: 'c', past, mastery, state, due: false });
  const rows = [row('rare', 0, 0, 'new'), row('often', 30, 0.2), row('strong', 30, 0.95, 'mastered')];
  assert.deepEqual(studyNext(rows).map((r) => r.lessonId), ['often', 'rare']);
  assert.ok(lessonWeight(30) > lessonWeight(0));
  assert.equal(readinessPercent([row('a', 3, 1), row('b', 3, 0)]), 50);
});
