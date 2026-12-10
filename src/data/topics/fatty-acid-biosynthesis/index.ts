// Biochemistry → Fatty Acid Biosynthesis, assembled from its parts:
//   sources.ts   — slide references, concepts, discrepancies, diagrams
//   lessons.ts       — the eight lessons (reading layer)
//   interactive.ts   — each lesson's interactive layer + reading extras
//   questions.ts, more-questions.ts — the topic question bank (quiz layer)
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { withPolish } from '@/data/lesson-polish';
import { polishChunk } from '@/data/topics/fatty-acid-biosynthesis/polish';
import { assertionReasonQuestions } from '@/data/topics/fatty-acid-biosynthesis/assertion-reason';
import { lessons } from '@/data/topics/fatty-acid-biosynthesis/lessons';
import { moreQuestions } from '@/data/topics/fatty-acid-biosynthesis/more-questions';
import { questions } from '@/data/topics/fatty-acid-biosynthesis/questions';
import { sectionQuestions } from '@/data/topics/fatty-acid-biosynthesis/section-questions';
import { lessonQuestions } from '@/data/topics/fatty-acid-biosynthesis/lesson-questions';
import {
  concepts,
  diagrams,
  discrepancies,
  TOPIC_ID,
} from '@/data/topics/fatty-acid-biosynthesis/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Fatty Acid Biosynthesis',
  description:
    'How the cell builds fatty acids from acetyl-CoA — from malonyl-CoA to palmitate, elongation, and the Pyruvate–Malate cycle.',
  emoji: '🔗',
  source: 'Lecture: Fatty Acid Metabolism — R A Ngala (both slide decks and the PDF)',
  sourceFileIds:
    contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 2,
  concepts,
  lessons,
  questions: [...questions, ...moreQuestions, ...assertionReasonQuestions, ...sectionQuestions, ...lessonQuestions],
  discrepancies,
  diagrams,
});

// Lists, highlights, bold key words and spelled-out short forms (src/data/lesson-polish.ts).
export const fattyAcidBiosynthesis = withPolish(built, polishChunk);
