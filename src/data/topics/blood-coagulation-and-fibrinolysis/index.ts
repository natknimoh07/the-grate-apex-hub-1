// Biochemistry → Blood Coagulation and Fibrinolysis, assembled from its parts:
//   sources.ts      — slide references, concepts, discrepancies, diagrams
//   lessons.ts      — the four lessons (reading layer)
//   interactive.ts  — each lesson's interactive layer + reading extras
//   questions.ts    — the topic question bank (quiz layer)
import { sectionQuestions } from '@/data/topics/blood-coagulation-and-fibrinolysis/section-questions';
import { contentTopics } from '@/data/content-catalog';
import { buildTopic } from '@/data/topics/build';
import { withSpellOut } from '@/data/spell-out';
import { spellOutChunk } from '@/data/topics/blood-coagulation-and-fibrinolysis/spell-out';
import { assertionReasonQuestions } from '@/data/topics/blood-coagulation-and-fibrinolysis/assertion-reason';
import { lessons } from '@/data/topics/blood-coagulation-and-fibrinolysis/lessons';
import { lessonQuestions } from '@/data/topics/blood-coagulation-and-fibrinolysis/lesson-questions';
import { questions } from '@/data/topics/blood-coagulation-and-fibrinolysis/questions';
import {
  concepts,
  diagrams,
  discrepancies,
  TOPIC_ID,
} from '@/data/topics/blood-coagulation-and-fibrinolysis/sources';

const built = buildTopic({
  id: TOPIC_ID,
  subject: 'biochemistry',
  courseId: 'biochemistry-lectures',
  title: 'Blood Coagulation and Fibrinolysis',
  description:
    'The clotting cascade, platelets and fibrin, vitamin K and calcium, haemophilia, and how clotting is controlled and clots are dissolved.',
  emoji: '🩸',
  source: 'Lecture: Blood Coagulation and Fibrinolysis — Edwin F. Laing',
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
export const bloodCoagulation = withSpellOut(built, spellOutChunk);
