// How many practice questions a lesson has of each kind (owner, 2026-12-22): the ones GrateApex wrote
// for the lesson and the past exam questions on it, so the learner can choose what to practise.
import { getLessonQuizBank } from '@/data/curriculum';
import { type DeckQuestion, deckQuestionsFrom, deckQuestionsFromBank } from '@/data/lesson-cards';
import { loadLegacyBank } from '@/data/legacy-study';
import { loadPastQuestions } from '@/data/past-questions';

export type LessonPracticeCounts = { app: number; past: number };

type CountableLesson = { id: string; course: string; subject?: string; qids?: string[] };

/** HB2 lessons: their own questions and the past questions linked to them. HB1 lessons: the bank questions they list, past ones carry a topic (`tp`). */
export async function lessonPracticeCounts(lesson: CountableLesson): Promise<LessonPracticeCounts> {
  if (lesson.subject) {
    await loadPastQuestions(lesson.course).catch(() => undefined);
    const bank = getLessonQuizBank(lesson.id);
    const past = bank.filter((question) => question.past === true).length;
    return { app: bank.length - past, past };
  }
  const bank = await loadLegacyBank(lesson.course);
  const listed = new Set(lesson.qids ?? []);
  let app = 0;
  let past = 0;
  const seen = new Set<string>();
  for (const set of bank.sets) {
    for (const question of set.questions) {
      if (!listed.has(question.id) || seen.has(question.id)) continue;
      seen.add(question.id);
      if (question.tp !== undefined) past += 1;
      else app += 1;
    }
  }
  return { app, past };
}

/** The lesson's own questions, shaped for flashcards (data/lesson-cards.ts). */
export async function lessonDeckQuestions(lesson: CountableLesson): Promise<DeckQuestion[]> {
  if (lesson.subject) {
    await loadPastQuestions(lesson.course).catch(() => undefined);
    return deckQuestionsFrom(getLessonQuizBank(lesson.id));
  }
  const bank = await loadLegacyBank(lesson.course);
  const listed = new Set(lesson.qids ?? []);
  const seen = new Set<string>();
  return deckQuestionsFromBank(bank.sets.flatMap((set) => set.questions).filter((question) => listed.has(question.id) && !seen.has(question.id) && Boolean(seen.add(question.id))));
}
