// The rules of the full-screen questions (components/social/question-reel.tsx). Pure: no app imports,
// so tests/question-reel.test.mjs can check them.
import { pointsOnlyAtSlide } from './question-why/pointer';

/** Posts loaded each time the bottom of the feed is reached. */
export const FEED_PAGE = 20;
/** Full-screen questions look through this many older posts at most per opening (the free plan's daily reads). */
export const OLDER_POSTS_MAX = 80;
/** After a right answer the next question comes by itself, unless the screen is touched. */
export const NEXT_AFTER_SECONDS = 5;
/** Fewer answers than this and a percentage says nothing. */
export const MIN_ANSWERS = 5;
/** Review questions in one opening. */
export const REVIEWS_MAX = 20;

type StampPost = { id: string; author_id: string; stump?: { qid: string } | null };

/**
 * The stamps to show, in order: the one tapped, those below it on the feed, then those above it.
 * My own are left out: I know their answers.
 */
export function stampQueue<T extends StampPost>(posts: readonly T[], tappedId: string, ownId: string | null): T[] {
  const at = posts.findIndex((post) => post.id === tappedId);
  const from = at < 0 ? 0 : at;
  return [...posts.slice(from), ...posts.slice(0, from)].filter((post) => post.stump && (post.id === tappedId || post.author_id !== ownId));
}

/**
 * The feed after its newest page is loaded again: older posts already scrolled to are kept, unless so
 * many new ones arrived that some would be missing in between.
 */
export function withNewestPage<T extends { id: string }>(shown: readonly T[], newest: readonly T[]): { posts: T[]; kept: boolean } {
  const fresh = new Set(newest.map((post) => post.id));
  let last = -1;
  shown.forEach((post, index) => { if (fresh.has(post.id)) last = index; });
  const older = last < 0 ? [] : shown.slice(last + 1);
  return older.length ? { posts: [...newest, ...older], kept: true } : { posts: [...newest], kept: false };
}

/** Adds an older page, never the same post twice. */
export function withOlderPage<T extends { id: string }>(shown: readonly T[], older: readonly T[]): T[] {
  const have = new Set(shown.map((post) => post.id));
  return [...shown, ...older.filter((post) => !have.has(post.id))];
}

/** Where each page starts, from the pages' heights (an answer makes a page taller and moves those below it). */
export function pageTops(heights: readonly number[]): number[] {
  let top = 0;
  return heights.map((height) => { const at = top; top += height; return at; });
}

/** How far to scroll so an explanation shows after answering, without pushing the options off the top. */
export const scrollToExplanation = ({ pageTop, optionsTop, boxBottom, height }: { pageTop: number; optionsTop: number; boxBottom: number; height: number }) =>
  pageTop + Math.max(0, Math.min(boxBottom - height + 12, optionsTop - 12));

/** The page in view: the last one that starts above the middle of the screen. */
export function pageInView(tops: readonly number[], scrolled: number, height: number): number {
  let page = 0;
  tops.forEach((top, index) => { if (top <= scrolled + height / 2) page = index; });
  return page;
}

/** A page of suggested friends comes after this many answers, then after every so many more. */
const PEOPLE_AFTER = 4;
const PEOPLE_EVERY = 6;
export const PEOPLE_ON_PAGE = 5;
export const peopleDue = (answered: number) => answered >= PEOPLE_AFTER && (answered - PEOPLE_AFTER) % PEOPLE_EVERY === 0;

/** A video from the team comes half-way between two pages of friends: after 7 answers, then every 6. */
const VIDEO_AFTER = 7;
const VIDEO_EVERY = 6;
export const videoDue = (answered: number) => answered >= VIDEO_AFTER && (answered - VIDEO_AFTER) % VIDEO_EVERY === 0;

/**
 * A video at random from those not seen this time round. When all have been seen a new round starts,
 * never with the one just seen. `shown` is the round so far, with this one added.
 */
export function pickVideo(ids: readonly string[], shown: readonly string[], random: () => number = Math.random): { id: string; shown: string[] } | null {
  let round = shown.filter((id) => ids.includes(id));
  let left = ids.filter((id) => !round.includes(id));
  if (!left.length) {
    const last = round[round.length - 1];
    left = ids.length > 1 ? ids.filter((id) => id !== last) : [...ids];
    round = [];
  }
  const id = left[Math.floor(random() * left.length)];
  return id === undefined ? null : { id, shown: [...round, id] };
}

type Record = { questionId: string; lastCorrect: boolean; wrongCount: number; lastSeenAt: number };

/** Questions whose last answer was wrong: those due for review first, then missed most often, then longest ago. */
export const wrongToReview = (records: Iterable<Record>, isDue: (id: string) => boolean): string[] =>
  [...records]
    .filter((item) => !item.lastCorrect)
    .map((item) => ({ ...item, due: isDue(item.questionId) }))
    .sort((a, b) => Number(b.due) - Number(a.due) || b.wrongCount - a.wrongCount || a.lastSeenAt - b.lastSeenAt)
    .map((item) => item.questionId);

export type ReelAnswer = { key: string; ok: boolean; review: boolean };

/** The score of one opening, from its answers in the order they were given. */
export function reelScore(answers: readonly ReelAnswer[]) {
  let streak = 0;
  let best = 0;
  for (const { ok } of answers) {
    streak = ok ? streak + 1 : 0;
    best = Math.max(best, streak);
  }
  return { done: answers.length, right: answers.filter((item) => item.ok).length, reviews: answers.filter((item) => item.review).length, streak, best };
}

/** An explanation that only points at a slide ("Slide 24.") explains nothing here. */
export const saysSomething = (explanation: string | null | undefined): explanation is string => !pointsOnlyAtSlide(explanation);
