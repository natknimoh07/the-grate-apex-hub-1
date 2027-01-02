// "Pick up where you left off" (owner, 2026-12-22): a long question set (700 past questions, say) is
// worked through in pieces. The app remembers which questions of a set you have already answered and
// only offers new ones, until the whole set has been answered. Then a new round starts, with the ones
// you missed first. Remembered on this device and on the account (`synced.seenPools`), so a phone and a
// laptop share it.
//
// Not used where repeating is the point: spaced review, Daily 10, your weakest 20, sprints, the
// confused-pairs drill, "practise wrong answers" and fixed mock papers.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { progressCopy, saveSynced, syncedValue } from '@/data/account-sync';
import { baseQuestionId, mergeStores, type PoolState, type PoolStore } from '@/data/learning/rotation-rules';
import { readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { auth } from '@/lib/firebase';

// ── The store: this device, merged with the account ────────────────────

const KEY = 'grateapex_seen_pools';
const SYNC = 'seenPools';
const MAX_POOLS = 400;
type Wire = Record<string, { r: number; s: string }>;

// Never changed in place: every change makes a new object, which is how screens notice (useSeenPools).
let store: PoolStore = {};
const listeners = new Set<() => void>();
let device: Promise<void> | null = null; // this device's copy has been read
let ready: Promise<void> | null = null; // and the account's
/** Whose answers `store` holds: null when signed out, undefined until the sign-in is known. */
let owner: string | null | undefined;

const toWire = (value: PoolStore): Wire => Object.fromEntries(Object.entries(value).map(([key, state]) => [key, { r: state.round, s: state.seen.join(' ') }]));
const fromWire = (value: unknown): PoolStore => {
  const out: PoolStore = {};
  if (!value || typeof value !== 'object') return out;
  for (const [key, entry] of Object.entries(value as Record<string, unknown>)) {
    const item = entry as { r?: unknown; s?: unknown };
    if (typeof item?.r === 'number' && typeof item.s === 'string') out[key] = { round: item.r, seen: item.s.split(' ').filter(Boolean) };
  }
  return out;
};

function change(next: PoolStore) {
  store = next;
  listeners.forEach((listener) => listener());
}

/** Another learner on this device starts with nothing of the last one's. */
function follow(uid: string | null) {
  if (owner === uid) return;
  owner = uid;
  device = null;
  ready = null;
  change({});
}

const signedIn = () => auth.currentUser?.uid ?? null;
const isStill = (uid: string) => owner === uid && signedIn() === uid;

/**
 * This learner's own copy of a record on this device. Until 2026-12-31 both records had no account in their name:
 * that old copy goes once to the learner the device's other old records went to (readLearningCache), then is removed.
 */
async function readOwn<T>(key: string, uid: string): Promise<Record<string, T>> {
  const saved = await readLearningCache(key).catch(() => null);
  if (saved !== null && (await AsyncStorage.getItem(`${key}:${uid}`).catch(() => null)) === saved && (await AsyncStorage.getItem(key).catch(() => null)) === saved) {
    await AsyncStorage.removeItem(key).catch(() => undefined);
  }
  try {
    return (JSON.parse(saved ?? '{}') ?? {}) as Record<string, T>;
  } catch {
    return {}; // a damaged copy: the next save replaces it
  }
}

// Read before it is saved: a resumed quiz marks answers before anything else asked for the pools, and saving then
// would replace all of them with that one. The device's copy never waits for the account.
function persist() {
  const uid = owner;
  if (!uid) return;
  void readDevice(uid).then(() => {
    if (!isStill(uid)) return;
    const entries = Object.entries(store);
    if (entries.length > MAX_POOLS) change(Object.fromEntries(entries.slice(-MAX_POOLS)));
    void writeLearningCache(KEY, JSON.stringify(toWire(store))).catch(() => undefined);
  });
  void loadSeenPools().then(() => { if (isStill(uid)) saveSynced(SYNC, toWire(store)); });
}

const readDevice = (uid: string) => (device ??= readOwn(KEY, uid).then((saved) => {
  if (isStill(uid)) change(mergeStores(store, fromWire(saved)));
}));

/** Loads what this device and the account remember of the signed-in learner (once; later calls are instant). */
export async function loadSeenPools(): Promise<PoolStore> {
  await auth.authStateReady();
  follow(signedIn());
  if (owner) await (ready ??= load(owner));
  return store;
}

async function load(uid: string) {
  await readDevice(uid);
  const remote = await syncedValue<Wire>(SYNC).catch(() => undefined);
  const reached = remote !== undefined || Boolean(await progressCopy().catch(() => null));
  if (!isStill(uid)) return;
  if (remote) {
    const before = JSON.stringify(toWire(store));
    change(mergeStores(store, fromWire(remote)));
    if (JSON.stringify(toWire(store)) !== before) persist();
  } else if (!reached) {
    ready = null; // the account could not be read: the next screen that needs it asks again
  }
}

// A draw is remembered for the attempt it was made for, so resuming an unfinished practice (or a screen
// that opens twice) gets the same questions even though some of them are now marked as answered. Kept per account:
// the seed is made from the link, so the same link opened by another learner has the same one.
const DRAWS_KEY = 'grateapex_rotation_draws';
const MAX_DRAWS = 30;

export async function recallDraw(seed: string): Promise<string[] | null> {
  const uid = signedIn();
  return uid ? ((await readOwn<string[]>(DRAWS_KEY, uid))[seed] ?? null) : null;
}

export async function rememberDraw(seed: string, ids: readonly string[]) {
  const uid = signedIn();
  if (!uid) return;
  const all = await readOwn<string[]>(DRAWS_KEY, uid);
  if (signedIn() !== uid) return;
  delete all[seed];
  all[seed] = [...ids];
  const keys = Object.keys(all);
  for (const key of keys.slice(0, Math.max(0, keys.length - MAX_DRAWS))) delete all[key];
  await writeLearningCache(DRAWS_KEY, JSON.stringify(all)).catch(() => undefined);
}

export const poolState = (poolKey: string): PoolState | undefined => store[poolKey];

function subscribe(listener: () => void) {
  listeners.add(listener);
  void loadSeenPools();
  return () => { listeners.delete(listener); };
}

/**
 * What is remembered, for a screen that shows it: it is drawn again when the account's copy arrives. A screen must
 * use this, never poolState(): React Compiler can't see that something outside React changed, so on a new device
 * the page kept showing nothing answered (2026-12-31).
 */
export function useSeenPools(): PoolStore {
  return useSyncExternalStore(subscribe, () => store, () => store);
}

/** Every question of a course answered this round in any of its pools (Apex High Yield's progress). */
export function seenInCourse(pools: PoolStore, courseId: string): string[] {
  return Object.entries(pools).flatMap(([key, state]) => (key.startsWith(`${courseId}:`) ? state.seen : []));
}

/** Saves where a pool stands after a draw (a new round resets what was answered). */
export function savePoolState(poolKey: string, next: PoolState) {
  const current = store[poolKey];
  if (current && current.round === next.round && current.seen.length === next.seen.length) return;
  change({ ...store, [poolKey]: next });
  persist();
}

/** These questions have been answered in this pool: they are not offered again until the round is over. */
export function markSeen(poolKey: string, ids: readonly string[]) {
  const base = ids.map(baseQuestionId);
  const current = store[poolKey] ?? { round: 1, seen: [] };
  const have = new Set(current.seen);
  const added = base.filter((id) => !have.has(id));
  if (!added.length) return;
  change({ ...store, [poolKey]: { round: current.round, seen: [...current.seen, ...new Set(added)] } });
  persist();
}

/** Test hook: forget everything in memory. */
export function resetSeenPoolsForTests() {
  store = {};
  device = null;
  ready = null;
  owner = undefined;
}

subscribeToLearningAuthChanges((uid) => {
  follow(uid);
  if (uid && listeners.size) void loadSeenPools(); // a screen that shows it is open
});

export { baseIdsOf, baseQuestionId, drawFromPool, inDrawOrder, missedBaseIds, rotationNote } from '@/data/learning/rotation-rules';
export type { Draw, PoolState, PoolStore } from '@/data/learning/rotation-rules';
