// Presence fields the app writes to the learner's own profile every few minutes
// while it is open (components/online-presence-sync.tsx). Pure, for tests.

/** How often an open app refreshes its presence (also on opening and leaving the app). */
export const PRESENCE_EVERY_MS = 3 * 60_000;
/** Someone counts as online for this long after their last presence write. */
export const ONLINE_WITHIN_MS = 5 * 60_000;

const PRESENCE_FIELDS = new Set(['isOnline', 'lastSeen', 'appActiveAt']);

/**
 * Online status lives in grate-apex-5 (owner, 2026-12-17: to take the writes and reads off the
 * main project): one small document per learner, `presence/{uid}`, with these fields. A learner
 * whose app cannot reach grate-apex-5 (or is an older version) still writes them to their
 * profile in the main project, so readers use whichever copy is newer (`mergePresence`).
 */
export const PRESENCE_COLLECTION = 'presence';
export type PresenceFields = { isOnline?: boolean; lastSeen?: number | null; appActiveAt?: number };

const stampOf = (fields: Record<string, unknown>) =>
  Math.max(typeof fields.appActiveAt === 'number' ? fields.appActiveAt : 0, typeof fields.lastSeen === 'number' ? fields.lastSeen : 0);

/** The profile with its presence fields replaced by the presence document's, when that one is newer. */
export function mergePresence<T extends Record<string, any>>(profile: T, presence: PresenceFields | null | undefined): T {
  if (!presence || stampOf(presence) < stampOf(profile)) return profile;
  return {
    ...profile,
    isOnline: presence.isOnline === true,
    lastSeen: typeof presence.lastSeen === 'number' ? presence.lastSeen : null,
    appActiveAt: typeof presence.appActiveAt === 'number' ? presence.appActiveAt : profile.appActiveAt,
  };
}

/**
 * True when two reads of a profile differ only in presence fields. The sign-in
 * listener (hooks/use-auth.tsx) then keeps the same learner object, so the
 * whole app doesn't redraw and reload with every presence write.
 */
export function samePresenceAside(a: Record<string, unknown>, b: Record<string, unknown>): boolean {
  const rest = (profile: Record<string, unknown>) =>
    JSON.stringify(Object.keys(profile).filter((key) => !PRESENCE_FIELDS.has(key)).sort().map((key) => [key, profile[key]]));
  return rest(a) === rest(b);
}
