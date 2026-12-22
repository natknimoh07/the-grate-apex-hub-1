// Friend activity: what a learner shows their friends (owner, 2026-12-21: the Connect "Friend
// activity" card was always empty because nothing recorded or read it).
//
// A learner's app keeps their few latest milestones on their own profile document
// (`users/{uid}.recentActivity`), so a friend's profile read, which Connect already does, brings
// them along with no extra database read. A milestone is a lesson finished, a topic finished or an
// Apex Challenge taken. The learner can switch it off (`share_activity`, Friends page).
// Only a title and a time are kept: never answers, scores or XP.

export type ActivityKind = 'lesson' | 'topic' | 'apex';
export type RecentActivity = { k: ActivityKind; t: string; at: number };

export const ACTIVITY_DAYS = 14;
export const ACTIVITY_KEPT = 6;
const DAY_MS = 86_400_000;
const KINDS: readonly string[] = ['lesson', 'topic', 'apex'];

/** What the profile holds, cleaned: only well-formed items from the last 14 days, newest first. */
export function parseRecent(value: unknown, now = Date.now()): RecentActivity[] {
  if (!Array.isArray(value)) return [];
  const items: RecentActivity[] = [];
  for (const item of value) {
    if (!item || typeof item !== 'object') continue;
    const { k, t, at } = item as { k?: unknown; t?: unknown; at?: unknown };
    if (typeof k !== 'string' || !KINDS.includes(k) || typeof at !== 'number' || !Number.isFinite(at)) continue;
    if (typeof t !== 'string' || t.length > 120) continue;
    if (at > now + DAY_MS || now - at > ACTIVITY_DAYS * DAY_MS) continue;
    items.push({ k: k as ActivityKind, t: t.trim(), at: Math.round(at) });
  }
  return items.sort((a, b) => b.at - a.at);
}

/** The list after a new milestone: the same milestone is kept once (its newest time), at most 6, none older than 14 days. */
export function addRecent(current: unknown, item: RecentActivity, now = Date.now()): RecentActivity[] {
  const title = item.t.trim().slice(0, 120);
  const kept = parseRecent(current, now).filter((old) => !(old.k === item.k && old.t === title));
  return parseRecent([{ ...item, t: title }, ...kept], now).slice(0, ACTIVITY_KEPT);
}

/** What the card says after the friend's name. */
export function describeRecent(item: Pick<RecentActivity, 'k' | 't'>): string {
  if (item.k === 'topic') return item.t ? `finished the topic “${item.t}”` : 'finished a topic';
  if (item.k === 'apex') return item.t ? `took on the Apex Challenge in ${item.t}` : 'took on the Apex Challenge';
  return item.t ? `completed “${item.t}”` : 'completed a lesson';
}
