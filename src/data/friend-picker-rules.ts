// Finding a friend quickly wherever one is chosen (owner, 2026-12-30: "add a search … so I can easily
// find my friend", "the scrolling sometimes becomes too long"). Pure: tests/friend-picker.test.mjs.
// Drawn by components/social/friend-picker.tsx.
export type Pickable = { userId: string; username?: string | null; displayName?: string | null; isOnline?: boolean };

/** How many friends show before searching, and how many more each "Show more" adds. */
export const FIRST_FRIENDS = 5;
export const MORE_FRIENDS = 10;
/** With this few friends a search box would only be in the way. */
export const SEARCH_FROM = 5;

const plain = (text: string | null | undefined) =>
  (text ?? '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().trim().replace(/^@/, '');

/** 0: the name starts with it, 1: a word in it does, 2: it is somewhere inside; -1: no match. */
function matchRank(person: Pickable, wanted: string): number {
  const names = [plain(person.displayName), plain(person.username)].filter(Boolean);
  if (names.some((name) => name.startsWith(wanted))) return 0;
  if (names.some((name) => name.split(/[\s._-]+/).some((word) => word.startsWith(wanted)))) return 1;
  return names.some((name) => name.includes(wanted)) ? 2 : -1;
}

/** Friends whose name or username matches, best match first; ties keep the order given. */
export function findFriends<T extends Pickable>(friends: readonly T[], query: string): T[] {
  const wanted = plain(query);
  if (!wanted) return [...friends];
  return friends
    .map((person, at) => ({ person, at, rank: matchRank(person, wanted) }))
    .filter((row) => row.rank >= 0)
    .sort((a, b) => a.rank - b.rank || a.at - b.at)
    .map((row) => row.person);
}

/** What the list shows: matches while searching, otherwise the first few and anyone already chosen. */
export function shownFriends<T extends Pickable>(friends: readonly T[], input: { query: string; count: number; picked: readonly string[] }) {
  if (plain(input.query)) {
    const found = findFriends(friends, input.query);
    return { shown: found.slice(0, 20), more: 0 };
  }
  const first = friends.slice(0, input.count);
  const chosen = friends.slice(input.count).filter((person) => input.picked.includes(person.userId));
  return { shown: [...first, ...chosen], more: friends.length - first.length - chosen.length };
}

export type Closeness = { streak?: number; atRisk?: boolean; points?: number; level?: string | null };

/** Closest friends first (friendship points, then streaks); `first` are the ones chosen beforehand. */
export function closestFirst<T extends Pickable>(friends: readonly T[], close: Readonly<Record<string, Closeness | undefined>>, first: readonly string[] = []): T[] {
  const lead = (person: T) => (first.includes(person.userId) ? 1 : 0);
  return [...friends].sort((a, b) =>
    lead(b) - lead(a)
    || (close[b.userId]?.points ?? 0) - (close[a.userId]?.points ?? 0)
    || (close[b.userId]?.streak ?? 0) - (close[a.userId]?.streak ?? 0));
}

export type Suggestion<T> = { person: T; reason: string | null };
export const SUGGESTED = 4;

/**
 * Who to stamp next: streaks that end today first (longest first), then the closest friends, then
 * whoever is online. Never someone who has just been sent this question.
 */
export function suggestFriends<T extends Pickable>(friends: readonly T[], close: Readonly<Record<string, Closeness | undefined>>, sentTo: readonly string[], limit = SUGGESTED): Suggestion<T>[] {
  const risk = (person: T) => (close[person.userId]?.atRisk && (close[person.userId]?.streak ?? 0) > 0 ? close[person.userId]!.streak! : 0);
  return friends
    .filter((person) => !sentTo.includes(person.userId))
    .map((person, at) => ({ person, at }))
    .sort((a, b) =>
      risk(b.person) - risk(a.person)
      || (close[b.person.userId]?.points ?? 0) - (close[a.person.userId]?.points ?? 0)
      || Number(b.person.isOnline ?? false) - Number(a.person.isOnline ?? false)
      || a.at - b.at)
    .slice(0, limit)
    .map(({ person }) => {
      const streak = close[person.userId]?.streak ?? 0;
      return {
        person,
        reason: risk(person) ? `Your ${streak}-day streak ends today` : streak > 0 ? `${streak}-day streak` : person.isOnline ? 'Online now' : null,
      };
    });
}

/** "Ama", "Ama and Kofi", "Ama, Kofi and 3 others". */
export function namesOf(names: readonly string[], room = 2): string {
  if (names.length <= 1) return names[0] ?? '';
  if (names.length <= room) return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
  const left = names.length - room;
  return `${names.slice(0, room).join(', ')} and ${left} other${left === 1 ? '' : 's'}`;
}
