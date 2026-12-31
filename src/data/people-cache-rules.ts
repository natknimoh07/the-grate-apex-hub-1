// What the device remembers about OTHER learners, to cut reads of the main project (owner,
// 2026-12-28). Every app start used to read each follower's and followed learner's profile and
// score again (two reads a person), the largest part of a start. Pure: tests/people-cache.test.mjs.

/** How long a remembered profile or score is shown before it is read again. */
export const PEOPLE_KEEP_MS = 6 * 60 * 60_000;
/** A picture and username change rarely, and are all the small avatars need. */
export const PICTURE_KEEP_MS = 24 * 60 * 60_000;
/** The longest a copy is kept: only for people whose app has been closed since it was read (`stillTrue`). */
export const CLOSED_KEEP_MS = 7 * 24 * 60 * 60_000;
export const PEOPLE_MAX = 500;
/** Someone whose app was last open before this long ago has no story still live (stories last 24 h). */
export const STORY_QUIET_MS = 26 * 60 * 60_000;

export type PeopleKind = 'users' | 'scores';
export type KeptPerson = { at: number; data: Record<string, unknown> };
export type PeopleKept = Record<string, KeptPerson>;

// Only what the friends list, suggestions and avatars read: nothing else is kept on the device.
const FIELDS: Record<PeopleKind, readonly string[]> = {
  users: ['username', 'displayName', 'avatar_url', 'photo', 'bio', 'hall', 'semester', 'league', 'share_activity', 'recentActivity', 'isOnline', 'lastSeen', 'appActiveAt'],
  scores: ['username', 'xp', 'streak', 'streakDay', 'streakFreezes'],
};

export function keptFields(kind: PeopleKind, data: Record<string, any>): Record<string, unknown> {
  const out: Record<string, unknown> = {};
  for (const field of FIELDS[kind]) if (data[field] !== undefined) out[field] = data[field];
  const privacy = kind === 'users' ? data.preferences?.privacy_preferences : undefined;
  if (privacy && typeof privacy.discoverable === 'boolean') out.preferences = { privacy_preferences: { discoverable: privacy.discoverable } };
  return out;
}

export function freshPerson(entry: KeptPerson | undefined, now: number, keepMs: number): entry is KeptPerson {
  return Boolean(entry) && now >= entry!.at && now - entry!.at < keepMs;
}

/**
 * A learner's profile and score are written by their own app, so a copy read after their app was last open is
 * still right, however old (2026-12-31: most of the people someone follows have not opened the app since). Not
 * across a Monday, when the server moves everyone's league, and never for longer than CLOSED_KEEP_MS.
 */
export function stillTrue(entry: KeptPerson | undefined, presence: { lastSeen?: number | null; appActiveAt?: number } | null | undefined, now: number): boolean {
  if (!entry || !presence || !freshPerson(entry, now, CLOSED_KEEP_MS)) return false;
  const open = Math.max(presence.appActiveAt ?? 0, presence.lastSeen ?? 0);
  return open > 0 && entry.at > open + OPEN_MARGIN_MS && mondayOf(entry.at) === mondayOf(now);
}
// Their last writes can land a little after the presence written as the app closed.
const OPEN_MARGIN_MS = 10 * 60_000;
const DAY_MS = 24 * 60 * 60_000;
const mondayOf = (time: number) => Math.floor((time / DAY_MS + 3) / 7); // weeks counted from a Monday, UTC (Ghana)

/** Drops what is too old for any use, then the oldest beyond the limit. */
export function prunePeople(kept: PeopleKept, now: number): PeopleKept {
  return Object.fromEntries(Object.entries(kept)
    .filter(([, entry]) => now - entry.at < CLOSED_KEEP_MS)
    .sort(([, a], [, b]) => b.at - a.at)
    .slice(0, PEOPLE_MAX));
}

/** False only when their presence says their app has not been open for longer than a story lasts. */
export function mayHaveStory(presence: { lastSeen?: number | null; appActiveAt?: number } | undefined, now: number): boolean {
  if (!presence) return true; // unknown: look
  const seen = Math.max(presence.appActiveAt ?? 0, presence.lastSeen ?? 0);
  return seen <= 0 || now - seen < STORY_QUIET_MS;
}
