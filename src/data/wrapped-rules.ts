// Apex Wrapped (owner, 2026-12-12): a learner's year on GrAte Apex as story pages, with
// a picture to share. Pure: tests/wrapped.test.mjs. The screen is app/wrapped.tsx, and
// the feature counts come from data/feature-use-rules.ts.
//
// The numbers cover everything the learner has done in the app (it opened in 2026).
// What they have not tried yet stays private: it is never on the share picture.
import type { RankedFeature } from '@/data/feature-use-rules';
import { SHARE_BRAND, type ShareCard } from '@/data/share-card-rules';

/** On the Study page from Dec 16 to Jan 10; on Profile all year. */
export function wrappedSeason(now: number): { year: number; open: boolean } {
  const d = new Date(now);
  const month = d.getMonth();
  const day = d.getDate();
  const inJanuary = month === 0 && day <= 10;
  return {
    year: inJanuary ? d.getFullYear() - 1 : d.getFullYear(),
    open: (month === 11 && day >= 16) || inJanuary,
  };
}

/**
 * A preview build of a pull request (owner, 2026-12-12: "allow it to appear right now so I
 * see how it'll look"): any *.vercel.app address except the live one, or localhost. The
 * live app keeps the Dec 16 start.
 */
export function isPreviewHost(hostname: string | undefined | null, liveHost = 'grateapex.vercel.app'): boolean {
  if (!hostname) return false;
  const host = hostname.toLowerCase();
  if (host === liveHost) return false;
  return host.endsWith('.vercel.app') || host === 'localhost' || host === '127.0.0.1';
}

export type TopicResult = { topicId: string; name: string; answered: number; accuracy: number };

/** A topic needs this many answers before it can be the strongest or weakest. */
export const MIN_TOPIC_ANSWERS = 10;

/** The best and worst topic by share of right answers (only topics with a name and enough answers). */
export function topicResults(
  answers: readonly { topicId: string; correct: boolean }[],
  nameOf: (topicId: string) => string | undefined
): { strongest: TopicResult | null; weakest: TopicResult | null } {
  const groups = new Map<string, { answered: number; right: number }>();
  for (const answer of answers) {
    if (!answer.topicId) continue;
    const group = groups.get(answer.topicId) ?? { answered: 0, right: 0 };
    group.answered += 1;
    if (answer.correct) group.right += 1;
    groups.set(answer.topicId, group);
  }
  const results: TopicResult[] = [];
  for (const [topicId, group] of groups) {
    if (group.answered < MIN_TOPIC_ANSWERS) continue;
    const name = nameOf(topicId);
    if (!name) continue;
    results.push({ topicId, name, answered: group.answered, accuracy: Math.round((group.right / group.answered) * 100) });
  }
  if (!results.length) return { strongest: null, weakest: null };
  const byBest = [...results].sort((a, b) => b.accuracy - a.accuracy || b.answered - a.answered || a.name.localeCompare(b.name));
  const strongest = byBest[0];
  const worst = byBest[byBest.length - 1];
  return { strongest, weakest: worst.topicId !== strongest.topicId && worst.accuracy < strongest.accuracy ? worst : null };
}

export type WrappedStats = {
  year: number;
  lessons: number;
  answered: number;
  correct: number;
  /** Share of right answers, 0–100 (0 with no answers). */
  accuracy: number;
  longestStreak: number;
  studyDays: number;
  bestDay: number;
  xp: number;
  strongest: TopicResult | null;
  weakest: TopicResult | null;
  /** `tier` is the league's number (0 Bronze … 9 Diamond), for its gem badge. */
  league: { name: string; emoji: string; tier?: number; climbed?: number[] } | null;
  battles: number;
  mostUsed: RankedFeature[];
};

export function wrappedStats(input: Omit<WrappedStats, 'accuracy' | 'mostUsed'> & { used: readonly RankedFeature[] }): WrappedStats {
  const { used, ...rest } = input;
  return {
    ...rest,
    accuracy: input.answered > 0 ? Math.round((input.correct / input.answered) * 100) : 0,
    mostUsed: used.slice(0, 5),
  };
}

/** Whether there is enough to make a Wrapped (a first lesson or a few answers). */
export const hasWrapped = (stats: Pick<WrappedStats, 'lessons' | 'answered'>) => stats.lessons > 0 || stats.answered >= 5;

/** 12345 → "12,345". */
export const grouped = (n: number) => String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');

const plural = (n: number, one: string, many = `${one}s`) => `${grouped(n)} ${n === 1 ? one : many}`;

/** The picture and message to share. Never includes the weakest topic or what is not tried yet. */
export function wrappedShareCard(stats: WrappedStats, url: string, studyType?: string): ShareCard {
  const lines: ShareCard['lines'] = [];
  if (stats.lessons > 0) lines.push({ label: 'Lessons', text: grouped(stats.lessons) });
  if (stats.answered > 0) lines.push({ label: 'Questions', text: `${grouped(stats.answered)} answered, ${stats.accuracy}% right` });
  if (stats.longestStreak > 1) lines.push({ label: 'Best streak', text: plural(stats.longestStreak, 'day') });
  if (stats.strongest) lines.push({ label: 'Strongest', text: stats.strongest.name });
  if (stats.league) lines.push({ label: 'League', text: `${stats.league.emoji} ${stats.league.name}` });
  if (stats.mostUsed[0]) lines.push({ label: 'Favourite', text: stats.mostUsed[0].name });
  // The study type is the learner's own (data/wrapped-persona-rules.ts), so it may be shared.
  if (studyType) lines.splice(Math.min(lines.length, 5), 0, { label: 'Study type', text: studyType });
  const headline = stats.answered > 0
    ? `I answered ${plural(stats.answered, 'question')} on ${SHARE_BRAND} in ${stats.year}.`
    : `I studied ${plural(stats.lessons, 'lesson')} on ${SHARE_BRAND} in ${stats.year}.`;
  return {
    kicker: `MY ${stats.year} ON GRATE APEX`,
    title: headline,
    lines: lines.slice(0, 6),
    cta: 'See your own Apex Wrapped free on GrAte Apex',
    url,
    message: `My ${stats.year} on ${SHARE_BRAND}: ${headline.replace(/\.$/, '')}${stats.longestStreak > 1 ? `, with a ${stats.longestStreak}-day best streak` : ''}. See your own Apex Wrapped: ${url}`,
  };
}
