// Friend streaks shown beside people, like Snapchat (owner, 2026-10-31): in the chats
// list and in "Stamp a friend". Each streak is loaded by friend-streak-store (reads
// only messages newer than the last load); the last value seen is kept on the device,
// so the badges show at once and only the first few friends are refreshed each time.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useSyncExternalStore } from 'react';

import { badgesToRefresh } from '@/data/friend-streak-saving';
import { loadFriendStreak, onFriendStreaksChanged } from '@/data/friend-streak-store';
import { auth } from '@/lib/firebase';

import type { BestieLevelId } from '@/data/bestie-art';

export type StreakBadge = { streak: number; atRisk: boolean; at: number; /** Friendship level and points (data/besties-rules.ts). */ level?: BestieLevelId | null; points?: number };

const KEY = 'grateapex_friend_streak_badges';
const FRESH_MS = 10 * 60_000;
let badges: Record<string, StreakBadge> = {};
let loadedFor: string | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

async function loadSaved() {
  const uid = auth.currentUser?.uid ?? null;
  if (!uid || loadedFor === uid) return;
  loadedFor = uid;
  badges = {};
  asked.clear();
  changed.clear();
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(`${KEY}:${uid}`)) ?? '{}') as Record<string, StreakBadge>;
    if (auth.currentUser?.uid === uid && saved && typeof saved === 'object') badges = { ...saved, ...badges };
  } catch {
    // nothing saved yet
  }
  emit();
}

function save() {
  const uid = auth.currentUser?.uid;
  if (uid) void AsyncStorage.setItem(`${KEY}:${uid}`, JSON.stringify(badges)).catch(() => {});
}

// When each badge was last asked for (also when it failed), and whose streak just changed.
const asked = new Map<string, number>();
const changed = new Set<string>();
/** Loads the streaks of these friends, one at a time: at most `limit` every 10 minutes, longest unseen first. */
async function refresh(friendIds: readonly string[], limit: number) {
  await loadSaved();
  const now = Date.now();
  const lastLook = (id: string) => Math.max(badges[id]?.at ?? 0, asked.get(id) ?? 0);
  const next = badgesToRefresh(friendIds, lastLook, changed, now, FRESH_MS, limit);
  for (const id of next) { asked.set(id, now); changed.delete(id); }
  for (const id of next) {
    const status = await loadFriendStreak(id);
    if (!status) continue;
    badges = { ...badges, [id]: { streak: status.streak, atRisk: status.atRisk, level: status.closeness.level?.id ?? null, points: status.closeness.points, at: Date.now() } };
    emit();
  }
  if (next.length) save();
}

let watching = false;
function watch() {
  if (watching) return;
  watching = true;
  // A stamp sent (or a freeze used) changes one streak: that friend's is loaded again.
  onFriendStreaksChanged((chatId) => {
    const me = auth.currentUser?.uid;
    const id = me ? chatId.split('_').find((uid) => uid !== me) : undefined;
    if (!id) return;
    changed.add(id);
    badges = { ...badges };
    emit();
  });
}

/**
 * The streak badges of these friends. At most `refreshLimit` are loaded again
 * every 10 minutes (each load reads that chat's new messages).
 */
export function useFriendStreakBadges(friendIds: readonly string[], refreshLimit = 12): Record<string, StreakBadge> {
  const value = useSyncExternalStore(
    (listener) => { watch(); listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => badges,
    () => badges,
  );
  const key = friendIds.join(',');
  // Again after every change: only stale badges are loaded, so this is cheap.
  useEffect(() => {
    if (!friendIds.length) return;
    void refresh(friendIds, refreshLimit).catch(() => undefined);
    // `key` stands for the list of friends.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, refreshLimit, value]);
  return value;
}
