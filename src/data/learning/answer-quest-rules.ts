// The quests made for each learner (owner, 2026-12-30: "more specific quests"): right answers in a row,
// old mistakes put right, past questions answered. What they ask for and how far the learner is both
// come from the answers already kept on the device. Pure: tests/answer-quests.test.mjs.
import { dayNumber, type CourseGoal, type QuestGoals } from '@/data/learning/quest-rules';
import { baseQuestionId } from '@/data/learning/question-ids';

export type AnswerRecord = { questionId: string; correct: boolean; attemptedAt: number; mode: string };

export const FIX_COUNT = 5;
/** Mistakes offered at once, so five can be put right even when a few are missed again. */
export const FIX_OFFER = 10;
export const PAST_COUNT = 10;

// Rating yourself, or the second try at a step just explained, is not a question answered.
const counts = (answer: AnswerRecord) => answer.mode !== 'recall' && answer.mode !== 'interactive-retry';

/** The longest run of right answers since `from`. */
export function bestRun(answers: readonly AnswerRecord[], from: number): number {
  let run = 0;
  let best = 0;
  const today = answers.filter((answer) => answer.attemptedAt >= from && counts(answer)).sort((a, b) => a.attemptedAt - b.attemptedAt);
  for (const answer of today) {
    run = answer.correct ? run + 1 : 0;
    if (run > best) best = run;
  }
  return best;
}

/** 5, 8 or 10 in a row, by how the learner's latest 100 answers before `from` went. */
export function rowGoal(answers: readonly AnswerRecord[], from: number): number {
  const recent = answers.filter((answer) => answer.attemptedAt < from && counts(answer)).sort((a, b) => b.attemptedAt - a.attemptedAt).slice(0, 100);
  if (recent.length < 20) return 5;
  const right = recent.filter((answer) => answer.correct).length / recent.length;
  return right >= 0.8 ? 10 : right >= 0.6 ? 8 : 5;
}

/** Questions whose last answer before `from` was wrong, the newest mistakes first. */
export function oldMistakes(answers: readonly AnswerRecord[], from: number): string[] {
  const last = new Map<string, AnswerRecord>();
  for (const answer of answers) {
    if (answer.attemptedAt >= from || !counts(answer)) continue;
    const id = baseQuestionId(answer.questionId);
    const seen = last.get(id);
    if (!seen || answer.attemptedAt >= seen.attemptedAt) last.set(id, answer);
  }
  return [...last].filter(([, answer]) => !answer.correct).sort(([, a], [, b]) => b.attemptedAt - a.attemptedAt).map(([id]) => id);
}

/** Of those mistakes, the ones answered right since `from`. */
export function fixedSince(answers: readonly AnswerRecord[], from: number): Set<string> {
  const wrong = new Set(oldMistakes(answers, from));
  return new Set(answers.filter((answer) => answer.attemptedAt >= from && answer.correct && counts(answer)).map((answer) => baseQuestionId(answer.questionId)).filter((id) => wrong.has(id)));
}

/** Different past questions of a course answered since `from`. */
export function pastSince(answers: readonly AnswerRecord[], from: number, isPastOf: (questionId: string) => boolean): number {
  return new Set(answers.filter((answer) => answer.attemptedAt >= from && counts(answer) && isPastOf(answer.questionId)).map((answer) => baseQuestionId(answer.questionId))).size;
}

/**
 * What today's personal quests ask for. `courseOf` names the course of a question (null when it cannot
 * be asked any more); `pastCourses` are the learner's own courses with past papers, which take turns.
 */
export function questGoals({ answers, from, day, courseOf, pastCourses }: {
  answers: readonly AnswerRecord[];
  from: number;
  day: string;
  courseOf: (questionId: string) => { course: string; name: string } | null;
  pastCourses: readonly { course: string; name: string }[];
}): QuestGoals {
  const byCourse = new Map<string, CourseGoal>();
  for (const id of oldMistakes(answers, from)) {
    const course = courseOf(id);
    if (!course) continue;
    byCourse.set(course.course, { ...course, n: (byCourse.get(course.course)?.n ?? 0) + 1 });
  }
  const most = [...byCourse.values()].sort((a, b) => b.n - a.n || a.course.localeCompare(b.course))[0];
  const past = pastCourses.length ? pastCourses[dayNumber(day) % pastCourses.length] : null;
  return {
    row: rowGoal(answers, from),
    ...(most && most.n >= FIX_COUNT ? { fix: { course: most.course, name: most.name, n: FIX_COUNT } } : {}),
    ...(past ? { past: { course: past.course, name: past.name, n: PAST_COUNT } } : {}),
  };
}
