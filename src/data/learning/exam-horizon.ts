// Reviews planned around the learner's exam date (2026-12-23). A schedule that
// ignores the date can put the next review after the paper. So while an exam is
// ahead, a review is never later than halfway between the last one and the exam:
// there is always at least one more look before the paper, more as it gets close.
// The stored history is untouched; only the due date shown and used is pulled in.
// Pure apart from the one remembered date (set by data/exam-plan.ts).
import { isDue, type MemoryRecord } from '@/data/learning/scheduler';
import { DAY_MS } from '@/data/learning/time';

export function beforeExam<R extends MemoryRecord>(record: R, examAt: number | null, now: number): R {
  if (examAt === null || examAt <= now || record.dueAt === null || record.lastReviewedAt === null) return record;
  const latest = record.lastReviewedAt + Math.max(DAY_MS, (examAt - record.lastReviewedAt) / 2);
  return record.dueAt <= latest ? record : { ...record, dueAt: latest };
}

export const dueBeforeExam = (record: MemoryRecord, examAt: number | null, now: number) => isDue(beforeExam(record, examAt, now), now);

/** Ideas the past papers ask often come first among those due: up to 3 extra priority. */
export const examWeight = (pastQuestions: number) => Math.min(3, pastQuestions / 3);

let examAt: number | null = null;
const listeners = new Set<() => void>();

export const examHorizon = () => examAt;

export function setExamHorizon(at: number | null) {
  if (at === examAt) return;
  examAt = at;
  listeners.forEach((listener) => listener());
}

export function subscribeExamHorizon(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
