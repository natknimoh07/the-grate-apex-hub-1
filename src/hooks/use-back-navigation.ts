import { type Href, router } from 'expo-router';

import { findLesson } from '@/data/curriculum';
import { routes } from '@/lib/routes';

// Topic page for a topic id (kept under the old name for callers).
export function courseHref(topicId: string): Href {
  return routes.topic(topicId);
}

// Topic page for a lesson; falls back to Learn when the lesson is unknown.
export function courseHrefForLesson(lessonId: string | undefined): Href {
  const found = findLesson(lessonId);
  return found ? routes.topic(found.topic.id) : routes.learn();
}

// "← Back": the page the learner came from (lib/page-history.ts keeps the list, the same one the
// phone's Back follows). If the page was opened directly, go to a sensible parent.
function goBack(fallback: Href) {
  if (router.canGoBack()) router.back();
  else router.replace(fallback);
}

export function useBackNavigation() {
  return { goBack };
}
