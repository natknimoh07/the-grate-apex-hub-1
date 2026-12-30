// What counts as a review (owner, 2026-12-30: "review questions done under any other part, for eg. sprint,
// daily 10, etc, should be counted as done in the review section"). An answer that brings back an idea that
// was due is a review, whichever part of the app asked it: a sprint, the Daily 10, a quiz, a past paper.
// Pure; learning/memory.ts (HB2 ideas) and learning/bank-ideas.ts (HB1 lessons) note these answers while
// they replay the history, so nothing extra is saved or read.
import { dueBeforeExam } from '@/data/learning/exam-horizon';
import type { HistoryAttempt, MemoryModel } from '@/data/learning/memory';
import type { MemoryRecord } from '@/data/learning/scheduler';

export type ReviewedAnswer = { attempt: HistoryAttempt; lessonId: string };

/** The day's review is done after this many due ideas (the smallest review session), or when none is left. */
export const ENOUGH_REVIEWS = 10;

/** Was the idea due when it was answered, and no longer due after it? */
export const reviewedDueIdea = (before: MemoryRecord, after: MemoryRecord, examAt: number | null, at: number) =>
  dueBeforeExam(before, examAt, at) && !dueBeforeExam(after, examAt, at);

/** The model's reviewed answers; only studied lessons fall due, so only theirs count. */
export const studiedReviews = (model: MemoryModel): HistoryAttempt[] =>
  (model.reviews ?? []).filter((item) => model.studiedLessons?.has(item.lessonId)).map((item) => item.attempt);

/** The history as the review calendar reads it: answers that reviewed something due are review answers. */
export function asReviewAnswers(attempts: readonly HistoryAttempt[], reviews: readonly HistoryAttempt[]): readonly HistoryAttempt[] {
  const elsewhere = new Set(reviews.filter((attempt) => attempt.mode !== 'review' && attempt.mode !== 'recall'));
  return elsewhere.size === 0 ? attempts : attempts.map((attempt) => (elsewhere.has(attempt) ? { ...attempt, mode: 'review' } : attempt));
}

/** How many due ideas came back since `start`. */
export const reviewedSince = (reviews: readonly HistoryAttempt[], start: number) =>
  reviews.reduce((count, attempt) => (attempt.attemptedAt >= start ? count + 1 : count), 0);

export const reviewedEnough = (reviewed: number, stillDue: number) => reviewed >= ENOUGH_REVIEWS || (reviewed > 0 && stillDue === 0);
