// The words "Start simple" explains before a lesson's first step.
import { keyWordsFor } from '@/data/key-words';
import type { Lesson, LessonTerm } from '@/data/lesson-types';

/** The lesson's key words with their plain meanings, in the order they come up (at most six). */
export function starterTerms(lesson: Lesson): LessonTerm[] {
  const seen = new Set<string>();
  const out: LessonTerm[] = [];
  const add = (terms: readonly LessonTerm[] | undefined) => {
    for (const term of terms ?? []) {
      const key = term.term.trim().toLowerCase();
      if (!key || seen.has(key) || out.length >= 6) continue;
      seen.add(key);
      out.push(term);
    }
  };
  for (const step of lesson.interactive ?? []) if (step.type === 'learn') add(step.terms);
  for (const chunk of lesson.chunks) add(chunk.terms);
  if (!out.length) add(keyWordsFor(lesson.id)); // lessons that name none themselves (data/key-words/)
  return out;
}
