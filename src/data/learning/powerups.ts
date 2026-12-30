import { useSyncExternalStore } from 'react';

import {
  getAuthenticatedLearningUserId,
  readLearningCache,
  subscribeToLearningAuthChanges,
  writeLearningCache,
} from '@/data/learning-sync';
import { type ActiveBoost, boostCovers, boostRemainingMs, clampSeconds, pickReward } from '@/data/learning/boosts';
import { boostLabel, type PowerupMultiplier } from '@/data/learning/xp-rules';

export type PowerupSource = 'lesson' | 'quiz' | 'streak' | 'share' | 'achievement' | 'gift' | 'shop';
export type Powerup = {
  id: string;
  source: PowerupSource;
  sourceId: string;
  multiplier: Exclude<PowerupMultiplier, 1>;
  earnedAt: number;
  /** 'single' (default): multiplies the next lesson, quiz or practice. 'timed': waits until the learner
   *  starts it (activatePowerup), then multiplies everything that gives XP until it expires. */
  kind?: 'single' | 'timed';
  /** Timed boosts only; never more than MAX_POWERUP_SECONDS. */
  durationSeconds?: number;
};

// The one-hour cap and boost timing live in boosts.ts (pure, tested).
export { boostRemainingMs, describeBoost, MAX_POWERUP_SECONDS, pickReward, REWARD_POOL, type ActiveBoost } from '@/data/learning/boosts';

const STORAGE_KEY = 'grateapex_powerups';
const EMPTY: readonly Powerup[] = [];
let inventory: Powerup[] = [];
let earnedKeys = new Set<string>();
let active: ActiveBoost | null = null;
/** The last boost that was started: a quiz begun while it ran is still paid with it (boostCovers). */
let last: ActiveBoost | null = null;
let loadPromise: Promise<void> | null = null;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((listener) => listener());
}

// Timed boosts wait for the learner to press "Use now" (owner, 2026-12-30: they used to start the
// moment they were earned, so many ran out unseen). One runs at a time, never stacked or extended.
// While the app is open, the screens hear about it when the running one ends.
let endTimer: ReturnType<typeof setTimeout> | null = null;
function scheduleEnd() {
  if (endTimer) clearTimeout(endTimer);
  endTimer = null;
  const left = boostRemainingMs(active, Date.now());
  if (left <= 0) return;
  endTimer = setTimeout(() => {
    endTimer = null;
    if (boostRemainingMs(active, Date.now()) <= 0) active = null;
    notify();
  }, left + 250);
}

function ordered(items: Powerup[]) {
  return [...items].sort((a, b) => b.multiplier - a.multiplier || a.earnedAt - b.earnedAt);
}

async function save() {
  try {
    await writeLearningCache(STORAGE_KEY, JSON.stringify({ inventory, earnedKeys: [...earnedKeys], active, last }));
  } catch (error) {
    console.warn('Could not save power-ups:', error);
  }
}

async function load() {
  // AsyncStorage's web adapter touches window during static rendering.
  if (typeof window === 'undefined') return;
  const requestedUserId = await getAuthenticatedLearningUserId();
  try {
    const saved = await readLearningCache(STORAGE_KEY);
    if ((await getAuthenticatedLearningUserId()) !== requestedUserId) return;
    if (!saved) return;
    const parsed: unknown = JSON.parse(saved);
    if (!parsed || typeof parsed !== 'object') return;
    const data = parsed as { inventory?: unknown; earnedKeys?: unknown; active?: unknown; last?: unknown };
    inventory = Array.isArray(data.inventory)
      ? data.inventory.filter((item): item is Powerup => Boolean(item) && typeof item === 'object'
        && typeof (item as Powerup).id === 'string'
        && [1.5, 2, 2.5, 3].includes((item as Powerup).multiplier))
      : [];
    earnedKeys = new Set(Array.isArray(data.earnedKeys)
      ? data.earnedKeys.filter((item): item is string => typeof item === 'string')
      : inventory.map((item) => `${item.source}:${item.sourceId}`));
    // Saved timed boosts can never be longer than the cap.
    inventory = ordered(inventory.map((item) => (item.kind === 'timed' ? { ...item, durationSeconds: clampSeconds(item.durationSeconds) } : item)));
    const savedActive = data.active as ActiveBoost | null | undefined;
    active = savedActive && typeof savedActive === 'object' && boostRemainingMs(savedActive, Date.now()) > 0
      ? { ...savedActive, durationSeconds: clampSeconds(savedActive.durationSeconds) }
      : null;
    const savedLast = (data.last ?? data.active) as ActiveBoost | null | undefined;
    last = savedLast && typeof savedLast === 'object' && [1.5, 2, 2.5, 3].includes(savedLast.multiplier) ? savedLast : null;
    scheduleEnd();
    notify();
  } catch (error) {
    console.warn('Could not load power-ups:', error);
  }
}

function ensureLoaded() {
  if (!loadPromise) loadPromise = load();
  return loadPromise;
}

export function ensurePowerupsLoaded() {
  return ensureLoaded();
}

export function usePowerups(): readonly Powerup[] {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void ensureLoaded();
      return () => listeners.delete(listener);
    },
    () => inventory,
    () => EMPTY
  );
}

export async function resetPowerups() {
  await ensureLoaded();
  inventory = [];
  earnedKeys = new Set();
  active = null;
  last = null;
  await save();
  notify();
}

export async function grantPowerup(
  source: PowerupSource,
  sourceId: string,
  multiplier: Exclude<PowerupMultiplier, 1> = 1.5,
  durationSeconds?: number
) {
  await ensureLoaded();
  const key = `${source}:${sourceId}`;
  if (!sourceId || earnedKeys.has(key)) return false;
  earnedKeys.add(key);
  const item: Powerup = durationSeconds
    ? { id: key, source, sourceId, multiplier, earnedAt: Date.now(), kind: 'timed', durationSeconds: clampSeconds(durationSeconds) }
    : { id: key, source, sourceId, multiplier, earnedAt: Date.now() };
  inventory = ordered([...inventory, item]);
  await save();
  notify();
  return true;
}

/** Was this boost given before (on this device)? The shop asks about this week's. */
export const hadPowerup = (source: PowerupSource, sourceId: string) => earnedKeys.has(`${source}:${sourceId}`);

/**
 * Award one random timed boost for an achievement level. The pick is made
 * only here, once: the key (one per level) makes repeats a no-op, and the
 * saved item keeps its multiplier, so reloading never rerolls it.
 */
export async function grantAchievementBoost(levelKey: string, random: () => number = Math.random) {
  await ensureLoaded();
  if (earnedKeys.has(`achievement:${levelKey}`)) return null;
  const pick = pickReward(random);
  const granted = await grantPowerup('achievement', levelKey, pick.multiplier, pick.durationSeconds);
  return granted ? pick : null;
}

/** Start a timed boost from the inventory. One at a time: others wait (queued), so an effect is never extended. */
export async function activatePowerup(id: string): Promise<ActiveBoost> {
  await ensureLoaded();
  const now = Date.now();
  const left = boostRemainingMs(active, now);
  if (left > 0) throw new Error(`A boost is already running (${Math.ceil(left / 60000)} min left). Your other boosts stay in your inventory.`);
  const item = inventory.find((candidate) => candidate.id === id && candidate.kind === 'timed');
  if (!item) throw new Error('That boost is not in your inventory.');
  active = { id: item.id, multiplier: item.multiplier, activatedAt: now, durationSeconds: clampSeconds(item.durationSeconds), seenAt: now };
  last = active;
  inventory = inventory.filter((candidate) => candidate.id !== id);
  scheduleEnd();
  await save();
  notify();
  return active;
}

/** Takes a boost out of the inventory (to gift it to a friend). Null when it is not there. */
export async function takePowerup(id: string): Promise<Powerup | null> {
  await ensureLoaded();
  const item = inventory.find((candidate) => candidate.id === id) ?? null;
  if (!item) return null;
  inventory = inventory.filter((candidate) => candidate.id !== id);
  await save();
  notify();
  return item;
}

/** The id the gift sheet uses for the boost that is running now. */
export const RUNNING_BOOST_ID = 'running';

/** Shortest running time worth giving: less than a minute left stays with you. */
export const MIN_GIFT_SECONDS = 60;

/**
 * Takes the boost that is running now (to gift what is left of it to a friend):
 * it stops for you, and the time left travels as a timed boost. Null when none is
 * running or less than a minute is left.
 */
export async function takeRunningBoost(): Promise<Powerup | null> {
  await ensureLoaded();
  const now = Date.now();
  const left = Math.floor(boostRemainingMs(active, now) / 1000);
  if (!active || left < MIN_GIFT_SECONDS) return null;
  const item: Powerup = { id: `${active.id}:rest:${now}`, source: 'gift', sourceId: active.id, multiplier: active.multiplier, earnedAt: now, kind: 'timed', durationSeconds: clampSeconds(left) };
  active = null;
  last = null; // what is left of it is the friend's now
  scheduleEnd();
  await save();
  notify();
  return item;
}

/** The inventory, outside React (emulator checks). */
export function powerupInventory(): readonly Powerup[] {
  return inventory;
}

export function activeBoostNow(now = Date.now()): ActiveBoost | null {
  return boostRemainingMs(active, now) > 0 ? active : null;
}

export function useActiveBoost(): ActiveBoost | null {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      void ensureLoaded();
      return () => listeners.delete(listener);
    },
    () => active,
    () => null
  );
}

/**
 * How much a reward given now is multiplied by: the running timed boost's, or 1. `startedAt`: when what
 * is being paid was begun, so it still counts when the boost ended on the way (boostCovers).
 */
export async function runningMultiplier(startedAt?: number): Promise<PowerupMultiplier> {
  await ensureLoaded();
  return boostCovers(last, startedAt, Date.now()) ? last!.multiplier : 1;
}

/** " · ×2 boost" while one runs, for the line that says what was earned. */
export const boostTag = () => {
  const boost = activeBoostNow();
  return boost ? ` · ×${boost.multiplier} boost` : '';
};

/** The boost for a lesson, quiz or practice handed in now: the running one, or a single-use one, which is used up. */
export async function consumePowerup(startedAt?: number): Promise<Powerup | null> {
  await ensureLoaded();
  // A timed boost applies to everything until it expires, and to what was begun before it did.
  const now = Date.now();
  if (last && boostCovers(last, startedAt, now)) {
    if (active) active = { ...active, seenAt: now };
    last = { ...last, seenAt: now };
    await save();
    return { id: `${last.id}:active`, source: 'achievement', sourceId: last.id, multiplier: last.multiplier, earnedAt: last.activatedAt, kind: 'timed' };
  }
  if (active) {
    active = null; // expired (or the clock went back): stop applying it
    await save();
    notify();
  }
  // Otherwise the strongest single-use power-up.
  const powerup = inventory.find((item) => item.kind !== 'timed');
  if (!powerup) return null;
  inventory = inventory.filter((item) => item.id !== powerup.id);
  await save();
  notify();
  return powerup;
}

/**
 * Pays for a finished lesson, practice or round with the boost the learner has: `pay` awards the boosted
 * amount (with `boost: false`, so awardXp does not multiply it again) and says what was really paid. A
 * single-use boost comes back when that is nothing. Small rewards (a stamp, the question of the day)
 * go straight to awardXp: a running boost counts there too, but never uses up a single-use one.
 */
export async function withBoost(amount: number, pay: (boosted: number) => Promise<number>, startedAt?: number): Promise<{ xp: number; line: { label: string; amount: number } | null }> {
  const powerup = amount > 0 ? await consumePowerup(startedAt) : null;
  const boosted = Math.round(amount * (powerup?.multiplier ?? 1));
  let xp = 0;
  try {
    xp = await pay(boosted);
  } finally {
    if (powerup && xp <= 0) await returnPowerup(powerup);
  }
  return { xp, line: powerup && xp > 0 ? { label: boostLabel(powerup.multiplier), amount: boosted - amount } : null };
}

export async function returnPowerup(powerup: Powerup) {
  await ensureLoaded();
  if (powerup.id.endsWith(':active')) return; // a running boost was not used up
  if (inventory.some((item) => item.id === powerup.id)) return;
  inventory = ordered([powerup, ...inventory]);
  await save();
  notify();
}

subscribeToLearningAuthChanges(() => {
  if (endTimer) clearTimeout(endTimer);
  endTimer = null;
  inventory = [];
  earnedKeys = new Set();
  active = null;
  last = null;
  loadPromise = null;
  notify();
  void ensureLoaded();
});
