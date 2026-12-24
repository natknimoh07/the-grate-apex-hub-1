// Congratulating a friend on a major milestone (owner, 2026-12-23): a bell note for them
// (`cheer`, see data/activity-rules.ts and the rules in firestore.grate-apex.rules), and 5 XP for
// the sender as a thank-you, for the first 10 congratulations of the day. Never goes into chats.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { cheerNoteId, cheerText, CHEER_XP, CHEER_XP_PER_DAY, type CheerId, type RecentActivity } from '@/data/activity-rules';
import { sendCheerNote } from '@/data/community';
import { dayKey } from '@/data/learning/time';
import { awardXp, hasAward } from '@/data/progress';
import { auth } from '@/lib/firebase';

const SENT_KEY = 'grateapex_cheers_sent';
const DAY_KEY = 'grateapex_cheers_day';
const SENT_KEPT = 300;

let sent = new Set<string>();
let loadedFor: string | null = null;
const listeners = new Set<() => void>();
let version = 0;
const emit = () => { version += 1; listeners.forEach((listener) => listener()); };

const sentId = (friendId: string, key: string) => `${friendId}:${key}`;
const awardKey = (friendId: string, key: string) => `practice:cheer:${key}:${friendId}`;

async function load() {
  const uid = auth.currentUser?.uid ?? null;
  if (!uid || loadedFor === uid) return;
  loadedFor = uid;
  const raw = await AsyncStorage.getItem(`${SENT_KEY}:${uid}`).catch(() => null);
  try {
    const list = JSON.parse(raw ?? '[]');
    sent = new Set(Array.isArray(list) ? list.filter((value): value is string => typeof value === 'string') : []);
  } catch {
    sent = new Set();
  }
  emit();
}

/** Have I already congratulated this friend on this milestone? (this device, or the XP record on the account) */
export function hasCheered(friendId: string, key: string) {
  return sent.has(sentId(friendId, key)) || hasAward(awardKey(friendId, key));
}

/** Re-renders when a congratulation is sent; also loads what this device remembers. */
export function useCheersVersion() {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); void load(); return () => { listeners.delete(listener); }; },
    () => version,
    () => version,
  );
}

async function xpPaidToday(uid: string, today: string) {
  const raw = await AsyncStorage.getItem(`${DAY_KEY}:${uid}`).catch(() => null);
  try {
    const saved = JSON.parse(raw ?? 'null') as { day?: string; n?: number } | null;
    return saved?.day === today ? Number(saved.n) || 0 : 0;
  } catch {
    return 0;
  }
}

export type CheerResult =
  | { ok: true; xp: number }
  | { ok: false; reason: 'already' | 'failed' };

/** Sends a congratulation for `item` (a major milestone of `friendId`). */
export async function sendCheer(friendId: string, item: Pick<RecentActivity, 'k' | 't' | 'm'>, cheer: CheerId): Promise<CheerResult> {
  const uid = auth.currentUser?.uid;
  if (!uid || !item.m) return { ok: false, reason: 'failed' };
  await load();
  if (hasCheered(friendId, item.m)) return { ok: false, reason: 'already' };
  const wrote = await sendCheerNote(friendId, cheerNoteId(uid, item.m), cheerText(cheer, item)).catch(() => false);
  if (!wrote) return { ok: false, reason: 'failed' };

  sent.add(sentId(friendId, item.m));
  void AsyncStorage.setItem(`${SENT_KEY}:${uid}`, JSON.stringify([...sent].slice(-SENT_KEPT))).catch(() => undefined);

  // The thank-you XP: once per milestone per friend, for the first CHEER_XP_PER_DAY a day.
  let xp = 0;
  const today = dayKey(Date.now());
  const paid = await xpPaidToday(uid, today);
  if (paid < CHEER_XP_PER_DAY) {
    xp = await awardXp({ sourceType: 'practice', sourceId: `cheer:${item.m}:${friendId}`, amount: CHEER_XP, label: 'Congratulated a friend', countsAsActivity: false }).catch(() => 0);
    if (xp > 0) void AsyncStorage.setItem(`${DAY_KEY}:${uid}`, JSON.stringify({ day: today, n: paid + 1 })).catch(() => undefined);
  }
  emit();
  return { ok: true, xp };
}
