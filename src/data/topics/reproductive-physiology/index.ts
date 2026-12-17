// Physiology → Reproductive Physiology, assembled from its parts:
//   sources.ts      — slide/page references, concepts, discrepancies
//   lessons.ts      — the lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { withPolish } from '@/data/lesson-polish';
import { polishChunk } from '@/data/topics/reproductive-physiology/polish';
import { lessons } from '@/data/topics/reproductive-physiology/lessons';
import { questions } from '@/data/topics/reproductive-physiology/questions';
import { lessonQuestions } from '@/data/topics/reproductive-physiology/lesson-questions';
import { concepts, discrepancies, TOPIC_ID } from '@/data/topics/reproductive-physiology/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'physiology',
  courseId: 'physiology-lectures',
  title: 'Reproductive Physiology',
  description: 'The male and female systems, spermatogenesis and oogenesis, the menstrual cycle, sex hormones, puberty and climacteric, sexual response, pregnancy, parturition and lactation.',
  emoji: '🧬',
  source: 'Lectures: Male, Female, Sexual Response',
  sourceFileIds: contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 2, // 2: a simulation in every lesson
  concepts,
  lessons,
  questions: [...questions, ...lessonQuestions],
  discrepancies,
  diagrams: [],
});

// Lists, highlights, bold key words and spelled-out short forms (src/data/lesson-polish.ts).
export const reproductivePhysiology = withPolish(built, polishChunk);
