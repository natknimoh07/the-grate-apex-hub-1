import type { ReactNode } from 'react';

/** Highlighting works in the web app (lesson-highlighter.web.tsx); elsewhere the lesson is shown as it is. */
export function LessonHighlighter({ children }: { lessonId: string; children: ReactNode }) {
  return <>{children}</>;
}
