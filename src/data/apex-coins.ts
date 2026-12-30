import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, doc, getDoc, getDocs, limit, query, runTransaction, serverTimestamp, type Transaction, where } from 'firebase/firestore';

import { auth, db } from '@/lib/firebase';
import { canRestore, RESTORE_COST } from '@/data/learning/streak-rules';
import { BAG_COINS, type BagStep, QUEST_COINS } from '@/data/learning/quest-rules';
import { dayKey } from '@/data/learning/time';
import { serverReward } from '@/data/app-data-failover';
import { restoreLostStreak, streakProtection } from '@/data/progress';
import { announceGift } from '@/lib/web-push';

export type ApexCoinReward = 'apex_challenge' | 'topic_completion';

/** Coins for each lesson completed the first time (owner, 2026-10-25). */
export const LESSON_COINS = 10;

// ─── The coin log ──────────────────────────────────────────────────────
// Every coin that comes in is written with an entry in users/{uid}/coinLog/{kind}_{ref},
// in the same transaction. The rules (firestore.grate-apex.rules → coinLog) let the balance go up
// only by a logged amount, once per entry, and only for something real: a lesson
// completed (+10), an Apex Challenge played (+10), a topic finished (+5), a daily quest
// finished (+5, once per quest per day), the doctor's bag, the weekly quest with a friend, a friend's
// gift claimed, or a refund of an earlier payment. Spending writes a 'spend' entry, so
// a refund can only give back what was really paid. Until those rules are published the
// old rules refuse coinLog, so each step falls back to the plain balance update.
type CoinKind = 'lesson' | 'apex' | 'topic' | 'quest' | 'bag' | 'gift' | 'refund' | 'spend';

// ─── "+10 Apex Coins" ──────────────────────────────────────────────────
// Coins earned (lessons, Apex Challenges, topics) are announced here; the floating
// pill in components/coin-gain-float.tsx shows them. Gifts have their own sheet.
export type CoinGain = { amount: number; label: string };
const gainListeners = new Set<(gain: CoinGain) => void>();
export function onCoinsGained(listener: (gain: CoinGain) => void) {
  gainListeners.add(listener);
  return () => { gainListeners.delete(listener); };
}
function announceGain(gain: CoinGain) {
  gainListeners.forEach((listener) => listener(gain));
}
const GAIN_LABEL: Partial<Record<CoinKind, string>> = { lesson: 'Lesson completed', apex: 'Apex Challenge', topic: 'Topic finished', quest: 'Quest completed' };
const isRefused = (error: unknown) => (error as { code?: string })?.code === 'permission-denied';

/**
 * Adds `amount` coins, logged as `{kind}_{ref}`. Nothing happens when that entry is
 * already there (a reward is never paid twice). `extra` adds writes to the same step.
 * Returns the new balance, or null when nothing was added.
 */
async function credit(kind: CoinKind, ref: string, amount: number, extra?: (tx: Transaction, uid: string) => void, quiet = false): Promise<number | null> {
  const balance = await creditOnce(kind, ref, amount, extra);
  const label = GAIN_LABEL[kind];
  if (balance !== null && label && !quiet) announceGain({ amount, label });
  return balance;
}

// Coins that are earned are paid by the server, which checks that the lesson, topic, challenge or quest is
// real and holds each kind to a daily limit (server/coin-bank.mjs, 2026-12-24).
const EARNED: readonly CoinKind[] = ['lesson', 'apex', 'topic', 'quest', 'bag'];
const SERVER_SAID_NO = ['unknown', 'not-yet', 'daily-limit'];
const refusal = (error: unknown) => String((error as { code?: unknown })?.code ?? '');

/** The new balance, null when it was paid before, undefined when the server can't be asked (a local preview, no connection). */
async function earnThroughServer(kind: CoinKind, ref: string): Promise<number | null | undefined> {
  try {
    const data = await serverReward('coin-earn', { kind, ref });
    return typeof data.balance === 'number' ? data.balance : null;
  } catch (error) {
    if (SERVER_SAID_NO.includes(refusal(error))) throw error;
    return undefined;
  }
}

async function creditOnce(kind: CoinKind, ref: string, amount: number, extra?: (tx: Transaction, uid: string) => void): Promise<number | null> {
  const user = auth.currentUser;
  if (!user) return null;
  if (EARNED.includes(kind)) {
    const paid = await earnThroughServer(kind, ref);
    if (paid !== undefined) return paid;
  }
  const entry = `${kind}_${ref}`;
  const userRef = doc(db, 'users', user.uid);
  const logRef = doc(db, 'users', user.uid, 'coinLog', entry);
  try {
    return await runTransaction(db, async (tx) => {
      const [log, snap] = await Promise.all([tx.get(logRef), tx.get(userRef)]);
      if (log.exists()) return null;
      extra?.(tx, user.uid);
      const balance = coinsOf(snap.data()) + amount;
      tx.set(logRef, { kind, amount, ref, at: serverTimestamp() });
      tx.update(userRef, { coins: balance, coinEntry: entry });
      return balance;
    });
  } catch (error) {
    if (!isRefused(error)) throw error;
    // The coinLog rules are not published yet: the plain update the old rules allow.
    return runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      extra?.(tx, user.uid);
      const balance = coinsOf(snap.data()) + amount;
      tx.update(userRef, { coins: balance });
      return balance;
    });
  }
}

/** +5 Apex Coins for finishing one of today's quests, once per quest per day (the coin log entry is quest_<day>_<quest>). */
export async function awardQuestCoins(day: string, quest: string): Promise<number | null> {
  return credit('quest', `${day}_${quest}`, QUEST_COINS);
}

/** The coins in the doctor's bag, paid when it is opened (the coin log entry is bag_<day>_<3|5>). The pop-up says how many. */
export async function awardBagCoins(day: string, step: BagStep): Promise<number | null> {
  return credit('bag', `${day}_${step}`, BAG_COINS[step], undefined, true);
}

/**
 * The balance on a users document. Early accounts kept it as `apexCoins`; every
 * write now goes to `coins`, so the balance shown is always the one that can be spent.
 */
export function coinsOf(data: Record<string, unknown> | undefined): number {
  const value = Number(data?.coins ?? data?.apexCoins ?? 0);
  return Number.isFinite(value) ? Math.max(0, Math.floor(value)) : 0;
}

export async function readApexCoinBalance(): Promise<number> {
  const user = auth.currentUser;
  if (!user) return 0;
  try {
    const snap = await getDoc(doc(db, 'users', user.uid));
    return coinsOf(snap.data());
  } catch {
    return 0;
  }
}

/** Largest single gift (the rules allow up to 1,000). */
export const MAX_COIN_GIFT = 1000;

/**
 * Gives Apex Coins to a friend (coins only — XP is never transferable).
 * One transaction takes the coins from the sender and records the gift in
 * coinTransfers; the friend's app adds them to their balance when it next
 * runs (claimIncomingCoins). If the gift can't be recorded, nothing is taken.
 */
export async function sendApexCoins(recipientId: string, amount: number): Promise<number> {
  if (!recipientId) throw new Error('Choose a friend first.');
  if (!Number.isSafeInteger(amount) || amount < 1) throw new Error('Enter a whole number greater than zero.');
  if (amount > MAX_COIN_GIFT) throw new Error(`You can send up to ${MAX_COIN_GIFT.toLocaleString()} coins at a time.`);
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in to send coins.');
  if (recipientId === user.uid) throw new Error('Choose a friend, not yourself.');

  const userRef = doc(db, 'users', user.uid);
  const giftRef = doc(collection(db, 'coinTransfers'));
  try {
    const balance = await runTransaction(db, async (tx) => {
      const snap = await tx.get(userRef);
      const current = coinsOf(snap.data());
      if (current < amount) throw new Error('Insufficient coins.');
      // coinEntry names the gift this payment is for: the rules allow one gift per payment.
      tx.update(userRef, { coins: current - amount, coinEntry: `sent_${giftRef.id}` });
      tx.set(giftRef, { from: user.uid, to: recipientId, amount, status: 'pending', createdAt: serverTimestamp() });
      return current - amount;
    });
    void announceGift('coins', giftRef.id, recipientId);
    return balance;
  } catch (error) {
    if ((error as { code?: string })?.code === 'permission-denied') {
      throw new Error('Coin gifts are not switched on yet. Your coins were not taken.');
    }
    throw error;
  }
}

/**
 * Adds every waiting gift for the signed-in learner to their balance, each in
 * one transaction (the gift is marked claimed in the same step, so it can
 * never be counted twice). Returns the coins received.
 */
export async function claimIncomingCoins(onGift?: (gift: { from: string; amount: number }) => void): Promise<number> {
  const user = auth.currentUser;
  if (!user) return 0;
  let received = 0;
  try {
    const waiting = await getDocs(query(collection(db, 'coinTransfers'), where('to', '==', user.uid), where('status', '==', 'pending'), limit(25)));
    const userRef = doc(db, 'users', user.uid);
    for (const gift of waiting.docs) {
      const data = gift.data();
      if (data.status !== 'pending' || data.to !== user.uid) continue;
      const value = Number(data.amount);
      // Logged as gift_<id>: the rules check the gift is this learner's, pending, claimed in the
      // same step, and for exactly this amount.
      const added = await credit('gift', gift.id, value, (tx) => tx.update(gift.ref, { status: 'claimed', claimedAt: serverTimestamp() }));
      const amount = added === null ? 0 : value;
      received += amount;
      if (amount > 0) onGift?.({ from: String(gift.data().from ?? ''), amount });
    }
  } catch {
    // Not switched on yet, or offline: gifts stay waiting and are claimed later.
  }
  return received;
}

/** Apex Challenge (+10, ref: the attempt id) or a finished topic (+5, ref: the topic id). Once each. */
export async function awardApexCoins(reward: ApexCoinReward, sourceId: string): Promise<number | null> {
  return reward === 'apex_challenge' ? credit('apex', sourceId, 10) : credit('topic', sourceId, 5);
}

/**
 * +10 coins the first time a lesson is completed. The lesson's completion record is
 * written in the same step (the rules check it), so the reward never waits for the
 * background save of the learner's progress.
 */
export async function awardLessonCoins(lessonId: string, xp: number, completedAt: number, quiet = false): Promise<number | null> {
  return credit('lesson', lessonId, LESSON_COINS, (tx, uid) => {
    tx.set(doc(db, 'progress', uid, 'completions', lessonId), {
      lessonId,
      completedAt: Math.round(completedAt),
      xp: Math.max(0, Math.min(1000, Math.round(xp))),
      savedAt: serverTimestamp(),
    });
  }, quiet);
}

// ─── Coins for lessons that never paid ─────────────────────────────────
// Coins started on 2026-10-25, so lessons finished before then paid nothing, and a
// reward that failed (offline, or the day's free reads used up) was never tried again.
// Once per sign-in this pays the 10 coins for every completed lesson without a coin
// entry (each still checked by the rules, and never twice). The lessons already
// settled are remembered on the device, so later checks cost no reads.
const SETTLED_KEY = (uid: string) => `grateapex_lesson_coins:${uid}`;
const LESSON_ID = /^[a-z0-9-]{1,120}$/; // what the completions rule accepts
const CATCH_UP_MAX = 200;

export async function catchUpLessonCoins(lessons: readonly { id: string; xp: number; completedAt: number }[]): Promise<{ lessons: number; coins: number }> {
  const user = auth.currentUser;
  const none = { lessons: 0, coins: 0 };
  if (!user) return none;
  const settled = new Set<string>(JSON.parse((await AsyncStorage.getItem(SETTLED_KEY(user.uid)).catch(() => null)) ?? '[]') as string[]);
  // The server did not know the sign language lessons on their first day (2026-12-24):
  // any it refused then are asked for once more.
  if (!settled.has('gsl-recheck')) {
    for (const id of [...settled]) if (id.startsWith('gsl-')) settled.delete(id);
    settled.add('gsl-recheck');
  }
  const todo = lessons.filter((lesson) => LESSON_ID.test(lesson.id) && !settled.has(lesson.id));
  if (!todo.length) return none;
  // The lessons already paid (one read per entry, once per device).
  const paid = await getDocs(query(collection(db, 'users', user.uid, 'coinLog'), where('kind', '==', 'lesson')));
  paid.forEach((entry) => { const ref = entry.data().ref; if (typeof ref === 'string') settled.add(ref); });
  let count = 0;
  // One at a time: every payment changes the same balance.
  for (const lesson of todo.slice(0, CATCH_UP_MAX)) {
    if (settled.has(lesson.id)) continue;
    if (auth.currentUser?.uid !== user.uid) break;
    try {
      const balance = await awardLessonCoins(lesson.id, lesson.xp, lesson.completedAt, true);
      if (balance !== null) count += 1;
      settled.add(lesson.id);
    } catch (error) {
      if (refusal(error) === 'unknown') { settled.add(lesson.id); continue; } // a lesson that is no longer in the app
      console.warn('Could not add coins for an earlier lesson:', error);
      break; // offline or refused: the rest are tried at the next sign-in
    }
  }
  await AsyncStorage.setItem(SETTLED_KEY(user.uid), JSON.stringify([...settled])).catch(() => {});
  if (count) announceGain({ amount: count * LESSON_COINS, label: `For ${count} lesson${count === 1 ? '' : 's'} you completed earlier` });
  return { lessons: count, coins: count * LESSON_COINS };
}

/** A coin payment: its id, so it can be refunded if the paid action fails. */
export type CoinPayment = { balance: number; ref: string };

/**
 * Takes `amount` coins in one transaction; refuses (nothing taken) when the balance is too low.
 * `once` names something that can be bought only once (this week's boost): its log entry is written
 * once, so it can't be paid for again, on this device or another.
 */
export async function spendApexCoins(amount: number, once?: { ref: string; already: string }): Promise<CoinPayment> {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in to use Apex Coins.');
  const userRef = doc(db, 'users', user.uid);
  const ref = once?.ref ?? `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
  const pay = (logged: boolean) => runTransaction(db, async (tx) => {
    const snap = await tx.get(userRef);
    if (once && (await tx.get(doc(db, 'users', user.uid, 'coinLog', `spend_${ref}`))).exists()) throw new Error(once.already);
    const current = coinsOf(snap.data());
    if (current < amount) throw new Error(`You need ${amount} Apex Coins for this. You have ${current}.`);
    if (logged) tx.set(doc(db, 'users', user.uid, 'coinLog', `spend_${ref}`), { kind: 'spend', amount, ref, at: serverTimestamp() });
    // coinEntry names this payment, so the rules can tie one payment to one log entry.
    tx.update(userRef, { coins: current - amount, ...(logged ? { coinEntry: `spend_${ref}` } : {}) });
    return { balance: current - amount, ref };
  });
  try {
    return await pay(true);
  } catch (error) {
    if (!isRefused(error) || once) throw error;
    return pay(false); // coinLog rules not published yet
  }
}

/** Gives a payment back (when the paid action could not be completed). */
export async function refundApexCoins(payment: CoinPayment, amount: number) {
  await credit('refund', payment.ref, amount).catch(() => undefined);
}

/**
 * Restores the learner's lost streak for RESTORE_COST coins (data/learning/streak-rules.ts).
 * The coins are taken first; if the streak can't be restored they are given back.
 */
export async function restoreStreakWithCoins(at = Date.now()) {
  const today = dayKey(at);
  if (!canRestore(streakProtection(at).lost, today)) throw new Error('There is no lost streak to restore right now.');
  const payment = await spendApexCoins(RESTORE_COST);
  try {
    const streak = await restoreLostStreak(at);
    return { balance: payment.balance, streak };
  } catch (error) {
    await refundApexCoins(payment, RESTORE_COST);
    throw error;
  }
}
