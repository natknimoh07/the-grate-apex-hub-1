// Practice sheets for Ghanaian Sign Language (owner, 2026-12-24: videos, then practice sheets).
// Pure. Every item comes from the lesson itself: the letters, the numbers 1 to 30, or the signs its
// video lists. The app cannot see a sign, so the learner signs it and says honestly if it was right.
import { SIGN_LESSONS, type SignLesson } from '@/data/sign-language';

export type SignSheet = { prompt: string; items: readonly string[] };

/** Signs in one round of mixed practice. */
export const MIXED_SIZE = 10;
const SPELLING_SIZE = 10;

const wordsOf = (lesson: SignLesson) => [...new Set(lesson.videos.flatMap((video) => video.words ?? []))];
// One plain word, long enough to be worth spelling and short enough to follow.
const spellable = (words: readonly string[]) => words.filter((word) => /^[a-z]{3,8}$/.test(word)).slice(0, SPELLING_SIZE);

const LETTERS = [...'ABCDEFGHIJKLMNOPQRSTUVWXYZ'];
const NUMBERS = Array.from({ length: 30 }, (_, index) => String(index + 1));

/** The lesson's signs to practise; null when we do not know which signs it teaches. */
export function lessonSheet(lesson: SignLesson): SignSheet | null {
  if (lesson.id === 'gsl-31') return { prompt: 'Sign this letter', items: LETTERS };
  if (lesson.id === 'gsl-32') return { prompt: 'Sign this number', items: NUMBERS };
  const items = wordsOf(lesson);
  return items.length ? { prompt: 'Sign this', items } : null;
}

/** Words to spell on the fingers: the lesson's own, or everyday ones from Lesson 3 for the finger spelling exercise. */
export function spellingSheet(lesson: SignLesson): SignSheet | null {
  const from = lesson.id === 'gsl-33' ? SIGN_LESSONS.find((item) => item.id === 'gsl-03') : lesson;
  const items = from ? spellable(wordsOf(from)) : [];
  return items.length >= 3 ? { prompt: 'Spell this on your fingers', items } : null;
}

/** Signs from several lessons together. */
export function mixedSheet(lessons: readonly SignLesson[]): SignSheet | null {
  const items = [...new Set(lessons.filter((lesson) => lesson.part === 'Lessons').flatMap(wordsOf))];
  return items.length ? { prompt: 'Sign this', items } : null;
}

/** The items in a random order, at most `size` of them. */
export function drawSheet(items: readonly string[], size = items.length, random: () => number = Math.random): string[] {
  const order = [...items];
  for (let index = order.length - 1; index > 0; index -= 1) {
    const other = Math.floor(random() * (index + 1));
    [order[index], order[other]] = [order[other], order[index]];
  }
  return order.slice(0, size);
}
