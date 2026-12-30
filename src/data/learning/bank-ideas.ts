// HB1 in the learning engine (2026-12-23). HB1 lessons are not "topics" with
// hand-written concepts, so each lesson is one idea: every answer to one of its
// practice questions (any form of it) and finishing the lesson feed the same
// spaced-repetition scheduler as the HB2 concepts. Daily 10, Spaced review and
// Exam readiness read these beside the HB2 concepts. Pure.
import { HB1_PRACTICE_IDS } from '@/data/hb1-lessons/practice-ids';
import { HB1_IDEAS } from '@/data/hb1-ideas';
import { beforeExam, examWeight } from '@/data/learning/exam-horizon';
import type { ConceptMemory, HistoryAttempt, LessonCompletion } from '@/data/learning/memory';
import { baseQuestionId } from '@/data/learning/question-ids';
import { type ReviewedAnswer, reviewedDueIdea } from '@/data/learning/review-credit';
import { applyAnswer, applyLearned, classify, emptyMemory, isDue, masteryEstimate, type MemoryRecord, reviewPriority } from '@/data/learning/scheduler';

export const bankTopicId = (course: string) => `hb1:${course}`;
export const isBankTopic = (topicId: string) => topicId.startsWith('hb1:');

/** A lesson's questions as the app's ids ("legacy:<course>:<id>"). */
export function bankIdeaQuestionIds(lessonId: string): string[] {
  const idea = HB1_IDEAS[lessonId];
  return idea ? (HB1_PRACTICE_IDS[lessonId] ?? []).map((id) => `legacy:${idea[0]}:${id}`) : [];
}

/**
 * Can a loaded HB1 question be asked in Daily 10 and Spaced review? The bank marks every
 * original question `reviewEligible: false` (that flag keeps them out of the HB2 concept
 * review), so it is not looked at here.
 */
export const askableBankQuestion = (question: { usage?: string } | undefined) => Boolean(question && question.usage !== 'learn');

let lessonByQuestion: Map<string, string> | null = null;
/** The HB1 lesson a question belongs to, whatever form it was asked in. */
export function bankLessonOf(questionId: string): string | undefined {
  if (!lessonByQuestion) {
    lessonByQuestion = new Map();
    for (const lessonId of Object.keys(HB1_IDEAS)) for (const id of bankIdeaQuestionIds(lessonId)) lessonByQuestion.set(id, lessonId);
  }
  return lessonByQuestion.get(baseQuestionId(questionId));
}

/** The course of an HB1 idea's questions ("legacy:bmc:alk01" → "bmc"). */
export const bankCourseOf = (questionId: string) => /^legacy:([a-z]+):/.exec(questionId)?.[1] ?? null;

/**
 * The HB1 ideas this learner has met (answered or finished), by lesson id.
 * Only finished lessons fall due: a past paper sat early does not mean the
 * lesson was studied (the same rule as HB2).
 */
export function buildBankIdeas(
  attempts: readonly HistoryAttempt[],
  completions: readonly LessonCompletion[],
  now: number,
  examAt: number | null = null,
  /** Filled with the answers that brought back a finished lesson that was due. */
  reviews?: ReviewedAnswer[]
): Map<string, ConceptMemory> {
  type Event = { at: number; lessonId: string; attempt?: HistoryAttempt };
  const events: Event[] = [];
  for (const attempt of attempts) {
    const lessonId = bankLessonOf(attempt.questionId);
    if (lessonId) events.push({ at: attempt.attemptedAt, lessonId, attempt });
  }
  const finished = new Set<string>();
  for (const completion of completions) {
    if (!HB1_IDEAS[completion.lessonId]) continue;
    finished.add(completion.lessonId);
    events.push({ at: completion.completedAt, lessonId: completion.lessonId });
  }
  events.sort((a, b) => a.at - b.at || (a.attempt ? 1 : -1));

  const records = new Map<string, MemoryRecord>();
  for (const { at, lessonId, attempt } of events) {
    const record = records.get(lessonId) ?? emptyMemory();
    const updated = attempt
      ? applyAnswer(record, { at, correct: attempt.correct, mode: attempt.mode, partial: attempt.partial, confidence: attempt.confidence })
      : applyLearned(record, at);
    if (reviews && attempt && finished.has(lessonId) && reviewedDueIdea(record, updated, examAt, at)) reviews.push({ attempt, lessonId });
    records.set(lessonId, updated);
  }

  const out = new Map<string, ConceptMemory>();
  for (const [lessonId, raw] of records) {
    const [course, title, past] = HB1_IDEAS[lessonId];
    const record = beforeExam(raw, examAt, now);
    out.set(lessonId, {
      ...record,
      key: `hb1:${lessonId}`,
      topicId: bankTopicId(course),
      lessonId,
      conceptId: lessonId,
      name: title,
      state: classify(record),
      due: finished.has(lessonId) && isDue(record, now),
      mastery: masteryEstimate(record, now),
      priority: reviewPriority(record, now) + examWeight(past),
    });
  }
  return out;
}
