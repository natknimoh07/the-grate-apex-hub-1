// A friend's XP this week, for the Study circle on Connect (owner, 2026-12-20: "your circle ...
// always shows me 0 XP"). Nothing stored a weekly figure on the friend's profile list, so it was
// always 0. The league entry on their profile (`users/{uid}.league`, written by their own app a
// few seconds after their XP changes) carries it, labelled with the week it counts (`xpWeek`),
// so no extra database read is needed: the profile is already read for the friends list.

type LeagueLike = { week?: unknown; xpWeek?: unknown; weeklyXp?: unknown; nextWeek?: unknown; nextXp?: unknown } | null | undefined;

const count = (value: unknown) => (typeof value === 'number' && Number.isFinite(value) ? Math.max(0, Math.round(value)) : null);

/**
 * XP the friend earned in the league week `week` ("YYYY-MM-DD", the Monday).
 * `null` when they have no league entry (nothing is known, so nothing is shown as 0).
 * A friend whose saved figure is for an earlier week has earned nothing since their app last
 * saved, so that is 0.
 */
export function friendWeeklyXp(league: LeagueLike, week: string): number | null {
  if (!league || typeof league !== 'object') return null;
  if (league.xpWeek === week) return count(league.weeklyXp) ?? 0;
  // After a week ends and before the server settles it, their app saves the new week as `nextXp`.
  if (league.nextWeek === week) return count(league.nextXp) ?? 0;
  // An older entry that never wrote `xpWeek` counts for its own week.
  if (league.xpWeek === undefined && league.week === week) return count(league.weeklyXp) ?? 0;
  return typeof league.week === 'string' || typeof league.xpWeek === 'string' ? 0 : null;
}

/**
 * The best figure for a friend's week: what their profile said when the app opened, or the live
 * league table's row (written by their own app seconds after their XP changes), whichever is
 * higher. A week's XP only grows, so the higher figure is the newer one. With no row in the
 * table, what the profile said stays.
 */
export function freshestWeeklyXp(known: number | null, tableRow: number | undefined): number | null {
  if (typeof tableRow !== 'number' || !Number.isFinite(tableRow)) return known;
  return Math.max(known ?? 0, Math.max(0, Math.round(tableRow)));
}
