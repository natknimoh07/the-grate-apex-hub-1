// Today's personal quests read from the learner's own answers (rules: learning/answer-quest-rules.ts):
// which course their old mistakes are in, how far each quest is, and the practice it opens.
import { getQuestion, getTopic } from '@/data/curriculum';
import { loadQuestMarks, markQuest, type QuestMarks } from '@/data/daily-quest';
import { hb2Course } from '@/data/hb2-study';
import { bestRun, FIX_OFFER, fixedSince, oldMistakes, pastSince, questGoals } from '@/data/learning/answer-quest-rules';
import type { QuestId } from '@/data/learning/quest-rules';
import { LEGACY_COURSES } from '@/data/legacy-study';
import { PAST_TOPICS, pastCourseForSubject } from '@/data/past-question-topics';
import { pastCourseOf } from '@/data/past-questions';
import { getQuestionHistory } from '@/data/question-history';

const startOfToday = () => new Date().setHours(0, 0, 0, 0);
const courseName = (id: string) => hb2Course(id)?.name ?? LEGACY_COURSES.find((course) => course.id === id)?.name ?? null;

/** The course a question belongs to, when it can still be asked. An HB2 lesson question and a past one on the same subject go together. */
function courseOf(questionId: string) {
  const topic = getTopic(getQuestion(questionId)?.topicId);
  const id = pastCourseOf(questionId) ?? (topic ? pastCourseForSubject(topic.subject) : null);
  const name = id ? courseName(id) : null;
  return id && name ? { course: id, name } : null;
}

/** What today's personal quests ask of this learner. `courses`: their own class's courses. */
export const todaysGoals = (day: string, courses: readonly string[]) => questGoals({
  answers: getQuestionHistory(),
  from: startOfToday(),
  day,
  courseOf,
  pastCourses: courses.filter((id) => PAST_TOPICS[id]?.length).map((id) => ({ course: id, name: courseName(id) ?? id })),
});

/** The old mistakes "Fix 5 old mistakes in …" opens: the newest ones not put right yet. */
export function mistakesToFix(course: string): string[] {
  const answers = getQuestionHistory();
  const fixed = fixedSince(answers, startOfToday());
  return oldMistakes(answers, startOfToday()).filter((id) => !fixed.has(id) && courseOf(id)?.course === course).slice(0, FIX_OFFER);
}

/** How far each personal quest is today. (After a restart a course's papers may not be loaded yet: its answers still count.) */
export function answerQuestProgress(marks: QuestMarks): Partial<Record<QuestId, { done: number; of: number }>> {
  const { goals } = marks;
  if (!goals) return {};
  const answers = getQuestionHistory();
  const from = startOfToday();
  const { row, fix, past } = goals;
  return {
    ...(row ? { row: { done: Math.min(row, bestRun(answers, from)), of: row } } : {}),
    ...(fix ? { fix: { done: Math.min(fix.n, [...fixedSince(answers, from)].filter((id) => courseOf(id)?.course === fix.course).length), of: fix.n } } : {}),
    ...(past ? { past: { done: Math.min(past.n, pastSince(answers, from, (id) => pastCourseOf(id) === past.course && getQuestion(id)?.past !== false)), of: past.n } } : {}),
  };
}

/** Ticks the personal quests that are done (called when answers are handed in, and by the quest card). */
export async function tickAnswerQuests() {
  const marks = await loadQuestMarks();
  for (const [id, { done, of }] of Object.entries(answerQuestProgress(marks))) {
    if (done >= of && !marks[id as QuestId]) void markQuest(id as QuestId).catch(() => undefined);
  }
}
