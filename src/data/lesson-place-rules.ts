// Where a learner was in a lesson at their last visit, so Continue returns there (owner, 2026-12-26).
// Pure: tests/lesson-place.test.mjs. The store is data/lesson-place.ts (this device only, no database).

/** The two lesson pages: `reader` is /learn/hb-lesson (section by section), `lesson` is /learn/lesson. */
export type LessonPage = 'reader' | 'lesson';

export type LessonPlace = {
  tab: string;
  section: number;
  /** Sections read when it was saved: more than this now means the learner went on from another device. */
  read: number;
  /** How far down the page, and how tall the page was then (it differs with the window's width). */
  y: number;
  height: number;
  at: number;
};
export type Places = Readonly<Record<string, LessonPlace>>;

export const PLACES_KEPT = 100;
/** Nearer the top than this is simply the top. */
const TOP = 120;

export const placeKey = (page: LessonPage, lessonId: string) => `${page}:${lessonId}`;

/** The places with this one added; only the newest are kept. */
export function withPlace(places: Places, key: string, place: LessonPlace): Places {
  const next = { ...places, [key]: place };
  const keys = Object.keys(next);
  if (keys.length <= PLACES_KEPT) return next;
  return Object.fromEntries(Object.entries(next).sort((a, b) => b[1].at - a[1].at).slice(0, PLACES_KEPT));
}

/** A finished lesson starts from its beginning next time. */
export function withoutLesson(places: Places, lessonId: string): Places {
  const { [placeKey('reader', lessonId)]: _reader, [placeKey('lesson', lessonId)]: _lesson, ...rest } = places;
  return rest;
}

/** Where to scroll to on a page that is now `height` tall. */
export function scrollTarget(place: Pick<LessonPlace, 'y' | 'height'>, height: number): number {
  if (place.y < TOP || place.height <= 0 || height <= 0) return 0;
  return Math.round((place.y / place.height) * height);
}

/** The section the reader opens on: the last visit's, unless the learner has read further elsewhere since. */
export function openingSection(place: LessonPlace | undefined, read: number, total: number): number {
  const last = Math.max(0, total - 1);
  return Math.min(place && read <= place.read ? place.section : read, last);
}

/** What Continue opens: whichever part of the lesson was used last. */
export function continueWith(input: { reader?: LessonPlace; lesson?: LessonPlace; steps?: { at: number } }): 'reader' | 'summary' | 'learn' | 'open' {
  const options = [
    ...(input.reader ? [{ at: input.reader.at, open: 'reader' as const }] : []),
    ...(input.lesson ? [{ at: input.lesson.at, open: input.lesson.tab === 'summary' ? ('summary' as const) : input.lesson.tab === 'learn' ? ('learn' as const) : ('open' as const) }] : []),
    ...(input.steps ? [{ at: input.steps.at, open: 'learn' as const }] : []),
  ].sort((a, b) => b.at - a.at);
  return options[0]?.open ?? 'open';
}
