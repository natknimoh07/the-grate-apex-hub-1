// The daily quest's ticks are saved on this device for quick offline display and
// in the learner's account so they follow the learner to another device.
import { doc, getDoc, getDocFromServer, runTransaction, serverTimestamp } from 'firebase/firestore';
import { useEffect, useState } from 'react';

import { localDay } from '@/data/learning/weakest';
import { getAuthenticatedLearningUserId, readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { db } from '@/lib/firebase';

// ── Daily quest marks ───────────────────────────────────────────────

export type QuestMarks = { day: string; daily: boolean; label: boolean; study: boolean };
const QUEST_KEY = 'grateapex_daily_quest';
/** How long finishing the Daily 10 waits for the server before it asks the learner to try again. */
const DAILY_CLAIM_WAIT_MS = 12_000;
const fresh = (): QuestMarks => ({ day: localDay(), daily: false, label: false, study: false });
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
  marks = {
    ...now,
    daily: now.daily || value.daily === true,
    label: now.label || value.label === true,
    study: now.study || value.study === true,
  };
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
      void sendPendingClaim().catch(() => undefined);
    }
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
  await writeLearningCache(QUEST_KEY, JSON.stringify(marks)).catch(() => undefined);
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

/** Ticks one of today's quest steps, merging it into the account's daily record. */
export async function markQuest(step: 'label' | 'study', day = localDay()) {
  await load();
  const now = current();
  if (day === localDay() && !now[step]) {
    marks = { ...now, [step]: true };
    notify();
    await writeLearningCache(QUEST_KEY, JSON.stringify(marks)).catch(() => undefined);
  }

  const userId = await getAuthenticatedLearningUserId();
  if (!userId) return;
  try {
    await runTransaction(db, async (transaction) => {
      const ref = questRef(userId, day);
      const snapshot = await transaction.get(ref);
      const saved = snapshot.data();
      if (saved?.[step] === true) return;
      transaction.set(ref, {
        day,
        daily: saved?.daily === true,
        label: saved?.label === true || step === 'label',
        study: saved?.study === true || step === 'study',
        dailySessionId: typeof saved?.dailySessionId === 'string' ? saved.dailySessionId : '',
        dailyCompletedAt: saved?.dailyCompletedAt ?? null,
      });
    });
  } catch (error) {
    console.warn('Could not sync daily quest progress:', error);
  }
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
  marks = fresh();
  loadedForUser = undefined;
  loading = undefined;
  notify();
});

/** The XP ledger key for today's quest reward (awardXp adds the "practice:" part). */
export const questAwardId = (day = localDay()) => `daily-quest:${day}`;
