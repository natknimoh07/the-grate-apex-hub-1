// Biochemistry → Immunology, assembled from its parts:
//   sources.ts      — slide/page references, concepts, discrepancies
//   lessons.ts      — the lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/immunology/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { immunologyPictures } from '@/data/figures/biochem-pictures';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as moreSpecs } from '@/data/topics/immunology/content-more';
import { withPolish } from '@/data/lesson-polish';
import { polishChunk } from '@/data/topics/immunology/polish';
import { lessons } from '@/data/topics/immunology/lessons';
import { lessonQuestions } from '@/data/topics/immunology/lesson-questions';
import { questions } from '@/data/topics/immunology/questions';
import { concepts, discrepancies, TOPIC_ID } from '@/data/topics/immunology/sources';

// Lesson 11 is written from Guyton and Hall (content-more.ts): the decks do not cover hypersensitivity.
const more = compactLessons(TOPIC_ID, 11, moreSpecs, [{ sourceId: 'guyton-hall-14e' }]);

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Immunology',
  description: 'History, innate and adaptive immunity, immune cells, cytokines, antigens, antibodies and monoclonals, complement, and immunity to infection.',
  emoji: '🛡️',
  source: 'Lectures: Immunology (Prof. Sakyi, Dr Frimpong; current and earlier decks)',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: { ...concepts, ...more.concepts },
  lessons: [...lessons, ...more.lessons],
  questions: [...questions, ...sectionQuestions, ...lessonQuestions, ...more.questions],
  discrepancies,
  pictures: immunologyPictures,
  diagrams: [],
});

// Lists, highlights, bold key words and spelled-out short forms (src/data/lesson-polish.ts).
export const immunology = withPolish(built, polishChunk);
