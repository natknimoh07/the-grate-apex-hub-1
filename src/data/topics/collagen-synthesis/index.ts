// Biochemistry → Collagen and Elastin, assembled from its parts:
//   sources.ts         — slide references, concepts, discrepancies, diagrams
//   lessons.ts         — the six lessons (reading layer)
//   interactive.ts     — each lesson's interactive layer + reading extras
//   questions.ts       — the topic question bank (quiz layer); lessons 4–6
//                        are in more-questions.ts
import { sectionQuestions } from '@/data/topics/collagen-synthesis/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { withSpellOut } from '@/data/spell-out';
import { spellOutChunk } from '@/data/topics/collagen-synthesis/spell-out';
import { assertionReasonQuestions } from '@/data/topics/collagen-synthesis/assertion-reason';
import { lessons } from '@/data/topics/collagen-synthesis/lessons';
import { lessonQuestions } from '@/data/topics/collagen-synthesis/lesson-questions';
import { questions } from '@/data/topics/collagen-synthesis/questions';
import {
  concepts,
  diagrams,
  discrepancies,
  TOPIC_ID,
} from '@/data/topics/collagen-synthesis/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Collagen and Elastin',
  description:
    'Structural proteins and wound healing, collagen types and the triple helix, hydroxylation and cross-linking, collagen diseases (scurvy, Ehlers-Danlos, lathyrism, osteogenesis imperfecta) and elastin.',
  emoji: '🧵',
  source: 'Lecture: Structural Proteins — Collagen, Elastin — Edwin F. Laing',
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
export const collagenAndElastin = withSpellOut(built, spellOutChunk);
