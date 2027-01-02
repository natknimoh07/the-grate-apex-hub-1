// Setting up an XP battle step by step (owner, 2026-12-30): who, what, rules. Pure: tests/battle-setup.test.mjs.
import type { BattleCount, BattleDifficulty, BattleMode } from '@/data/battle-race-rules';

export type Chosen = { userId: string; name: string; avatarUrl: string | null };
export type SetupStep = 1 | 2 | 3;

/** One place for each person to invite. */
export const PLACES: Record<BattleMode, string[]> = { duel: ['Opponent'], triple: ['Opponent 1', 'Opponent 2'], tag: ['Your teammate', 'Opponent 1', 'Opponent 2'] };

/** Tapping someone puts them in the next free place, or takes them out again. */
export function placePerson(places: readonly (Chosen | null)[], person: Chosen): (Chosen | null)[] {
  if (places.some((item) => item?.userId === person.userId)) return places.map((item) => (item?.userId === person.userId ? null : item));
  const free = places.indexOf(null);
  const at = free === -1 ? places.length - 1 : free;
  return places.map((item, i) => (i === at ? person : item));
}

/** Another match type: whoever is already chosen stays, as an opponent. */
export function placesFor(mode: BattleMode, places: readonly (Chosen | null)[]): (Chosen | null)[] {
  const kept = places.filter((person): person is Chosen => Boolean(person));
  return PLACES[mode].map((_, i) => kept[mode === 'tag' ? i - 1 : i] ?? null);
}

/** The first step that still needs something. */
export const nextStep = (everyone: boolean, onReady: boolean): SetupStep => (!everyone ? 1 : !onReady ? 2 : 3);

/** What the last battle was on, kept on the device so the same again is one tap. `topics` null: all of them. */
export type LastSetup = { courseId: string; courseName: string; topics: string[] | null; count: BattleCount; difficulty: BattleDifficulty };

export function parseLastSetup(saved: string | null, courseIds: readonly string[]): LastSetup | null {
  try {
    const last = JSON.parse(saved ?? 'null') as LastSetup | null;
    if (!last || !courseIds.includes(last.courseId) || typeof last.courseName !== 'string') return null;
    if (![10, 20, 30].includes(last.count) || !['mixed', 'easy', 'medium', 'hard'].includes(last.difficulty)) return null;
    if (last.topics !== null && !(Array.isArray(last.topics) && last.topics.length && last.topics.every((topic) => typeof topic === 'string'))) return null;
    return last;
  } catch {
    return null;
  }
}

/** Tapping a topic while all are chosen picks that one alone; taking the last one out goes back to all. */
export function toggleTopic(chosen: readonly string[] | null, id: string, total: number): string[] | null {
  if (chosen === null) return total === 1 ? null : [id];
  const next = chosen.includes(id) ? chosen.filter((item) => item !== id) : [...chosen, id];
  return !next.length || next.length === total ? null : next;
}

type Again = { uid: string; name: string | null; why: 'revenge' | 'rival' | 'again' };
type History = {
  recent?: readonly { with: string; withName: string | null; against?: readonly { uid: string; name: string | null }[] }[];
  revenge?: Record<string, { name: string | null; until: number }>;
} | null;
/** People to battle again: those I owe revenge first, then this week's rival, then the latest opponents. */
export function battleAgain(stats: History, rival: { uid: string; name?: string | null } | null, now: number, most = 8): Again[] {
  const list: Again[] = [
    ...Object.entries(stats?.revenge ?? {}).filter(([, item]) => item.until > now).sort(([, a], [, b]) => a.until - b.until).map(([uid, item]) => ({ uid, name: item.name, why: 'revenge' as const })),
    ...(rival ? [{ uid: rival.uid, name: rival.name ?? null, why: 'rival' as const }] : []),
    ...(stats?.recent ?? []).flatMap((entry) => entry.against ?? [{ uid: entry.with, name: entry.withName }]).map((person) => ({ uid: person.uid, name: person.name, why: 'again' as const })),
  ];
  const seen = new Set<string>();
  return list.filter((person) => person.uid && !seen.has(person.uid) && seen.add(person.uid)).slice(0, most);
}
