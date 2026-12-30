// What the team counts about app use (owner, 2026-12-30: "which parts of the app are useful, which
// engages users the most"), for GrAte Apex Nate, the owner's private monitoring app. Pure:
// tests/usage-tracking.test.mjs. Sent by data/usage.ts to Google Analytics as counts: never a name,
// an answer, a message or anything typed. The privacy policy (src/app/privacy.tsx) describes it.
import { COUNT_GAP_MS, type FeatureId, featureForRoute } from '@/data/feature-use-rules';

/** Pages worth counting that Apex Wrapped does not list as a feature. */
export const EXTRA_USAGE = [
  'feed', 'studyHome', 'connect', 'explore', 'profile', 'videos', 'signLanguage', 'atlas', 'notes', 'topicSummary', 'courseHome',
  'conferences', 'progress', 'achievements', 'wrapped', 'suggested',
] as const;
export type UsageName = FeatureId | (typeof EXTRA_USAGE)[number];

const EXTRA_PAGES: Record<string, UsageName> = {
  '/': 'feed',
  '/learn': 'studyHome',
  '/social': 'connect',
  '/explore': 'explore',
  '/profile': 'profile',
  '/explore/videos': 'videos',
  '/explore/watch': 'videos',
  '/watch': 'videos',
  '/learn/lesson-videos': 'videos',
  '/learn/sign-language': 'signLanguage',
  '/learn/sign-lesson': 'signLanguage',
  '/learn/notes': 'notes',
  '/learn/topic-summary': 'topicSummary',
  '/learn/hb-course': 'courseHome',
  '/learn/topic': 'courseHome',
  '/social/conferences': 'conferences',
  '/progress': 'progress',
  '/achievements': 'achievements',
  '/wrapped': 'wrapped',
  '/suggested': 'suggested',
};

/** What a page counts as, or null (settings, sign-in, admin pages…). */
export function usageForRoute(pathname: string, params: Record<string, string | string[] | undefined> = {}): UsageName | null {
  const path = (pathname.split('?')[0] || '/').replace(/\/+$/, '') || '/';
  return EXTRA_PAGES[path] ?? featureForRoute(path, params);
}

/** The same part opened again within 20 minutes counts once, as in Apex Wrapped. */
export function shouldCount(lastAt: number | undefined, now: number): boolean {
  return lastAt === undefined || now < lastAt || now - lastAt >= COUNT_GAP_MS;
}

export const QUIZ_STEPS = ['open', 'first_answer', 'halfway', 'finish'] as const;
export type QuizStep = (typeof QUIZ_STEPS)[number];

/** How far through a quiz the learner is, before finishing: 0 open, 1 first answer, 2 halfway. */
export function quizStepReached(answered: number, total: number): 0 | 1 | 2 {
  if (total <= 0 || answered <= 0) return 0;
  return answered >= total / 2 ? 2 : 1;
}

// ── Searches that found nothing ─────────────────────────────────────────────

/**
 * A search in a form that can be counted, or null when it should not leave the device: too short or
 * long, more than five words, or anything like an email address, a link, a username or a phone number.
 */
export function cleanMissedSearch(typed: string): string | null {
  if (/[@/\\]|www\.|\d{5,}/i.test(typed)) return null;
  const words = typed.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}\s'-]/gu, ' ').trim().split(/\s+/).filter(Boolean);
  const text = words.join(' ');
  if (text.length < 4 || text.length > 40 || words.length > 5 || !/\p{L}{3}/u.test(text)) return null;
  return text;
}
