// Continue on a lesson: back to the part the learner was at on their last visit (data/lesson-place.ts).
import { router } from 'expo-router';

import { findLesson } from '@/data/curriculum';
import { getLessonSession, isHalfway, ensureLessonSessionsLoaded } from '@/data/learning/lesson-sessions';
import type { NextAction } from '@/data/learning/next-action';
import { lessonPlace, loadLessonPlaces } from '@/data/lesson-place';
import { continueWith } from '@/data/lesson-place-rules';
import { routes } from '@/lib/routes';

/** For the lessons that open on /learn/lesson (the others open straight on their reader, which finds the place itself). */
export async function continueLesson(lessonId: string) {
  // Both are on the device; a slow phone is never held for longer than this.
  await Promise.race([Promise.all([loadLessonPlaces(), ensureLessonSessionsLoaded()]), new Promise((resolve) => setTimeout(resolve, 600))]);
  const session = getLessonSession(lessonId);
  const part = continueWith({
    reader: lessonPlace('reader', lessonId),
    lesson: lessonPlace('lesson', lessonId),
    steps: session && isHalfway(session) ? { at: session.updatedAt } : undefined,
  });
  router.push(part === 'reader' ? routes.legacyLesson(lessonId) : part === 'open' ? routes.lesson(lessonId) : routes.lesson(lessonId, { layer: part }));
}

/** Opens a "next step" card's action. */
export function openNextAction(action: NextAction) {
  if (action.kind === 'resume-lesson' && action.lessonId && findLesson(action.lessonId)) void continueLesson(action.lessonId);
  else router.push(action.href);
}
