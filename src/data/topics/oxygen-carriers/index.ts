// Biochemistry → Oxygen Carriers: Myoglobin and Haemoglobin, assembled from
// its parts:
//   sources.ts      — slide references, concepts, discrepancies, diagrams
//   lessons.ts      — the four lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/oxygen-carriers/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { withPolish } from '@/data/lesson-polish';
import { polishChunk } from '@/data/topics/oxygen-carriers/polish';
import { assertionReasonQuestions } from '@/data/topics/oxygen-carriers/assertion-reason';
import { lessons } from '@/data/topics/oxygen-carriers/lessons';
import { lessonQuestions } from '@/data/topics/oxygen-carriers/lesson-questions';
import { questions } from '@/data/topics/oxygen-carriers/questions';
import { thalassaemiaQuestions } from '@/data/topics/oxygen-carriers/thalassaemias';
import {
  concepts,
  diagrams,
  discrepancies,
  TOPIC_ID,
} from '@/data/topics/oxygen-carriers/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Oxygen Carriers: Myoglobin and Haemoglobin',
  description:
    'How myoglobin and haemoglobin hold haem, why the protein matters, co-operative binding, the Bohr effect, 2,3-BPG, fetal haemoglobin and the thalassaemias.',
  emoji: '💨',
  source: 'Lecture: Oxygen Carriers: Myoglobin and Haemoglobin — Edwin F. Laing',
  sourceFileIds:
    contentTopics.find((topic) => topic.id === TOPIC_ID)?.sourceFileIds ?? [],
  contentVersion: 2,
  concepts,
  lessons,
  questions: [...questions, ...assertionReasonQuestions, ...sectionQuestions, ...thalassaemiaQuestions, ...lessonQuestions],
  discrepancies,
  diagrams,
});

// Lists, highlights, bold key words and spelled-out short forms (src/data/lesson-polish.ts).
export const oxygenCarriers = withPolish(built, polishChunk);
