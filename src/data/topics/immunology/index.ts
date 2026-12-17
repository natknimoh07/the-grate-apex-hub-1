// Biochemistry → Immunology, assembled from its parts:
//   sources.ts      — slide/page references, concepts, discrepancies
//   lessons.ts      — the lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/immunology/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { withSpellOut } from '@/data/spell-out';
import { spellOutChunk } from '@/data/topics/immunology/spell-out';
import { lessons } from '@/data/topics/immunology/lessons';
import { lessonQuestions } from '@/data/topics/immunology/lesson-questions';
import { questions } from '@/data/topics/immunology/questions';
import { concepts, discrepancies, TOPIC_ID } from '@/data/topics/immunology/sources';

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
  concepts,
  lessons,
  questions: [...questions, ...sectionQuestions, ...lessonQuestions],
  discrepancies,
  diagrams: [],
});

// Every short form is spelled out the first time a reading section uses it; the marks are in the text.
export const immunology = withSpellOut(built, spellOutChunk);
