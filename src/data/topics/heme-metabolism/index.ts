// Biochemistry → Haem and Haem Metabolism, assembled from its parts:
//   sources.ts      — slide references, concepts, discrepancies, diagrams
//   lessons.ts      — the seven lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/heme-metabolism/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { withSpellOut } from '@/data/spell-out';
import { spellOutChunk } from '@/data/topics/heme-metabolism/spell-out';
import { assertionReasonQuestions } from '@/data/topics/heme-metabolism/assertion-reason';
import { lessons } from '@/data/topics/heme-metabolism/lessons';
import { lessonQuestions } from '@/data/topics/heme-metabolism/lesson-questions';
import { questions } from '@/data/topics/heme-metabolism/questions';
import {
  concepts,
  diagrams,
  discrepancies,
  TOPIC_ID,
} from '@/data/topics/heme-metabolism/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Haem and Haem Metabolism',
  description:
    'Porphyrins and haem, the eight steps of haem synthesis and their control, porphyrias and lead poisoning, and haem breakdown to bilirubin and jaundice.',
  emoji: '🔴',
  source: 'Lectures: The Porphyrins, Haem and Haem Synthesis; Haem Catabolism — Edwin F. Laing',
  sourceFileIds:
    contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 1,
  concepts,
  lessons,
  questions: [...questions, ...assertionReasonQuestions, ...sectionQuestions, ...lessonQuestions],
  discrepancies,
  diagrams,
});

// Every short form is spelled out the first time a reading section uses it; the marks are in the text.
export const hemeMetabolism = withSpellOut(built, spellOutChunk);
