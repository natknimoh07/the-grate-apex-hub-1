// Biochemistry → Nucleic Acids, assembled from its parts:
//   sources.ts      — slide/page references, concepts, discrepancies
//   lessons.ts      — the lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/nucleic-acids/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { nucleicAcidPictures } from '@/data/figures/biochem-pictures';
import { buildTopic } from '@/data/topics/build';
import { withPolish } from '@/data/lesson-polish';
import { polishChunk } from '@/data/topics/nucleic-acids/polish';
import { lessons } from '@/data/topics/nucleic-acids/lessons';
import { lessonQuestions } from '@/data/topics/nucleic-acids/lesson-questions';
import { questions } from '@/data/topics/nucleic-acids/questions';
import { concepts, discrepancies, TOPIC_ID } from '@/data/topics/nucleic-acids/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Nucleic Acids',
  description: 'Nucleotide synthesis and breakdown, DNA and RNA structure, replication, repair, transcription, translation, gene regulation, cancer genetics and recombinant DNA technology.',
  emoji: '🧬',
  source: 'Lectures: Nucleic Acids (five decks, Dr Annani-Akollor)',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts,
  lessons,
  questions: [...questions, ...sectionQuestions, ...lessonQuestions],
  discrepancies,
  pictures: nucleicAcidPictures,
  diagrams: [],
});

// Lists, highlights, bold key words and spelled-out short forms (src/data/lesson-polish.ts).
export const nucleicAcids = withPolish(built, polishChunk);
