// The fourth round of Apex Wrapped pages (owner, 2026-12-12: "more stuff have to be
// added to the wrapped", "show the number of friends they've made", "let the users rate
// the app at the end of the wrapped which gets sent to our email and also suggestions").
// Pure: tests/wrapped-extra.test.mjs. Everything here is worked out from what the app
// has already loaded: no extra Firebase reads.

import { MONTHS, WEEKDAYS } from '@/data/wrapped-persona-rules';

export type BigDay = { date: string; weekday: string; count: number };

/** The single day of `year` with the most answers, in local time (ties: the earlier day). */
export function biggestDay(times: readonly number[], year: number): BigDay | null {
  const days = new Map<string, { at: Date; count: number }>();
  for (const at of times) {
    if (!Number.isFinite(at) || at <= 0) continue;
    const d = new Date(at);
    if (d.getFullYear() !== year) continue;
    const key = `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
    const day = days.get(key) ?? { at: new Date(d.getFullYear(), d.getMonth(), d.getDate()), count: 0 };
    day.count += 1;
    days.set(key, day);
  }
  let best: { at: Date; count: number } | null = null;
  for (const day of days.values()) {
    if (!best || day.count > best.count || (day.count === best.count && day.at < best.at)) best = day;
  }
  if (!best) return null;
  return { date: `${best.at.getDate()} ${MONTHS[best.at.getMonth()]}`, weekday: WEEKDAYS[best.at.getDay()], count: best.count };
}

export type FriendsSummary = { friends: number; newThisYear: number };

/** Friends are people who follow each other. "New this year": the friendship started in `year`. */
export function friendsSummary(people: readonly { relationship: string; since: number | null }[], year: number): FriendsSummary {
  const friends = people.filter((person) => person.relationship === 'friends');
  const newThisYear = friends.filter((person) => typeof person.since === 'number' && new Date(person.since).getFullYear() === year).length;
  return { friends: friends.length, newThisYear };
}

export type BadgeSummary = { levels: number; mastered: number; started: number; top: { name: string; level: number }[] };

/** Achievement levels earned: every level counts, five levels make a badge mastered. */
export function badgeSummary(states: readonly { def: { name: string }; level: number }[]): BadgeSummary {
  const earned = states.filter((state) => state.level > 0);
  const top = [...earned].sort((a, b) => b.level - a.level).slice(0, 3).map((state) => ({ name: state.def.name, level: state.level }));
  return {
    levels: earned.reduce((sum, state) => sum + state.level, 0),
    mastered: earned.filter((state) => state.level >= 5).length,
    started: earned.length,
    top,
  };
}

/** Focus minutes in words: "45 minutes", "1 hour", "12 hours". */
export function focusTime(minutes: number): { value: number; unit: string } {
  if (minutes < 90) return { value: Math.round(minutes), unit: Math.round(minutes) === 1 ? 'minute' : 'minutes' };
  const hours = Math.round(minutes / 60);
  return { value: hours, unit: hours === 1 ? 'hour' : 'hours' };
}

/** Something that took about as long, to make focus time feel real. */
export function focusComparison(minutes: number): string | null {
  if (minutes >= 60 * 24) return `That is more than ${Math.floor(minutes / (60 * 24))} full ${Math.floor(minutes / (60 * 24)) === 1 ? 'day' : 'days'} of pure focus.`;
  if (minutes >= 120) return `That is about ${Math.round(minutes / 105)} full-length movies' worth of study.`;
  if (minutes >= 25) return `That is ${Math.floor(minutes / 25)} focus ${Math.floor(minutes / 25) === 1 ? 'block' : 'blocks'} of 25 minutes.`;
  return null;
}

// ── The rating at the end ───────────────────────────────────────────────────

export const RATING_MAX = 5;
export const SUGGESTION_MAX = 1000;

const RATING_WORDS = ['', 'Not good yet', 'Could be better', 'Good', 'Really good', 'Love it'];

/** What a star choice means, shown under the stars. */
export const ratingWord = (stars: number) => RATING_WORDS[Math.max(0, Math.min(RATING_MAX, Math.round(stars)))] ?? '';

/** The body sent to /api/question-report (kind "app-rating"), or an error to show. */
export function ratingRequest(stars: number, suggestion: string, year: number): { body: { kind: 'app-rating'; rating: number; suggestion: string; source: string } } | { error: string } {
  if (!Number.isInteger(stars) || stars < 1 || stars > RATING_MAX) return { error: 'Tap a star to rate GrAte Apex first.' };
  const text = suggestion.trim();
  if (text.length > SUGGESTION_MAX) return { error: `Please keep your suggestion under ${SUGGESTION_MAX} characters.` };
  return { body: { kind: 'app-rating', rating: stars, suggestion: text, source: `Apex Wrapped ${year}` } };
}

/** The email the team gets (also used by the "email it instead" link). */
export function ratingEmail(stars: number, suggestion: string, source: string): { subject: string; text: string } {
  const text = suggestion.trim();
  return {
    subject: `App rating: ${stars}/${RATING_MAX} (${source})`,
    text: [`Rating: ${'★'.repeat(stars)}${'☆'.repeat(RATING_MAX - stars)} (${stars}/${RATING_MAX})`, `Suggestion: ${text || 'None'}`, `From: ${source}`].join('\n\n'),
  };
}

/**
 * The leagues a learner has climbed out of (owner, 2026-12-12: "for those who went up
 * multiple leagues show them the leagues they completed"). Everyone starts in Bronze and a
 * week moves a learner at most one league, so being in a league means they were promoted out
 * of every league below it. A learner relegated last week was promoted out of the league they
 * are in now too. Lowest first.
 */
export function leaguesClimbed(tier: number, prev?: { tier?: unknown; outcome?: unknown } | null): number[] {
  const now = Math.max(0, Math.min(9, Math.round(Number.isFinite(tier) ? tier : 0)));
  const fell = prev && prev.outcome === 'relegated' && typeof prev.tier === 'number' ? Math.min(9, Math.round(prev.tier)) : 0;
  const top = Math.max(now, fell);
  return Array.from({ length: top }, (_, i) => i);
}

/** "Bronze", "Bronze and Silver", "Bronze, Silver and Gold". */
export const listJoin = (names: readonly string[]) => (names.length <= 1 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`);

/** The line under the leagues climbed. */
export function climbLine(names: readonly string[], now: string): string | null {
  if (!names.length) return null;
  if (names.length === 1) return `You completed the ${names[0]} League and moved up to ${now}.`;
  return `You completed ${names.length} leagues on the way up: ${listJoin(names)}.`;
}
