// A lesson's Learn parts (data/learning/guided-parts.ts) from the curriculum, built once per lesson.
import { findLesson, getLessonQuestions } from '@/data/curriculum';
import { GUIDED_VERSION, type GuidedLesson, guidedLesson } from '@/data/learning/guided-parts';

const built = new Map<string, GuidedLesson>();

export function guidedFor(lessonId: string): GuidedLesson | null {
  const found = findLesson(lessonId);
  if (!found) return null;
  let guided = built.get(lessonId);
  if (!guided) {
    // The lesson's own quiz bank; past questions have their own round (and load later).
    guided = guidedLesson(found.topic.id, found.lesson, getLessonQuestions(lessonId).filter((question) => question.usage !== 'learn'));
    built.set(lessonId, guided);
  }
  return guided;
}

/** A saved place only fits the same content built the same way. */
export const guidedVersion = (contentVersion: number) => contentVersion * 1000 + GUIDED_VERSION;
