// The weekly challenge that earns a streak freeze (owner, 2026-12-30: it "should adapt"). It asks for a
// little more than the learner's usual week, never for more lessons than they have left, and for
// questions once the lessons are finished. Worked out from what happened before this Monday, so the
// target never moves during the week and is the same on every device. Pure: tests/weekly-challenge.test.mjs.
import { addDays, FREEZE_LESSONS, weekKeyOf } from '@/data/learning/streak-rules';

export const LEAST_LESSONS = 3;
export const MOST_LESSONS = 8;
export const LEAST_ANSWERS = 50;
export const MOST_ANSWERS = 300;
/** Before this Monday the goal was five lessons for everybody: that week is never made harder. */
export const ADAPTS_FROM = '2027-01-04';
const WEEKS_BACK = 4;

const clamp = (value: number, low: number, high: number) => Math.max(low, Math.min(high, value));

/** What a usual week holds: the average of the last four full weeks, counted from the learner's first one. */
export function usualWeek(times: readonly number[], week: string): number {
  if (!times.length) return 0;
  const first = weekKeyOf(times.reduce((least, at) => Math.min(least, at), Infinity));
  const weeks = Array.from({ length: WEEKS_BACK }, (_, i) => addDays(week, -7 * (i + 1))).filter((key) => key >= first);
  if (!weeks.length) return 0;
  const from = weeks[weeks.length - 1];
  return times.filter((at) => { const key = weekKeyOf(at); return key >= from && key < week; }).length / weeks.length;
}

/** Lessons to finish this week, from the learner's own history. */
export function weeklyLessonGoal(lessonTimes: readonly number[], week: string): number {
  const goal = clamp(Math.round(usualWeek(lessonTimes, week)) + 1, LEAST_LESSONS, MOST_LESSONS);
  return week < ADAPTS_FROM ? Math.min(goal, FREEZE_LESSONS) : goal;
}

export type WeeklyChallenge = { week: string; kind: 'lessons' | 'answers'; target: number; done: number; complete: boolean };

/** `lessonsLeft`: unfinished lessons in the learner's class right now, or null when that is not known. */
export function weeklyChallenge({ now, lessonTimes, answerTimes, lessonsLeft }: { now: number; lessonTimes: readonly number[]; answerTimes: readonly number[]; lessonsLeft: number | null }): WeeklyChallenge {
  const week = weekKeyOf(now);
  const inWeek = (times: readonly number[]) => times.filter((at) => weekKeyOf(at) === week).length;
  const lessonsDone = inWeek(lessonTimes);
  const goal = weeklyLessonGoal(lessonTimes, week);
  const leftOnMonday = lessonsLeft === null ? Infinity : lessonsLeft + lessonsDone;
  if (leftOnMonday >= LEAST_LESSONS) {
    const target = Math.min(goal, leftOnMonday);
    return { week, kind: 'lessons', target, done: Math.min(target, lessonsDone), complete: lessonsDone >= target };
  }
  const target = clamp(Math.ceil(Math.round(usualWeek(answerTimes, week) * 1.1) / 10) * 10, LEAST_ANSWERS, MOST_ANSWERS);
  const done = inWeek(answerTimes);
  return { week, kind: 'answers', target, done: Math.min(target, done), complete: done >= target };
}

/** "Finish 6 lessons by Sunday" */
export const weeklyTitle = (challenge: WeeklyChallenge) => (challenge.kind === 'lessons' ? `Finish ${challenge.target} lessons by Sunday` : `Answer ${challenge.target} questions by Sunday`);
/** "2 more lessons" */
export function weeklyLeft(challenge: WeeklyChallenge): string {
  const left = Math.max(1, challenge.target - challenge.done);
  const thing = challenge.kind === 'lessons' ? 'lesson' : 'question';
  return `${left} more ${thing}${left === 1 ? '' : 's'}`;
}
