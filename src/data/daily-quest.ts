// The daily quest's ticks are saved on this device for quick offline display and
// in the learner's account so they follow the learner to another device.
import { doc, getDoc, getDocFromServer, runTransaction, serverTimestamp } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { awardBagCoins, awardQuestCoins } from '@/data/apex-coins';
import { BAG_COINS, BAG_STEPS, type BagStep, bagState, isBagStep, isQuestId, QUEST_ALL_XP, QUEST_IDS, type QuestGoals, type QuestId, questSetFor } from '@/data/learning/quest-rules';
import { localDay } from '@/data/learning/weakest';
import { getAuthenticatedLearningUserId, readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { noteBadgeQuests } from '@/data/monthly-badge';
import { awardXp } from '@/data/progress';
import { dropMoment, offerMoment } from '@/data/reward-moments';
import { db } from '@/lib/firebase';

// ── Daily quest marks ───────────────────────────────────────────────

// `daily` and `label` (and the old `study`) live in the account's dailyQuests record, whose shape the
// published rules fix; every quest's tick, today's five and the weakest-20 count are also kept in
// progress/{uid}.synced.quests, which the reminder server reads to skip what is already done.
export type QuestMarks = Record<QuestId, boolean> & {
  day: string;
  study: boolean;
  /** Today's five quests, fixed when the day's first screen worked them out (null until then). */
  set: QuestId[] | null;
  /** What today's personal quests ask for ("8 in a row"), fixed with the five. */
  goals: QuestGoals | null;
  /** Openings of the doctor's bag used today (3, 5). */
  bag: BagStep[];
  /** How many weakest questions the learner had when last looked at (null when not known). */
  weakestLeft: number | null;
};
const QUESTS_SYNCED = 'quests';
export type SyncedQuests = { day: string; done: QuestId[]; set: QuestId[] | null; goals?: QuestGoals | null; bag?: number[]; weakestLeft: number | null };
const QUEST_KEY = 'grateapex_daily_quest';
/** How long finishing the Daily 10 waits for the server before it asks the learner to try again. */
const DAILY_CLAIM_WAIT_MS = 12_000;
const fresh = (): QuestMarks => ({ ...(Object.fromEntries(QUEST_IDS.map((id) => [id, false])) as Record<QuestId, boolean>), day: localDay(), study: false, set: null, goals: null, bag: [], weakestLeft: null });
let marks: QuestMarks | null = null;
let loadedForUser: string | null | undefined;
let loading: Promise<void> | undefined;
const listeners = new Set<() => void>();

function current(): QuestMarks {
  if (!marks || marks.day !== localDay()) marks = fresh();
  return marks;
}

function notify() {
  listeners.forEach((listener) => listener());
}

function mergeMarks(value: Partial<QuestMarks>) {
  if (value.day !== localDay()) return;
  const now = current();
  const set = Array.isArray(value.set) ? value.set.filter(isQuestId) : null;
  const firstSet = now.set ?? (set && set.length > 0 ? set : null);
  marks = {
    ...now,
    ...(Object.fromEntries(QUEST_IDS.map((id) => [id, now[id] || value[id] === true])) as Record<QuestId, boolean>),
    study: now.study || value.study === true,
    // The first set made for the day (here or on another device) stays, with what it asked for.
    set: firstSet,
    goals: now.set ? now.goals : (firstSet && value.goals) || now.goals,
    bag: [...new Set([...now.bag, ...(Array.isArray(value.bag) ? value.bag.filter(isBagStep) : [])])],
    weakestLeft: typeof value.weakestLeft === 'number' ? value.weakestLeft : now.weakestLeft,
  };
}

/** Which quests are ticked, as a list. */
export const doneQuests = (value: QuestMarks): QuestId[] => QUEST_IDS.filter((id) => value[id]);

/** The account's copy: every tick, today's five and the weakest count (see the reminder server). */
function saveQuestsToAccount() {
  const now = current();
  saveSynced(QUESTS_SYNCED, { day: now.day, done: doneQuests(now), set: now.set, goals: now.goals, bag: now.bag, weakestLeft: now.weakestLeft } satisfies SyncedQuests);
}

async function saveQuestsLocally() {
  await writeLearningCache(QUEST_KEY, JSON.stringify(current())).catch(() => undefined);
}

/** How many of today's five are done. */
const doneInSet = (value: QuestMarks) => (value.set ?? []).filter((id) => value[id]).length;

const bagMoment = (day: string, step: BagStep) => `bag:${day}:${step}`;
const coinsPaid = new Map<string, Promise<unknown>>();
/**
 * Pays what today's quests have earned: 5 coins for every finished one of the five, then the bag that was
 * opened (the server pays the bag only once those quests are paid). Each is paid once; the coin log says so,
 * and anything that could not be paid now is tried again at the next start.
 */
async function payQuestCoins() {
  const now = current();
  if (!now.set) return;
  const count = doneInSet(now);
  void noteBadgeQuests(now.day, count).catch(() => undefined);
  const { ready } = bagState(count, now.bag);
  if (ready) offerMoment({ kind: 'bag', id: bagMoment(now.day, ready), step: ready });
  // A payment already on its way is waited for, so the bag never reaches the server before its quests.
  const once = (key: string, pay: () => Promise<unknown>) => {
    if (!coinsPaid.has(key)) coinsPaid.set(key, pay().catch(() => coinsPaid.delete(key)));
    return coinsPaid.get(key);
  };
  await Promise.all(now.set.filter((id) => now[id]).map((id) => once(`${now.day}_${id}`, () => awardQuestCoins(now.day, id))));
  for (const step of now.bag) await once(`${now.day}_bag${step}`, () => awardBagCoins(now.day, step));
}

/** A bag that was ready and never opened is not lost: its coins are added the next time the app starts. */
async function payForgottenBag(saved: Partial<QuestMarks>) {
  if (!saved.day || saved.day >= localDay() || !Array.isArray(saved.set)) return;
  const old = { ...fresh(), ...saved, set: saved.set.filter(isQuestId) } as QuestMarks;
  const opened = Array.isArray(saved.bag) ? saved.bag : [];
  for (const step of BAG_STEPS) if (doneInSet(old) >= step && !opened.includes(step)) await awardBagCoins(saved.day, step).catch(() => undefined);
}

/** Opens the doctor's bag: coins, and at all five quests the day's XP. Says what was inside, or null when it is not ready. */
export async function openBag(step: BagStep): Promise<{ coins: number; xp: number } | null> {
  await load();
  const now = current();
  if (now.bag.includes(step) || doneInSet(now) < step) return null;
  marks = { ...now, bag: [...now.bag, step] };
  notify();
  dropMoment(bagMoment(now.day, step));
  await saveQuestsLocally();
  saveQuestsToAccount();
  void payQuestCoins();
  const xp = step === 5 ? await awardXp({ sourceType: 'practice', sourceId: questAwardId(now.day), amount: QUEST_ALL_XP, label: 'Daily quest' }) : 0;
  return { coins: BAG_COINS[step], xp };
}

async function load(): Promise<void> {
  const userId = await getAuthenticatedLearningUserId();
  if (loadedForUser === userId && loading) return loading;
  loadedForUser = userId;
  const reading = (async () => {
    try {
      const saved = await readLearningCache(QUEST_KEY);
      const parsed = saved ? (JSON.parse(saved) as Partial<QuestMarks>) : null;
      if (parsed) mergeMarks(parsed);
      if (parsed && userId) void payForgottenBag(parsed);
    } catch {
      // Keep the fresh local marks if this device's cache cannot be read.
    }

    if (userId) {
      try {
        const remote = await getDoc(doc(db, 'users', userId, 'dailyQuests', localDay()));
        if ((await getAuthenticatedLearningUserId()) === userId && remote.exists()) {
          mergeMarks({ day: localDay(), ...remote.data() } as Partial<QuestMarks>);
          await writeLearningCache(QUEST_KEY, JSON.stringify(current())).catch(() => undefined);
        }
      } catch {
        // The on-device copy remains usable offline; quiz starts still check the account transaction.
      }
      try {
        const synced = await syncedValue<Partial<SyncedQuests>>(QUESTS_SYNCED);
        if (synced && synced.day === localDay() && (await getAuthenticatedLearningUserId()) === userId) {
          const done = new Set((synced.done ?? []).filter(isQuestId));
          mergeMarks({ day: synced.day, set: synced.set ?? null, goals: synced.goals ?? null, bag: (synced.bag ?? []).filter(isBagStep), weakestLeft: synced.weakestLeft ?? null, ...Object.fromEntries([...done].map((id) => [id, true])) } as Partial<QuestMarks>);
          await saveQuestsLocally();
        }
      } catch {
        // Offline: the device copy is used.
      }
      void sendPendingClaim().catch(() => undefined);
    }
    void payQuestCoins();
  })().finally(() => {
    if (loadedForUser === userId) loading = undefined;
    notify();
  });
  loading = reading;
  return reading;
}

function questRef(userId: string, day: string) {
  return doc(db, 'users', userId, 'dailyQuests', day);
}

/**
 * Check the account's current Daily 10 state before opening a session. Completion
 * is checked again transactionally when the learner submits, to handle two devices racing.
 */
export async function checkDailyQuizAvailable(): Promise<void> {
  const userId = await getAuthenticatedLearningUserId();
  if (!userId) throw new Error('Sign in to start the Daily 10.');
  const day = localDay();
  if (current().daily) throw new Error('The Daily 10 is already complete today on this account.');
  // When the account cannot be reached (offline, free reads used up) the learner may still start; the
  // finish step checks again and keeps the result on the device if it still cannot be sent.
  const snapshot = await getDocFromServer(questRef(userId, day)).catch(() => null);
  if (snapshot?.data()?.daily === true) {
    throw new Error('The Daily 10 is already complete today on this account.');
  }
}

const ALREADY_DONE = 'The Daily 10 was already completed today on this account.';
const PENDING_KEY = 'grateapex_daily_claim_pending';

/** The one-per-account claim, decided in a transaction. Throws ALREADY_DONE when another session won. */
async function claimOnServer(userId: string, sessionId: string, day: string) {
  // The claim needs the server, so on a slow or absent connection it must not hold the results back
  // with no end: it gives up after DAILY_CLAIM_WAIT_MS. Trying again with the same session is safe
  // (the saved session id matches, so it is not counted twice).
  let timer: ReturnType<typeof setTimeout> | undefined;
  const tooSlow = new Promise<never>((_, reject) => {
    timer = setTimeout(() => reject(new Error('Could not reach the server to finish the Daily 10.')), DAILY_CLAIM_WAIT_MS);
  });
  await Promise.race([
    runTransaction(db, async (transaction) => {
      const ref = questRef(userId, day);
      const snapshot = await transaction.get(ref);
      const saved = snapshot.data();
      if (saved?.daily === true) {
        if (saved.dailySessionId === sessionId) return;
        throw new Error(ALREADY_DONE);
      }
      transaction.set(ref, {
        day,
        daily: true,
        label: saved?.label === true,
        study: saved?.study === true,
        dailySessionId: sessionId,
        dailyCompletedAt: serverTimestamp(),
      });
    }),
    tooSlow,
  ]).finally(() => clearTimeout(timer));
}

async function tickDailyLocally(day: string) {
  if (day !== localDay()) return;
  marks = { ...current(), daily: true };
  notify();
  await saveQuestsLocally();
  saveQuestsToAccount();
  void payQuestCoins();
}

/** Sends a Daily 10 claim that could not reach the server when the learner finished (offline, free reads used up, rules not published yet). */
async function sendPendingClaim() {
  const userId = await getAuthenticatedLearningUserId();
  if (!userId) return;
  const raw = await readLearningCache(PENDING_KEY).catch(() => null);
  const pending = raw ? (JSON.parse(raw) as { day?: string; sessionId?: string }) : null;
  if (!pending?.day || !pending.sessionId) return;
  try {
    await claimOnServer(userId, pending.sessionId, pending.day);
  } catch (error) {
    // Another device already finished it: nothing left to send. Anything else: try again next time.
    if (!(error instanceof Error && error.message === ALREADY_DONE)) return;
  }
  await writeLearningCache(PENDING_KEY, '').catch(() => undefined);
}

/**
 * Complete the Daily 10 once per account and day. The account's transaction is the rule when it can be
 * reached; when it cannot (offline, Firebase's free allowance used up) the learner still finishes — the
 * tick is kept on this device and sent later (owner, 2026-12-22: "could not be saved, but answers and
 * progress are kept"). Only "another device already finished it" stops a session.
 */
export async function completeDailyQuiz(sessionId: string, day = localDay()) {
  const userId = await getAuthenticatedLearningUserId();
  if (!userId) throw new Error('Sign in to finish the Daily 10.');
  try {
    await claimOnServer(userId, sessionId, day);
  } catch (error) {
    if (error instanceof Error && error.message === ALREADY_DONE) throw error;
    console.warn('Daily 10 will be sent to the account later:', error);
    await writeLearningCache(PENDING_KEY, JSON.stringify({ day, sessionId })).catch(() => undefined);
  }
  await tickDailyLocally(day);
}

/**
 * Ticks one of today's quests (any of them can be ticked whatever today's five are: the reminders use it
 * to know what is done). A tick is kept on the device and in the account's synced record; "label" also
 * goes into the account's daily record, as before. Coins are paid when the quest is one of today's five.
 */
export async function markQuest(step: QuestId, day = localDay()) {
  await load();
  const now = current();
  if (day === localDay() && !now[step]) {
    marks = { ...now, [step]: true };
    notify();
    await saveQuestsLocally();
    saveQuestsToAccount();
    void payQuestCoins();
  }
  if (step !== 'label') return;

  const userId = await getAuthenticatedLearningUserId();
  if (!userId) return;
  try {
    await runTransaction(db, async (transaction) => {
      const ref = questRef(userId, day);
      const snapshot = await transaction.get(ref);
      const saved = snapshot.data();
      if (saved?.label === true) return;
      transaction.set(ref, {
        day,
        daily: saved?.daily === true,
        label: true,
        study: saved?.study === true,
        dailySessionId: typeof saved?.dailySessionId === 'string' ? saved.dailySessionId : '',
        dailyCompletedAt: saved?.dailyCompletedAt ?? null,
      });
    });
  } catch (error) {
    console.warn('Could not sync daily quest progress:', error);
  }
}

/** Fixes today's five quests the first time a screen can say which ones are possible (the account's copy wins). */
export async function ensureQuestSet(canDo: (id: QuestId) => boolean, goals: QuestGoals = {}): Promise<void> {
  await load();
  const now = current();
  if (now.set && now.set.length > 0) return;
  const set = questSetFor(now.day, (id) => now[id] || canDo(id));
  if (set.length === 0) return;
  marks = { ...now, set, goals };
  notify();
  await saveQuestsLocally();
  saveQuestsToAccount();
  void payQuestCoins();
}

/** Remembers how many weakest questions there are, so the reminders do not mention an empty set. */
export function noteWeakestLeft(count: number) {
  const now = current();
  if (now.weakestLeft === count) return;
  marks = { ...now, weakestLeft: count };
  void saveQuestsLocally();
  saveQuestsToAccount();
}

/** Today's marks, once they are loaded. */
export async function loadQuestMarks(): Promise<QuestMarks> {
  await load();
  return current();
}

export function useQuestMarks(): QuestMarks {
  const [value, setValue] = useState<QuestMarks>(() => current());
  useEffect(() => {
    const update = () => setValue({ ...current() });
    listeners.add(update);
    void load().then(update);
    return () => {
      listeners.delete(update);
    };
  }, []);
  return value;
}

subscribeToLearningAuthChanges(() => {
  coinsPaid.clear();
  marks = fresh();
  loadedForUser = undefined;
  loading = undefined;
  notify();
});

/** The XP ledger key for today's quest reward (awardXp adds the "practice:" part). */
export const questAwardId = (day = localDay()) => `daily-quest:${day}`;
