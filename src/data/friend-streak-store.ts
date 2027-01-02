// Friend streaks, loaded and protected (rules: data/friend-streaks.ts).
//
//   load     also how close the two are (data/besties-rules.ts), from the same messages:
//            the chat's recent messages (newest STREAK_WINDOW_DAYS days) plus the
//            days already covered by a freeze or restore, saved for both
//            friends in friendStreaks/{chatId} (chat id = the two uids, sorted).
//   protect  covers the missed days of a recently ended streak, paid with the
//            learner's own streak freezes (one per day) or RESTORE_COST coins.
import { arrayUnion, collection, doc, getDoc, getDocs, orderBy, query, serverTimestamp, setDoc, Timestamp, where } from 'firebase/firestore';

import { isChatOutage } from '@/data/chat-problems';
import { refundApexCoins, spendApexCoins } from '@/data/apex-coins';
import { type Closeness, closenessOf } from '@/data/besties-rules';
import { friendStreakStatus, type FriendStreakStatus } from '@/data/friend-streaks';
import { keepsStreak } from '@/data/note-share-rules';
import { RESTORE_COST } from '@/data/learning/streak-rules';
import { spendStreakFreezes, streakProtection } from '@/data/progress';
import { chatCopyFinished, chatDb, chatReady } from '@/data/chat-home';
import { FULL_READ_EVERY_MS, type KeptChat, packChat, STREAK_WINDOW_DAYS, type StreakMessage, trimForStreak, unpackChat } from '@/data/friend-streak-saving';
import { readLearningCache, writeLearningCache } from '@/data/learning-sync';
import { auth } from '@/lib/firebase';

const CACHE_MS = 5 * 60_000;

export const friendChatId = (a: string, b: string) => [a, b].sort().join('_');

/** The streak, and how close the two are, from the same read. */
export type FriendBond = FriendStreakStatus & { closeness: Closeness };

const cache = new Map<string, { at: number; status: FriendBond }>();

// The chat's streak-relevant messages already read, so a reload asks Firebase
// only for messages newer than the last one seen (the free plan counts every
// document read; re-reading 400 days of messages each time added up fast).
// Also kept on the device (data/friend-streak-saving.ts), so this holds after the
// app is closed; before 2026-12-30 every opening read all of them again.
const seenMessages = new Map<string, KeptChat>();
const listeners = new Set<(chatId: string) => void>();
const savedKey = (chatId: string) => `grateapex_friend_chat:${chatId}`;

async function keptChat(chatId: string, me: string, friendId: string): Promise<KeptChat | null> {
  const known = seenMessages.get(chatId);
  if (known) return known;
  const saved = unpackChat(await readLearningCache(savedKey(chatId)).catch(() => null), me, friendId);
  if (saved) seenMessages.set(chatId, saved);
  return saved;
}

/** Called when a friend streak changes (sent message, freeze used), so screens can reload. */
export function onFriendStreaksChanged(listener: (chatId: string) => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function forgetFriendStreak(chatId: string) {
  cache.delete(chatId);
  listeners.forEach((listener) => listener(chatId));
}

/** Null when it could not be read. */
async function coveredDays(chatId: string): Promise<string[] | null> {
  try {
    await chatReady();
    const snap = await getDoc(doc(chatDb, 'friendStreaks', chatId));
    if (!snap.exists() && snap.metadata.fromCache) return null;
    const list = snap.data()?.covered;
    return Array.isArray(list) ? list.filter((day): day is string => typeof day === 'string') : [];
  } catch {
    return null; // rules not deployed yet, or offline
  }
}

/** The streak between me and a friend (cached for a few minutes; `fresh` reloads it). */
export async function loadFriendStreak(friendId: string, options: { fresh?: boolean } = {}): Promise<FriendBond | null> {
  const me = auth.currentUser?.uid;
  if (!me || !friendId || friendId === me) return null;
  const chatId = friendChatId(me, friendId);
  const hit = cache.get(chatId);
  if (hit && !options.fresh && Date.now() - hit.at < CACHE_MS) return hit.status;
  try {
    const now = Date.now();
    const kept = await keptChat(chatId, me, friendId);
    const whole = !kept || now - kept.fullAt > FULL_READ_EVERY_MS;
    const messagesSince = whole
      ? where('createdAt', '>=', Timestamp.fromMillis(now - STREAK_WINDOW_DAYS * 86_400_000))
      : where('createdAt', '>', Timestamp.fromMillis(kept.newest));
    const [snap, coveredNow] = await Promise.all([
      chatReady().then(() => getDocs(query(collection(chatDb, 'chats', chatId, 'messages'), messagesSince, orderBy('createdAt', 'asc')))).catch((error) => {
        if (!isChatOutage(error)) throw error;
        return null;
      }),
      coveredDays(chatId),
    ]);
    // Answered from this device's copy only: some messages may be missing, so nothing is saved from it.
    const answered = snap !== null && !snap.metadata.fromCache;
    if (!answered && !kept) return null;
    let newest = whole && answered ? 0 : kept?.newest ?? 0;
    const fresh = (snap?.docs ?? []).flatMap((item): StreakMessage[] => {
      const d = item.data();
      if (!d.createdAt?.toMillis) return []; // still being sent: counted on the next load
      const at = d.createdAt.toMillis() as number;
      newest = Math.max(newest, at);
      return [{ sender_id: String(d.from ?? ''), created_at: new Date(at).toISOString(), stump: keepsStreak(d.share), answer: d.share?.kind === 'stumpAnswer' }];
    });
    const covered = coveredNow ?? kept?.covered ?? [];
    const messages = trimForStreak(whole && answered ? fresh : [...(kept?.messages ?? []), ...fresh], now);
    const status = { ...friendStreakStatus(messages, me, friendId, now, covered), closeness: closenessOf(messages, me, friendId, now) };
    if (!answered) return status;
    const next: KeptChat = { messages, newest, fullAt: whole ? now : kept.fullAt, covered };
    seenMessages.set(chatId, next);
    // Not while older chats are still being copied over: those messages are older than `newest`.
    if (chatCopyFinished() && (whole || fresh.length || covered.length !== kept.covered.length)) {
      void writeLearningCache(savedKey(chatId), packChat(next, me)).catch(() => undefined);
    }
    cache.set(chatId, { at: now, status });
    return status;
  } catch {
    return null; // no chat yet, or offline
  }
}

/** Covers the missed days of a recently ended friend streak. Returns the restored streak. */
export async function protectFriendStreak(friendId: string, method: 'freeze' | 'coins'): Promise<number> {
  const me = auth.currentUser?.uid;
  if (!me) throw new Error('Sign in first.');
  const status = await loadFriendStreak(friendId, { fresh: true });
  if (!status?.lost) throw new Error('There is no ended streak to restore with this friend.');
  const chatId = friendChatId(me, friendId);
  const days = status.lost.missed;

  if (method === 'freeze') {
    // Check first, save the covered days, then spend: a failed save costs nothing.
    if (streakProtection().freezes < days.length) throw new Error(`You need ${days.length} streak freeze${days.length === 1 ? '' : 's'} for this. You have ${streakProtection().freezes}.`);
  }
  const payment = method === 'coins' ? await spendApexCoins(RESTORE_COST) : null;
  try {
    await chatReady();
    await setDoc(doc(chatDb, 'friendStreaks', chatId), { covered: arrayUnion(...days), updatedAt: serverTimestamp() }, { merge: true });
  } catch (error) {
    if (payment) await refundApexCoins(payment, RESTORE_COST);
    if ((error as { code?: string })?.code === 'permission-denied') throw new Error('Friend streak restores are not switched on yet. Nothing was spent.');
    throw error;
  }
  if (method === 'freeze') await spendStreakFreezes(days.length);
  forgetFriendStreak(chatId);
  const after = await loadFriendStreak(friendId, { fresh: true });
  return after?.streak ?? status.lost.streak;
}
