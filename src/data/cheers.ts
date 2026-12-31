// Congratulating a friend on a major milestone (owner, 2026-12-23): a bell note for them
// (`cheer`, see data/activity-rules.ts and the rules in firestore.grate-apex.rules), and 5 XP for
// the sender as a thank-you, for the first 10 congratulations of the day. Never goes into chats.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { cheerNoteId, cheerText, CHEER_XP, CHEER_XP_PER_DAY, type CheerId, type RecentActivity } from '@/data/activity-rules';
import { cleanWaiting, type NoteOutcome, type WaitingCheer } from '@/data/cheer-queue-rules';
import { sendCheerNote } from '@/data/community';
import { dayKey } from '@/data/learning/time';
import { awardXp, hasAward } from '@/data/progress';
import { auth } from '@/lib/firebase';

const SENT_KEY = 'grateapex_cheers_sent';
const WAITING_KEY = 'grateapex_cheers_waiting';
const DAY_KEY = 'grateapex_cheers_day';
const SENT_KEPT = 300;

let sent = new Set<string>();
let waiting: WaitingCheer[] = [];
let loadedFor: string | null = null;
const listeners = new Set<() => void>();
const emit = () => { listeners.forEach((listener) => listener()); };

const sentId = (friendId: string, key: string) => `${friendId}:${key}`;
const awardKey = (friendId: string, key: string) => `practice:cheer:${key}:${friendId}`;

let loading: Promise<void> = Promise.resolve();

/** Reads what this device remembers for the signed-in learner, once; everyone who asks waits for it. */
function load(): Promise<void> {
  const uid = auth.currentUser?.uid ?? null;
  if (!uid || loadedFor === uid) return loading;
  loadedFor = uid;
  sent = new Set();
  waiting = [];
  loading = (async () => {
    const [savedSent, savedWaiting] = await Promise.all([readList(`${SENT_KEY}:${uid}`), readList(`${WAITING_KEY}:${uid}`)]);
    if (loadedFor !== uid) return;
    sent = new Set(savedSent.filter((value): value is string => typeof value === 'string'));
    waiting = cleanWaiting(savedWaiting);
    emit();
  })();
  return loading;
}

async function readList(key: string): Promise<unknown[]> {
  try {
    const list = JSON.parse((await AsyncStorage.getItem(key)) ?? '[]');
    return Array.isArray(list) ? list : [];
  } catch {
    return [];
  }
}

function saveWaiting(uid: string) {
  void AsyncStorage.setItem(`${WAITING_KEY}:${uid}`, JSON.stringify(waiting)).catch(() => undefined);
}

/** Is my congratulation on this milestone saved here, still to be delivered? */
export function isCheerWaiting(friendId: string, key: string) {
  return waiting.some((item) => item.to === friendId && item.m === key);
}

/** Have I already congratulated this friend on this milestone? (this device, or the XP record on the account) */
export function hasCheered(friendId: string, key: string) {
  return sent.has(sentId(friendId, key)) || hasAward(awardKey(friendId, key));
}

export type CheerState = 'sent' | 'waiting' | null;

const subscribe = (listener: () => void) => { listeners.add(listener); void load(); return () => { listeners.delete(listener); }; };

/**
 * Whether this milestone is already congratulated, re-rendering when that changes. The answer itself is
 * what React watches: with the React compiler, a value read on the side stays as it was first seen.
 */
export function useCheerState(friendId: string, key: string): CheerState {
  const read = (): CheerState => (hasCheered(friendId, key) ? 'sent' : isCheerWaiting(friendId, key) ? 'waiting' : null);
  return useSyncExternalStore(subscribe, read, read);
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
  | { ok: true; xp: number; waiting?: boolean }
  | { ok: false; reason: 'already' | 'failed' };

/**
 * Sends a congratulation for `item` (a major milestone of `friendId`). When it can't be delivered just
 * now it is kept and sent by itself later (`deliverWaitingCheers`), and `waiting` is true.
 */
export async function sendCheer(friendId: string, item: Pick<RecentActivity, 'k' | 't' | 'm'>, cheer: CheerId): Promise<CheerResult> {
  const uid = auth.currentUser?.uid;
  if (!uid || !item.m) return { ok: false, reason: 'failed' };
  await load();
  if (hasCheered(friendId, item.m) || isCheerWaiting(friendId, item.m)) return { ok: false, reason: 'already' };
  const entry: WaitingCheer = { to: friendId, m: item.m, k: item.k, t: item.t, cheer, at: Date.now() };
  const outcome = await deliver(uid, entry);
  if (auth.currentUser?.uid !== uid) return { ok: false, reason: 'failed' };
  if (outcome === 'refused') return { ok: false, reason: 'failed' };
  if (outcome === 'later') {
    waiting = cleanWaiting([...waiting, entry]);
    saveWaiting(uid);
    emit();
    return { ok: true, xp: 0, waiting: true };
  }
  return { ok: true, xp: await settle(uid, entry) };
}

const deliver = (uid: string, item: WaitingCheer) =>
  sendCheerNote(item.to, cheerNoteId(uid, item.m), cheerText(item.cheer, item)).catch((): NoteOutcome => 'later');

/** After delivery: remember it, and pay the thank-you XP (once per milestone per friend, the first CHEER_XP_PER_DAY a day). */
async function settle(uid: string, item: WaitingCheer): Promise<number> {
  sent.add(sentId(item.to, item.m));
  emit(); // "Congratulated" at once; the XP follows
  void AsyncStorage.setItem(`${SENT_KEY}:${uid}`, JSON.stringify([...sent].slice(-SENT_KEPT))).catch(() => undefined);
  let xp = 0;
  const today = dayKey(Date.now());
  const paid = await xpPaidToday(uid, today);
  if (paid < CHEER_XP_PER_DAY) {
    xp = await awardXp({ sourceType: 'practice', sourceId: `cheer:${item.m}:${item.to}`, amount: CHEER_XP, label: 'Congratulated a friend', countsAsActivity: false }).catch(() => 0);
    if (xp > 0) await AsyncStorage.setItem(`${DAY_KEY}:${uid}`, JSON.stringify({ day: today, n: paid + 1 })).catch(() => undefined);
  }
  return xp;
}

let delivering = false;

/**
 * Sends the congratulations that are waiting, one at a time; stops at the first that still can't go.
 * Called at sign-in, on returning to the app and every 15 minutes (components/coin-gift-sync.tsx).
 * With nothing waiting it asks the server nothing.
 */
export async function deliverWaitingCheers(): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid || delivering) return;
  delivering = true;
  try {
    await load();
    for (const item of [...waiting]) {
      const outcome = await deliver(uid, item);
      if (outcome === 'later' || auth.currentUser?.uid !== uid) return;
      waiting = waiting.filter((other) => other.to !== item.to || other.m !== item.m);
      saveWaiting(uid);
      if (outcome === 'refused') emit();
      else await settle(uid, item);
    }
  } finally {
    delivering = false;
  }
}
