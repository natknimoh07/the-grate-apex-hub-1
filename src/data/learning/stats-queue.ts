// What a learner's device adds to the anonymous totals (api/_question-stats.mjs):
// only the first time they ever answer a question, and each 7-day retention
// check. Waits until there is enough to be worth one request. Pure.
import { baseQuestionId } from '@/data/learning/question-ids';
import { retentionCheck, type RetentionAnswer } from '@/data/learning/retention';
import { DAY_MS } from '@/data/learning/time';

export const SEND_AFTER = 15;
export const SEND_AFTER_MS = DAY_MS;
export const MAX_QUEUED = 60;

export type CourseCounts = { q: Record<string, [number, number]>; kept: number; checked: number };
export type StatsQueue = { courses: Record<string, CourseCounts>; since: number };

export const emptyQueue = (): StatsQueue => ({ courses: {}, since: 0 });

export const queuedCount = (queue: StatsQueue) =>
  Object.values(queue.courses).reduce((sum, course) => sum + Object.keys(course.q).length + course.checked, 0);

/** Adds these new answers. `history` is what was answered before them; `courseOf` names a question's course (or null to skip it). */
export function queueAnswers(
  queue: StatsQueue,
  answers: readonly RetentionAnswer[],
  history: readonly RetentionAnswer[],
  courseOf: (questionId: string) => string | null,
  now: number
): StatsQueue {
  const wanted = new Set(answers.map((answer) => baseQuestionId(answer.questionId)));
  const last = new Map<string, RetentionAnswer>();
  for (const item of history) {
    const id = baseQuestionId(item.questionId);
    if (!wanted.has(id)) continue;
    const current = last.get(id);
    if (!current || item.attemptedAt >= current.attemptedAt) last.set(id, item);
  }
  const next: StatsQueue = { courses: { ...queue.courses }, since: queue.since || now };
  for (const answer of answers) {
    const id = baseQuestionId(answer.questionId);
    const course = courseOf(id);
    const previous = last.get(id);
    last.set(id, answer);
    // Full: drop new ones until the queue has been sent.
    if (!course || queuedCount(next) >= MAX_QUEUED) continue;
    const counts = next.courses[course] ?? { q: {}, kept: 0, checked: 0 };
    const check = retentionCheck(previous, answer);
    if (!previous) next.courses[course] = { ...counts, q: { ...counts.q, [id]: [answer.correct ? 1 : 0, 1] } };
    else if (check) next.courses[course] = { ...counts, checked: counts.checked + check.checked, kept: counts.kept + check.kept };
  }
  return next;
}

export const shouldSend = (queue: StatsQueue, now: number) =>
  queuedCount(queue) >= SEND_AFTER || (queuedCount(queue) > 0 && now - queue.since >= SEND_AFTER_MS);
