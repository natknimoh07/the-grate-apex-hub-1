// Biochemistry → Inborn Errors of Metabolism, assembled from its parts:
//   sources.ts      — page references, concepts, discrepancies, diagrams
//   lessons.ts      — the six lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/inborn-errors-of-metabolism/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { compactLessons } from '@/data/topics/compact';
import { lessons as moreSpecs } from '@/data/topics/inborn-errors-of-metabolism/content-more';
import { withPolish } from '@/data/lesson-polish';
import { polishChunk } from '@/data/topics/inborn-errors-of-metabolism/polish';
import { assertionReasonQuestions } from '@/data/topics/inborn-errors-of-metabolism/assertion-reason';
import { lessons } from '@/data/topics/inborn-errors-of-metabolism/lessons';
import { lessonQuestions } from '@/data/topics/inborn-errors-of-metabolism/lesson-questions';
import { questions } from '@/data/topics/inborn-errors-of-metabolism/questions';
import {
  concepts,
  diagrams,
  discrepancies,
  TOPIC_ID,
} from '@/data/topics/inborn-errors-of-metabolism/sources';

// Lesson 7 is written from Guyton and Hall (content-more.ts): the lecture does not cover it.
const more = compactLessons(TOPIC_ID, 7, moreSpecs, [{ sourceId: 'guyton-hall-14e' }]);

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Inborn Errors of Metabolism',
  description:
    'Garrod’s idea of a metabolic block, detection and newborn screening, investigation and management, and inborn errors of enzymes, transporters, structural proteins and receptors.',
  emoji: '🧫',
  source: 'Lecture: Inborn Errors of Metabolism — Samuel Nkansah Darko',
  sourceFileIds:
    contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts: { ...concepts, ...more.concepts },
  lessons: [...lessons, ...more.lessons],
  questions: [...questions, ...assertionReasonQuestions, ...sectionQuestions, ...lessonQuestions, ...more.questions],
  discrepancies,
  diagrams,
});

// Lists, highlights, bold key words and spelled-out short forms (src/data/lesson-polish.ts).
export const inbornErrors = withPolish(built, polishChunk);
