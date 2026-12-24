// Biochemistry → Amino Acid Metabolism, assembled from its parts:
//   sources.ts      — slide/page references, concepts, discrepancies
//   lessons.ts      — the lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/amino-acid-metabolism/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { aminoAcidPictures } from '@/data/figures/biochem-pictures';
import { buildTopic } from '@/data/topics/build';
import { withPolish } from '@/data/lesson-polish';
import { polishChunk } from '@/data/topics/amino-acid-metabolism/polish';
import { lessons } from '@/data/topics/amino-acid-metabolism/lessons';
import { lessonQuestions } from '@/data/topics/amino-acid-metabolism/lesson-questions';
import { questions } from '@/data/topics/amino-acid-metabolism/questions';
import { concepts, discrepancies, TOPIC_ID } from '@/data/topics/amino-acid-metabolism/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Amino Acid Metabolism',
  description: 'Amino acid structure and classes, general reactions, ammonia and the urea cycle, carbon-skeleton and sulfur amino acid catabolism, and one-carbon metabolism.',
  emoji: '🧪',
  source: 'Lectures: Amino Acid Metabolism (four decks, Dr Annani-Akollor)',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts,
  lessons,
  questions: [...questions, ...sectionQuestions, ...lessonQuestions],
  discrepancies,
  pictures: aminoAcidPictures,
  diagrams: [],
});

// Lists, highlights, bold key words and spelled-out short forms (src/data/lesson-polish.ts).
export const aminoAcidMetabolism = withPolish(built, polishChunk);
