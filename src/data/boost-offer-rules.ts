// When a waiting boost is offered (owner, 2026-12-30: "when I open any XP gaining activity the option
// should come"). Pure: tests/boost-everywhere.test.mjs. Drawn by components/boost-offer.tsx.
import type { ActiveBoost, Powerup } from '@/data/learning/powerups';

type Params = Record<string, string | string[] | undefined>;
const one = (value: string | string[] | undefined) => (Array.isArray(value) ? value[0] : value);

/** Pages where XP is earned. A new activity that pays XP needs its page here. */
const XP_PAGES = /^\/(learn\/(lesson|topic-learn|hb-lesson|sign-lesson|quiz|review|hb-practice|apex|label)|social\/battle|games)$/;
const LESSON_PAGES = /^\/learn\/(lesson|topic-learn|hb-lesson|sign-lesson)$/;
/** The 3D atlas pays for its quiz; the rest of these two pages does not pay. */
const ATLAS_PAGES = /^\/learn\/(anatomy|hb-course)$/;

export const isLessonPage = (pathname: string) => LESSON_PAGES.test(pathname);

/** Can XP be earned here? A lesson pays once, so not on one that is already done. */
export function earnsXpHere(pathname: string, params: Params, isDone: (lessonId: string) => boolean): boolean {
  if (ATLAS_PAGES.test(pathname)) return one(params.tab) === 'atlas';
  if (!XP_PAGES.test(pathname)) return false;
  return !LESSON_PAGES.test(pathname) || !isDone(one(params.lesson) ?? '');
}

/** One opening of an activity: moving about inside it (another section, another tab) is not a new one. */
export const activityKey = (pathname: string, params: Params) =>
  [pathname, ...['lesson', 'topic', 'course', 'exam', 'set', 'paper', 'ptopic', 'room', 'attempt'].map((name) => one(params[name]) ?? '')].join('|');

/** After "Not now" the card stays away this long; ignored, only a little while. The chip at the top stays. */
export const NOT_NOW_MS = 30 * 60_000;
export const IGNORED_MS = 5 * 60_000;

/** The boost to offer: the strongest one waiting to be started, unless one is running or it was just turned down. */
export function boostToOffer(input: { here: boolean; running: boolean; waiting: readonly Powerup[]; quietUntil: number; now: number }): Powerup | null {
  if (!input.here || input.running || input.now < input.quietUntil) return null;
  return input.waiting.find((item) => item.kind === 'timed') ?? null;
}

/** The offer, in one short line: the page under it stays readable. */
export function offerWords(boost: Pick<Powerup, 'multiplier' | 'durationSeconds'>, more: number) {
  const minutes = Math.round((boost.durationSeconds ?? 0) / 60);
  return { title: `Use your ×${boost.multiplier} boost?`, text: `${minutes} minutes of ×${boost.multiplier} XP${more > 0 ? `, and ${more} more waiting` : ''}` };
}

/** Once it is started. Finishing late follows boostCovers (learning/boosts.ts): up to an hour from the start. */
export function startedWords(boost: Pick<ActiveBoost, 'multiplier' | 'durationSeconds'>) {
  const minutes = Math.round(boost.durationSeconds / 60);
  return { title: `×${boost.multiplier} XP is on`, text: minutes < 60 ? `For ${minutes} minutes. What you start now still counts if it takes up to an hour.` : 'For an hour, on everything you do.' };
}
