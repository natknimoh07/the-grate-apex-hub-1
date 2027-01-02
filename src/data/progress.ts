import { collection, doc, onSnapshot } from 'firebase/firestore';
import { useSyncExternalStore } from 'react';

import { findLesson, getSubjectTopics } from '@/data/curriculum';
import { isLegacyLessonId } from '@/data/legacy-ids';
import type { SubjectId } from '@/data/lesson-types';
import {
  type AccountStreak,
  forgetCompletionsCache,
  getAuthenticatedLearningUserId,
  loadCloudProgress,
  readLearningCache,
  resetCloudLearningProgress,
  saveCloudProgress,
  subscribeToLearningAuthChanges,
  uploadCloudXpEvents,
  watchCloudXpLedger,
  writeLearningCache,
} from '@/data/learning-sync';
import {
  type CloudLedger,
  cloudLedgerOf,
  LEDGER_LIMIT,
  type LedgerUpload,
  localXp,
  mergeLedger,
  type XpEntry,
  type XpSourceType,
} from '@/data/learning/xp-ledger';
import { ensureEventsLoaded, resetLearningEvents } from '@/data/learning/events';
import { ensureLessonSessionsLoaded, resetLessonSessions } from '@/data/learning/lesson-sessions';
import { resetLessonPlaces } from '@/data/lesson-place';
import { ensurePowerupsLoaded, grantPowerup, resetPowerups, runningMultiplier } from '@/data/learning/powerups';
import { ensureLegacyScheduleLoaded, resetLegacyReviewSchedule } from '@/data/review';
import { ensureQuestionHistoryLoaded, getQuestionHistory, resetQuestionHistory } from '@/data/question-history';
import { ensureQuizHistoryLoaded, resetQuizHistory } from '@/data/quiz-history';
import { dayKey } from '@/data/learning/time';
import { levelMilestone, lessonCountMilestone, slugKey, streakMilestone } from '@/data/activity-rules';
import { celebrate } from '@/data/celebration-queue';
import type { XpBreakdown } from '@/data/learning/xp-rules';
import { offerMoment, rememberFrozenDays } from '@/data/reward-moments';
import { missedDayKeys } from '@/data/reward-moments-rules';
import { triggerStreakCelebration } from '@/data/streak-celebration';
import { mergeProgressCopies } from '@/data/learning/progress-merge';
import {
  applyActivity,
  canRestore,
  currentStreak,
  freezeEarned,
  lapseDay,
  type LostStreak,
  MAX_FREEZES,
  missedDays,
  restoredState,
  weekKeyOf,
} from '@/data/learning/streak-rules';
import { weeklyLessonGoal } from '@/data/learning/weekly-rules';
import { track } from '@/lib/analytics';
import { db } from '@/lib/firebase';
import { activateLearningFailover, watchLearnerDataRoute } from '@/data/app-data-failover';
import { isPrimaryFirestoreQuotaError } from '@/data/live-quiz';

// XP, level, streak and completed lessons — persisted with AsyncStorage
// (account-scoped) and synced with cloud progress.
//
// Lesson completion:
//   1. prevents duplicate XP for an already completed lesson
//   2. adds the lesson ID (and when) to completed lessons
//   3. increments lessons completed and the subject progress
//   4. updates the streak, adds XP, persists, and notifies every screen
// The learning engine (data/learning/) derives memory and review
// schedules from the completion times — nothing is scheduled here.
//
// XP is kept with a ledger of recent awards so every reward is one-off per
// source and the results screen can show what was earned or lost. The ledger is
// the account's, shared by every device (data/learning/xp-ledger.ts, 2026-11-14):
// each award is sent to the account in a transaction that pays a key once for the
// whole account, and this device's XP is the account's total plus the entries it
// has not managed to send yet (offline). Penalties are ordinary negative entries.

type Subject = SubjectId;

const SUBJECTS: Subject[] = ['anatomy', 'biochemistry', 'physiology'];

export type { XpEntry, XpSourceType } from '@/data/learning/xp-ledger';

export type ProgressData = {
  xp: number;
  level: number;
  streak: number;
  lessonsCompleted: number;
  lastActivityDate: string | null; // local YYYY-MM-DD
  completedLessons: string[];
  lessonCompletedAt: Record<string, number>;
  xpLedger: XpEntry[]; // newest first; `synced: false` while an entry waits to be sent
  awardedKeys: string[]; // every reward key ever given (milestones, quizzes…)
  cloudXp: number; // the account's XP as last seen (xp = cloudXp + unsent entries)
  cloudSeq: number; // the account ledger's change count as last seen (older copies are ignored)
  ledgerBackfilled: boolean; // this device's older entries have been recorded on the account once
  // Streak protection (rules: data/learning/streak-rules.ts).
  streakFreezes: number; // 0..MAX_FREEZES, used automatically for missed days
  freezeWeeks: string[]; // weeks (Monday keys) that already earned a freeze
  lostStreak: LostStreak | null; // the last streak that ended, while it can be restored
  resetAt: number; // when the learner last reset their progress on this device (0 = never)

  subjects: {
    anatomy: { progress: number };
    biochemistry: { progress: number };
    physiology: { progress: number };
  };
};

export function isLessonUnlocked(
  lessonId: string,
  lessonIds: string[],
  state: Pick<ProgressData, 'completedLessons'>
) {
  const index = lessonIds.indexOf(lessonId);
  if (index < 0) return false;
  if (index === 0 || state.completedLessons.includes(lessonId)) return true;
  return state.completedLessons.includes(lessonIds[index - 1]);
}

// Subject progress = completed published lessons ÷ all published lessons
// in that subject, so it always matches the course pages.
export function calculateSubjectProgress(subject: Subject, completedLessons: string[]) {
  const lessonIds = getSubjectTopics(subject).flatMap((topic) => topic.lessons.map((lesson) => lesson.id));
  if (lessonIds.length === 0) return 0;
  const done = lessonIds.filter((id) => completedLessons.includes(id)).length;
  return Math.round((done / lessonIds.length) * 100);
}

function syncSubjectProgress() {
  SUBJECTS.forEach((subject) => {
    progress.subjects[subject].progress = calculateSubjectProgress(subject, progress.completedLessons);
  });
}

// The original app's levels: 1 + every 150 XP (data/progression.ts).
function levelFor(xp: number) {
  return Math.floor(Math.max(0, xp) / 150) + 1;
}

const progress: ProgressData = {
  xp: 0,
  level: 1,
  streak: 0,
  lessonsCompleted: 0,
  lastActivityDate: null,
  completedLessons: [],
  lessonCompletedAt: {},
  xpLedger: [],
  awardedKeys: [],
  cloudXp: 0,
  cloudSeq: 0,
  ledgerBackfilled: false,
  streakFreezes: 0,
  freezeWeeks: [],
  lostStreak: null,
  resetAt: 0,
  subjects: {
    anatomy: { progress: 0 },
    biochemistry: { progress: 0 },
    physiology: { progress: 0 },
  },
};

const listeners = new Set<() => void>();
let progressLoadPromise: Promise<void> | null = null;
let progressSyncPromise: Promise<void> | null = null;
let snapshot: ProgressData = createSnapshot();

function notify() {
  snapshot = createSnapshot();
  listeners.forEach((listener) => listener());
}

const STORAGE_KEY = 'grateapex_progress';
// The saved copy as this open copy of the app last read or wrote it. When the saved one is
// different, another open copy (a second tab, the installed app) has saved since.
let lastSaved: string | null = null;

/** Takes in what another open copy of the app has saved. Device only: no Firebase reads. */
async function absorbSavedProgress() {
  const userId = await getAuthenticatedLearningUserId();
  const saved = await readLearningCache(STORAGE_KEY).catch(() => null);
  if (!saved || saved === lastSaved || (await getAuthenticatedLearningUserId()) !== userId) return false;
  try {
    Object.assign(progress, mergeProgressCopies(progress, parseSaved(JSON.parse(saved))));
  } catch (error) {
    console.log('Could not read the saved progress:', error);
    return false;
  }
  lastSaved = saved;
  progress.level = levelFor(progress.xp);
  progress.lessonsCompleted = progress.completedLessons.length;
  syncSubjectProgress();
  return true;
}

async function saveProgress() {
  try {
    await absorbSavedProgress();
    const next = JSON.stringify(progress);
    await writeLearningCache(STORAGE_KEY, next);
    lastSaved = next;
  } catch (error) {
    console.log('Could not save progress:', error);
  }
}

/** The learner came back to the app: show what they did in another open copy of it. */
export async function refreshSavedProgress() {
  await ensureProgressLoaded();
  if (await absorbSavedProgress()) notify();
}

/** Progress as it should be before anything is added to it. */
export async function progressReady() {
  await ensureProgressLoaded();
  await absorbSavedProgress();
}

function asNumberRecord(value: unknown): Record<string, number> {
  if (!value || typeof value !== 'object') return {};
  return Object.fromEntries(
    Object.entries(value as Record<string, unknown>).filter(
      (entry): entry is [string, number] => typeof entry[1] === 'number' && Number.isFinite(entry[1])
    )
  );
}

/** A saved copy, checked field by field. */
function parseSaved(data: Record<string, unknown>): Omit<ProgressData, 'level' | 'subjects' | 'lessonsCompleted'> {
  const strings = (value: unknown) => (Array.isArray(value) ? value.filter((item: unknown): item is string => typeof item === 'string') : []);
  // A copy saved before the shared ledger (no cloudXp): its total was the account's
  // as far as this device knew, and every entry in it was already counted there.
  const shared = typeof data.cloudXp === 'number';
  const total = Math.max(0, Number(data.xp) || 0);
  const xpLedger = (Array.isArray(data.xpLedger) ? (data.xpLedger as XpEntry[]) : [])
    .filter((entry) => entry && typeof entry.key === 'string' && typeof entry.amount === 'number' && typeof entry.at === 'number')
    .map((entry) => ({ ...entry, synced: shared ? entry.synced !== false : true }))
    .slice(0, LEDGER_LIMIT * 2);
  const cloudXp = shared ? Math.max(0, Number(data.cloudXp) || 0) : total;
  return {
    xp: localXp(cloudXp, xpLedger),
    streak: Number(data.streak) || 0,
    lastActivityDate: typeof data.lastActivityDate === 'string' ? data.lastActivityDate : null,
    completedLessons: strings(data.completedLessons),
    lessonCompletedAt: asNumberRecord(data.lessonCompletedAt),
    xpLedger,
    awardedKeys: Array.isArray(data.awardedKeys) ? strings(data.awardedKeys) : xpLedger.map((entry) => entry.key),
    cloudXp,
    cloudSeq: Math.max(0, Number(data.cloudSeq) || 0),
    ledgerBackfilled: data.ledgerBackfilled === true,
    streakFreezes: clampFreezes(data.streakFreezes),
    freezeWeeks: strings(data.freezeWeeks).slice(-30),
    lostStreak: parseLost(data.lostStreak),
    resetAt: Number(data.resetAt) || 0,
  };
}

async function loadProgress() {
  let hasLocalProgress = false;
  try {
    const requestedUserId = await getAuthenticatedLearningUserId();
    const saved = await readLearningCache(STORAGE_KEY);
    if ((await getAuthenticatedLearningUserId()) !== requestedUserId) return;

    if (saved) {
      const data = JSON.parse(saved) as Record<string, unknown>;
      hasLocalProgress = true;
      lastSaved = saved;
      if (typeof data.cloudXp !== 'number') legacyFloorXp = Math.max(0, Number(data.xp) || 0);
      Object.assign(progress, parseSaved(data));
      progress.lessonsCompleted = progress.completedLessons.length;
      progress.level = levelFor(progress.xp);
      noteLapse();
      syncSubjectProgress();
      notify();
    }

    // Hydration and upload are background work: local progress remains
    // usable immediately if cloud sync is slow or unavailable.
    const sync = syncProgressWithCloud(hasLocalProgress);
    progressSyncPromise = sync;
    void sync.then(
      () => { if (progressSyncPromise === sync) progressSyncPromise = null; },
      (error) => { console.warn('Could not sync progress:', error); if (progressSyncPromise === sync) progressSyncPromise = null; }
    );
  } catch (error) {
    console.log('Could not load progress:', error);
    const sync = syncProgressWithCloud(false);
    progressSyncPromise = sync;
    void sync.then(
      () => { if (progressSyncPromise === sync) progressSyncPromise = null; },
      (syncError) => { console.warn('Could not sync progress:', syncError); if (progressSyncPromise === sync) progressSyncPromise = null; }
    );
  }
}

function cloudStats() {
  return {
    total_xp: progress.xp,
    current_streak: shownStreak(),
    last_activity_date: progress.lastActivityDate,
    streak_freezes: progress.streakFreezes,
    freeze_weeks: progress.freezeWeeks,
    lost_streak: progress.lostStreak,
  };
}

const clampFreezes = (value: unknown) => Math.max(0, Math.min(MAX_FREEZES, Math.floor(Number(value) || 0)));

function parseLost(value: unknown): LostStreak | null {
  if (!value || typeof value !== 'object') return null;
  const { streak, on } = value as { streak?: unknown; on?: unknown };
  return typeof streak === 'number' && streak > 0 && typeof on === 'string' ? { streak: Math.floor(streak), on } : null;
}

/** The streak to show (0 once a missed day can't be covered by a freeze). */
function shownStreak(now = Date.now()) {
  return currentStreak({ streak: progress.streak, lastActivityDate: progress.lastActivityDate, freezes: progress.streakFreezes }, dayKey(now));
}

/**
 * A whole missed day that no freeze covers ends the streak at midnight: keep it
 * as `lostStreak` (it can be restored for a few days) and show 0 from now on.
 */
function noteLapse(now = Date.now()) {
  if (progress.streak <= 0 || !progress.lastActivityDate) return false;
  if (missedDays(progress.lastActivityDate, dayKey(now)) <= progress.streakFreezes) return false;
  if (!progress.lostStreak || progress.lostStreak.streak < progress.streak || progress.lostStreak.on < progress.lastActivityDate) {
    progress.lostStreak = { streak: progress.streak, on: lapseDay(progress.lastActivityDate, progress.streakFreezes, dayKey(now)) };
  }
  progress.streak = 0;
  return true;
}

// Only lessons of this app's curriculum are synced: the cloud document is
// shared with the original app, whose lesson entries must stay untouched.
function cloudLessonRows() {
  return progress.completedLessons.filter((lessonId) => findLesson(lessonId) || isLegacyLessonId(lessonId)).map((lessonId) => ({
    lessonId,
    xp: progress.xpLedger.find((entry) => entry.key === `lesson:${lessonId}`)?.amount ?? findLesson(lessonId)?.lesson.xp ?? 0,
    completedAt: progress.lessonCompletedAt[lessonId],
  }));
}

async function syncProgressWithCloud(hasLocalProgress: boolean) {
  const requestedUserId = await getAuthenticatedLearningUserId();
  if (!requestedUserId) return;
  const remote = await loadCloudProgress();
  if ((await getAuthenticatedLearningUserId()) !== requestedUserId) return;
  if (!remote) {
    // The account can't be read just now: the answers on this device still say which days were studied.
    if (await repairStreakFromHistory()) {
      await saveProgress();
      notify();
    }
    return;
  }

  const remoteDate = remote.stats?.last_activity_date ?? null;
  const localDate = progress.lastActivityDate;
  const useRemoteActivity = Boolean(remoteDate && (!localDate || remoteDate > localDate));
  const activityDate = useRemoteActivity ? remoteDate : localDate;
  const streak =
    remoteDate === localDate
      ? Math.max(progress.streak, remote.stats?.current_streak ?? 0)
      : useRemoteActivity
        ? remote.stats?.current_streak ?? 0
        : progress.streak;

  for (const row of remote.completedLessons) {
    // A lesson of this app, or an original-app lesson finished here (those come
    // only from the completions record — see readCompletions).
    if (!findLesson(row.lessonId) && !isLegacyLessonId(row.lessonId)) continue;
    if (!progress.completedLessons.includes(row.lessonId)) progress.completedLessons.push(row.lessonId);
    const local = progress.lessonCompletedAt[row.lessonId];
    if (row.completedAt && (!local || row.completedAt < local)) {
      progress.lessonCompletedAt[row.lessonId] = row.completedAt;
    }
  }
  progress.lessonsCompleted = progress.completedLessons.length;

  // The account's ledger and total; anything this device earned meanwhile is still
  // counted on top until it has been sent (below).
  applyCloudLedger(remote.ledger);
  progress.streak = streak;
  progress.lastActivityDate = activityDate;
  if (remote.streak) {
    // Freezes are only used when the last study day moves on, so on the same day the
    // larger count is the true one (a freeze earned on the other device is kept: its
    // week is already marked as rewarded below, so it could never be earned again).
    if (useRemoteActivity) progress.streakFreezes = clampFreezes(remote.streak.freezes);
    else if (remoteDate === localDate) progress.streakFreezes = Math.max(progress.streakFreezes, clampFreezes(remote.streak.freezes));
    progress.freezeWeeks = [...new Set([...progress.freezeWeeks, ...remote.streak.freezeWeeks])].sort().slice(-30);
    const remoteLost = parseLost(remote.streak.lost);
    if (remoteLost && (!progress.lostStreak || remoteLost.on > progress.lostStreak.on)) progress.lostStreak = remoteLost;
    if (remote.streak.lost === null && useRemoteActivity) progress.lostStreak = null;
  }
  syncSubjectProgress();
  const repaired = await repairStreakFromHistory();
  noteLapse();
  await saveProgress();
  notify();

  if (hasLocalProgress || repaired || remote.completedLessons.length > 0) {
    await saveCloudProgress(cloudLessonRows(), cloudStats());
  }
  // Entries earned while offline are sent now (one transaction; keys the account already
  // holds are not paid again). The first time this device uses the shared ledger, its older
  // entries are recorded too, without changing the XP, so "XP today" and "Your week" show the
  // same on every device from the start; the total it had is kept as a floor once (the old
  // rule, where the highest total any device had was the account's).
  await pushXpEvents();
}

// The total a device had before it moved to the shared ledger, kept as a floor for the
// account once (the old rule). Read at load, so it is right even if the live listener
// brought the account's figures in before the first sync.
let legacyFloorXp: number | undefined;

/** The account's ledger as just read (a sync, the live listener or an upload): merged into this device's. */
function applyCloudLedger(cloud: CloudLedger) {
  // An older copy of the ledger than the one already applied (a listener running behind an upload).
  if (cloud.xpSeq < progress.cloudSeq) return;
  progress.xpLedger = mergeLedger(progress.xpLedger, cloud.xpEvents);
  progress.awardedKeys = [...new Set([...progress.awardedKeys, ...Object.keys(cloud.xpEvents)])];
  progress.cloudXp = cloud.xp;
  progress.cloudSeq = cloud.xpSeq;
  progress.xp = localXp(progress.cloudXp, progress.xpLedger);
  progress.level = levelFor(progress.xp);
}

// Unsent entries go to the account one transaction at a time (a second request while one
// is in flight waits for it, then sends whatever is still unsent).
let pushing: Promise<void> | null = null;

function pushXpEvents(): Promise<void> {
  const run = async () => {
    const pending = progress.xpLedger.filter((entry) => entry.synced === false);
    const backfill = progress.ledgerBackfilled ? [] : progress.xpLedger.filter((entry) => entry.synced !== false);
    const floorXp = progress.ledgerBackfilled ? undefined : legacyFloorXp;
    if (!pending.length && !backfill.length && floorXp === undefined) return;
    const uploads: LedgerUpload[] = [
      ...pending.map((entry) => ({ key: entry.key, amount: entry.amount, at: entry.at, label: entry.label, type: entry.sourceType, countXp: true })),
      ...backfill.map((entry) => ({ key: entry.key, amount: entry.amount, at: entry.at, label: entry.label, type: entry.sourceType, countXp: false })),
    ];
    const seed: CloudLedger = {
      xp: progress.cloudXp,
      xpSeq: progress.cloudSeq,
      xpEvents: Object.fromEntries(progress.xpLedger.filter((entry) => entry.synced !== false).map((entry) => [entry.key, { amount: entry.amount, at: entry.at, label: entry.label, type: entry.sourceType }])),
    };
    let result;
    try {
      result = await uploadCloudXpEvents(uploads, cloudStats(), floorXp, seed);
    } catch (error) {
      console.warn('Could not send XP to the account (kept on this device for now):', error);
      return;
    }
    if (!result) return;
    // Paid on another device already: this device's copy goes (the account's entry arrives with the ledger).
    if (result.duplicates.length) {
      const duplicates = new Set(result.duplicates.filter((key) => pending.some((entry) => entry.key === key)));
      progress.xpLedger = progress.xpLedger.filter((entry) => !(entry.synced === false && duplicates.has(entry.key)));
    }
    for (const entry of progress.xpLedger) if (pending.some((sent) => sent.key === entry.key)) entry.synced = true;
    progress.ledgerBackfilled = true;
    legacyFloorXp = undefined;
    applyCloudLedger(result);
    await saveProgress();
    notify();
  };
  const next = (pushing ?? Promise.resolve()).then(run, run);
  pushing = next;
  void next.finally(() => { if (pushing === next) pushing = null; });
  return next;
}

// From 2026-10-09 to 2026-10-13 every study day set the streak back to 1 (a
// placeholder left by the move to Firebase). Rebuild it from the days the
// learner really studied: lessons, XP awards and answered questions. It only
// ever raises the streak, and only when the run of days reaches the last
// activity day, so a streak that really lapsed stays lapsed.
async function repairStreakFromHistory() {
  try {
    await ensureQuestionHistoryLoaded();
  } catch {
    // Lessons and XP awards alone are still enough for a repair.
  }
  const days = new Set<string>();
  Object.values(progress.lessonCompletedAt).forEach((at) => days.add(dayKey(at)));
  progress.xpLedger.forEach((entry) => days.add(dayKey(entry.at)));
  getQuestionHistory().forEach((attempt) => days.add(dayKey(attempt.attemptedAt)));
  const latest = [...days].sort().pop();
  if (!latest || (progress.lastActivityDate && latest < progress.lastActivityDate)) return false;

  let run = 0;
  const [y, m, d] = latest.split('-').map(Number);
  const cursor = new Date(y, (m ?? 1) - 1, d ?? 1);
  while (days.has(dayKey(cursor))) {
    run += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  if (run <= progress.streak) return false;
  progress.streak = run;
  progress.lastActivityDate = latest;
  return true;
}

/** Retry the local-first progress sync after a connection is restored. */
export async function syncLearningProgress() {
  await ensureProgressLoaded();
  await syncProgressWithCloud(true);
}

// Progress made on another device, as it happens (owner, 2026-10-31: XP earned or a lesson
// completed on the laptop did not show on the phone, which then saved its lower XP). The
// progress document is watched live — one read, then one per change — and when another
// device is ahead (more XP or more lessons) this device syncs at once, at most every 20 s.
const WATCH_SYNC_GAP_MS = 20_000;

/** Studied on another device since this one last knew: its streak is the account's now. */
function takeAccountStreak(account: AccountStreak) {
  if (!account.day || account.day <= (progress.lastActivityDate ?? '')) return false;
  progress.lastActivityDate = account.day;
  progress.streak = account.streak;
  progress.streakFreezes = clampFreezes(account.freezes);
  progress.freezeWeeks = [...new Set([...progress.freezeWeeks, ...account.freezeWeeks])].sort().slice(-30);
  progress.lostStreak = parseLost(account.lost);
  return true;
}

export function watchCloudProgress(userId: string): () => void {
  let timer: ReturnType<typeof setTimeout> | null = null;
  let lastRun = 0;
  let lessonsChanged = false;
  let fallbackActive = false;
  let stopFallbackXp: (() => void) | null = null;
  let stopPrimaryProgress: (() => void) | null = null;
  let stopCompletions: (() => void) | null = null;
  const startFallbackXp = () => {
    if (stopFallbackXp) return;
    stopFallbackXp = watchCloudXpLedger(userId, (ledger, completedLessons, streak) => {
      void ensureProgressLoaded().then(async () => {
        if ((await getAuthenticatedLearningUserId()) !== userId) return;
        const before = `${progress.xp}|${progress.cloudSeq}`;
        applyCloudLedger(ledger);
        let changed = before !== `${progress.xp}|${progress.cloudSeq}`;
        if (takeAccountStreak(streak)) changed = true;
        for (const row of completedLessons) {
          if (!findLesson(row.lessonId) && !isLegacyLessonId(row.lessonId)) continue;
          if (!progress.completedLessons.includes(row.lessonId)) {
            progress.completedLessons.push(row.lessonId);
            changed = true;
          }
          const localCompletedAt = progress.lessonCompletedAt[row.lessonId];
          if (row.completedAt && (!localCompletedAt || row.completedAt < localCompletedAt)) {
            progress.lessonCompletedAt[row.lessonId] = row.completedAt;
            changed = true;
          }
        }
        if (!changed) return;
        progress.lessonsCompleted = progress.completedLessons.length;
        syncSubjectProgress();
        await saveProgress();
        notify();
      });
    }, (error) => console.warn('Could not watch the Live project XP ledger:', error));
  };
  const syncSoon = (moreLessons: boolean) => {
    lessonsChanged ||= moreLessons;
    if (timer) return;
    timer = setTimeout(() => {
      timer = null;
      lastRun = Date.now();
      if (lessonsChanged) forgetCompletionsCache();
      lessonsChanged = false;
      void syncLearningProgress().catch((error) => console.warn('Could not sync progress from another device:', error));
    }, Math.max(0, lastRun + WATCH_SYNC_GAP_MS - Date.now()));
  };
  const startPrimaryProgress = () => {
    if (stopPrimaryProgress || fallbackActive) return;
    stopPrimaryProgress = onSnapshot(
      doc(db, 'progress', userId),
      (snap) => {
        // Our own writes, and the saved copy shown before the server answers, are not news.
        if (fallbackActive || snap.metadata.hasPendingWrites || snap.metadata.fromCache) return;
        const data = snap.data();
        if (!data) return;
        void ensureProgressLoaded().then(async () => {
          if ((await getAuthenticatedLearningUserId()) !== userId || fallbackActive) return;
          const moreLessons = (Number(data.lessonsDone) || 0) > progress.completedLessons.length;
          // The account's ledger as it is now: XP earned on another device shows here at once.
          const before = `${progress.xp}|${progress.cloudSeq}`;
          applyCloudLedger(cloudLedgerOf(data));
          if (before !== `${progress.xp}|${progress.cloudSeq}`) {
            await saveProgress();
            notify();
          }
          if (moreLessons) syncSoon(true);
        });
      },
      (error) => {
        stopPrimaryProgress?.();
        stopPrimaryProgress = null;
        if (isPrimaryFirestoreQuotaError(error)) void activateLearningFailover('main').catch((fallbackError) => console.warn('Could not activate the learning-data backup:', fallbackError));
      } // offline or signed out: the sync on return still runs
    );
  };
  const startPrimaryCompletions = () => {
    if (stopCompletions || fallbackActive) return;
    stopCompletions = onSnapshot(
      collection(db, 'progress', userId, 'completions'),
      (snap) => {
        if (fallbackActive || snap.metadata.fromCache) return;
        void ensureProgressLoaded().then(async () => {
          if ((await getAuthenticatedLearningUserId()) !== userId || fallbackActive) return;
          let changed = false;
          for (const item of snap.docs) {
            const lessonId = item.id;
            const completedAt = Number(item.data().completedAt) || 0;
            if ((!findLesson(lessonId) && !isLegacyLessonId(lessonId)) || !completedAt) continue;
            if (!progress.completedLessons.includes(lessonId)) {
              progress.completedLessons.push(lessonId);
              changed = true;
            }
            const localCompletedAt = progress.lessonCompletedAt[lessonId];
            if (!localCompletedAt || completedAt < localCompletedAt) {
              progress.lessonCompletedAt[lessonId] = completedAt;
              changed = true;
            }
          }
          if (!changed) return;
          progress.lessonsCompleted = progress.completedLessons.length;
          syncSubjectProgress();
          await saveProgress();
          notify();
        });
      },
      (error) => {
        if (isPrimaryFirestoreQuotaError(error)) void activateLearningFailover('main').catch((fallbackError) => console.warn('Could not activate the learning-data backup:', fallbackError));
      }
    );
  };
  const stopFailoverWatch = watchLearnerDataRoute(({ learningRoute }) => {
    const active = learningRoute !== 'main';
    if (active !== fallbackActive) forgetCompletionsCache();
    fallbackActive = active;
    if (active) {
      stopPrimaryProgress?.();
      stopPrimaryProgress = null;
      stopCompletions?.();
      stopCompletions = null;
      startFallbackXp();
    } else {
      stopFallbackXp?.();
      stopFallbackXp = null;
      startPrimaryProgress();
      startPrimaryCompletions();
    }
  });
  return () => {
    stopPrimaryProgress?.();
    stopCompletions?.();
    stopFailoverWatch();
    stopFallbackXp?.();
    if (timer) clearTimeout(timer);
  };
}

function ensureProgressLoaded() {
  if (!progressLoadPromise) progressLoadPromise = loadProgress();
  return progressLoadPromise;
}

export function preloadProgress() {
  return ensureProgressLoaded();
}

/** Resolves once local progress is loaded and any cloud sync in flight has finished (or failed). */
export async function waitForProgressSync() {
  await ensureProgressLoaded();
  if (progressSyncPromise) await progressSyncPromise.catch(() => undefined);
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

// A fresh copy, so React (and the React Compiler) sees every change.
function createSnapshot(): ProgressData {
  return {
    ...progress,
    streak: shownStreak(),
    freezeWeeks: [...progress.freezeWeeks],
    completedLessons: [...progress.completedLessons],
    lessonCompletedAt: { ...progress.lessonCompletedAt },
    xpLedger: [...progress.xpLedger],
    awardedKeys: [...progress.awardedKeys],
    subjects: {
      anatomy: { ...progress.subjects.anatomy },
      biochemistry: { ...progress.subjects.biochemistry },
      physiology: { ...progress.subjects.physiology },
    },
  };
}

export function getProgressSnapshot() {
  return snapshot;
}

export function useProgress() {
  return useSyncExternalStore(
    (listener) => {
      const unsubscribe = subscribe(listener);
      void ensureProgressLoaded();
      return unsubscribe;
    },
    () => snapshot,
    () => snapshot
  );
}

// Any study activity today keeps (or starts) the streak. Local dates.
// Rules (freezes, lost streaks): data/learning/streak-rules.ts.
async function updateStreak(now = Date.now()) {
  noteLapse(now);
  const previous = progress.streak;
  const prevDate = progress.lastActivityDate;
  const result = applyActivity({ streak: progress.streak, lastActivityDate: progress.lastActivityDate, freezes: progress.streakFreezes }, dayKey(now));
  progress.streak = result.state.streak;
  progress.lastActivityDate = result.state.lastActivityDate;
  progress.streakFreezes = result.state.freezes;
  if (result.lost) progress.lostStreak = result.lost;
  if (result.freezesUsed > 0 && prevDate) void rememberFrozenDays(missedDayKeys(prevDate, dayKey(now)));
  if (progress.streak > previous) await awardStreakPowerups(previous, progress.streak);
  const streakDays = streakMilestone(previous, progress.streak);
  if (streakDays) shareMilestone({ k: 'streak', t: `${streakDays}-day streak`, m: slugKey('streak', streakDays, dayKey(now)) });
  // A new day on the streak: celebrate it (components/reward-moments.tsx).
  if (prevDate !== progress.lastActivityDate) void celebrateStreak(dayKey(now), { streak: progress.streak, isNew: progress.streak > previous, freezesUsed: result.freezesUsed });
}

const CELEBRATED_KEY = 'grateapex_streak_celebrated';
let celebratedDay: string | null = null;

/** The streak pop-up, once a day and never again that day, however often the app is opened (owner, 2026-12-24). */
async function celebrateStreak(day: string, data: { streak: number; isNew: boolean; freezesUsed: number }) {
  const mark = `${await getAuthenticatedLearningUserId()}|${day}`;
  if (celebratedDay === mark) return;
  celebratedDay = mark;
  if ((await readLearningCache(CELEBRATED_KEY).catch(() => null)) === mark) return;
  await writeLearningCache(CELEBRATED_KEY, mark).catch(() => undefined);
  triggerStreakCelebration(data);
}

/** A freeze for finishing the week's lessons (up to MAX_FREEZES stored). */
function checkFreezeEarned(at: number) {
  const week = weekKeyOf(at);
  const times = Object.values(progress.lessonCompletedAt);
  if (!freezeEarned(times, week, progress.freezeWeeks, progress.streakFreezes, weeklyLessonGoal(times, week))) return false;
  return giveWeeklyFreeze(week);
}

function giveWeeklyFreeze(week: string) {
  progress.streakFreezes = Math.min(MAX_FREEZES, progress.streakFreezes + 1);
  progress.freezeWeeks = [...progress.freezeWeeks, week].slice(-30);
  offerMoment({ kind: 'freezeEarned', id: `freeze-earned:${week}`, freezes: progress.streakFreezes });
  return true;
}

/** Any learning activity that earned no new XP (a retaken quiz, a re-read lesson): it still keeps the streak. */
async function recordActivity() {
  const before = `${progress.streak}|${progress.lastActivityDate}|${progress.streakFreezes}`;
  await updateStreak();
  if (before !== `${progress.streak}|${progress.lastActivityDate}|${progress.streakFreezes}`) {
    await saveProgress();
    notify();
    void saveCloudProgress([], cloudStats());
  }
}

/** Streak days that pay a boost (also shown on the streak pop-up). */
export const STREAK_POWERUPS = [
  { days: 7, multiplier: 1.5 },
  { days: 15, multiplier: 1.5 },
  { days: 30, multiplier: 2 },
  { days: 60, multiplier: 2 },
  { days: 90, multiplier: 2.5 },
  { days: 100, multiplier: 3 },
  { days: 150, multiplier: 2.5 },
  { days: 200, multiplier: 3 },
  { days: 365, multiplier: 3 },
  { days: 500, multiplier: 3 },
  { days: 1000, multiplier: 3 },
] as const;

async function awardStreakPowerups(previous: number, current: number) {
  for (const milestone of STREAK_POWERUPS) {
    if (previous < milestone.days && current >= milestone.days) {
      try {
        const granted = await grantPowerup('streak', String(milestone.days), milestone.multiplier);
        if (granted) offerMoment({ kind: 'boost', id: `boost:streak:${milestone.days}`, boostId: `streak:${milestone.days}`, multiplier: milestone.multiplier, reason: `For a ${milestone.days}-day streak`, more: 0 });
      } catch (error) {
        console.warn('Could not award a streak power-up:', error);
      }
    }
  }
}

/**
 * A major milestone friends can congratulate (data/activity-rules.ts): written on the learner's own
 * profile in the background, once. Best effort, like the other friend activity.
 */
function shareMilestone(item: { k: 'streak' | 'level' | 'lessons'; t: string; m: string }) {
  void import('@/data/activity-share').then((share) => share.shareActivity(item)).catch(() => undefined);
}

/** A new level worth cheering (every 5th), after XP was added. */
function noteLevelUp(before: number) {
  const level = levelMilestone(before, progress.level);
  if (!level) return;
  shareMilestone({ k: 'level', t: `Level ${level}`, m: slugKey('level', level) });
  celebrate({ id: `level-${level}`, title: `Level ${level} reached!`, body: 'Congratulations. Your study is adding up.', action: 'See your progress', href: '/progress' });
}

/** A reward earned on this device: counted at once, sent to the account in the background. */
function addLedgerEntry(entry: Omit<XpEntry, 'synced'>) {
  progress.awardedKeys.push(entry.key);
  progress.xpLedger = [{ ...entry, synced: false }, ...progress.xpLedger.filter((item) => item.key !== entry.key)];
  const before = progress.xp;
  progress.xp = localXp(progress.cloudXp, progress.xpLedger);
  progress.level = levelFor(progress.xp);
  return progress.xp - before;
}

export function hasAward(key: string) {
  return progress.awardedKeys.includes(key);
}

// Applies an XP reward once per source. Returns the XP actually applied
// (0 when the reward was already given). The total never drops below 0.
// A running boost multiplies every reward here (owner, 2026-12-30: "whatever activity that gives XP …
// must be affected"), so anything new that pays XP gets it by itself.
export async function awardXp(input: {
  sourceType: XpSourceType;
  sourceId: string;
  amount: number | XpBreakdown;
  label: string;
  countsAsActivity?: boolean | 'first'; // 'first': only when the reward is new (a page that may be opened again)
  boost?: false; // the amount already has the boost in it (withBoost, submitQuiz)
  startedAt?: number; // when what is being paid was begun: a boost that ended on the way still counts
}): Promise<number> {
  await progressReady();
  const key = `${input.sourceType}:${input.sourceId}`;
  if (progress.awardedKeys.includes(key)) {
    // No second reward, but the learning still counts for the streak.
    if ((input.countsAsActivity ?? true) === true) await recordActivity();
    return 0;
  }

  const plain = typeof input.amount === 'number' ? Math.round(input.amount) : input.amount.net;
  const gained = typeof input.amount === 'number' ? Math.max(0, plain) : input.amount.gained;
  const times = input.boost === false || gained <= 0 ? 1 : await runningMultiplier(input.startedAt);
  const net = plain + Math.round(gained * times) - gained;
  if (input.countsAsActivity !== false) await updateStreak();
  // A penalty never takes the total below 0 (the account applies the same rule).
  const amount = Math.max(net, -progress.xp);
  const levelBefore = progress.level;
  const applied = addLedgerEntry({ key, sourceType: input.sourceType, sourceId: input.sourceId, amount, label: times > 1 ? `${input.label} · ×${times} boost` : input.label, at: Date.now() });
  noteLevelUp(levelBefore);

  await saveProgress();
  notify();
  void pushXpEvents();
  return applied;
}

// Records study activity for the streak without any XP (e.g. a review
// session whose reward was already given, or a flashcard session).
export async function markStudyActivity() {
  await progressReady();
  await recordActivity();
}

/** Streak protection, for the screens. */
export function streakProtection(now = Date.now()) {
  return {
    freezes: progress.streakFreezes,
    maxFreezes: MAX_FREEZES,
    lost: progress.lostStreak,
    canRestore: canRestore(progress.lostStreak, dayKey(now)),
    lessonsThisWeek: Object.values(progress.lessonCompletedAt).filter((at) => weekKeyOf(at) === weekKeyOf(now)).length,
    freezeEarnedThisWeek: progress.freezeWeeks.includes(weekKeyOf(now)),
  };
}

/**
 * Puts a lost streak back, after the coins have been taken (data/apex-coins.ts).
 * If the learner has studied since, the old streak carries on through today.
 */
export async function restoreLostStreak(at = Date.now()) {
  await progressReady();
  const today = dayKey(at);
  if (!progress.lostStreak || !canRestore(progress.lostStreak, today)) throw new Error('There is no lost streak to restore.');
  const restored = restoredState({ streak: progress.streak, lastActivityDate: progress.lastActivityDate, freezes: progress.streakFreezes }, progress.lostStreak, today);
  const previous = progress.streak;
  progress.streak = restored.streak;
  progress.lastActivityDate = restored.lastActivityDate;
  progress.lostStreak = null;
  await awardStreakPowerups(previous, progress.streak);
  await saveProgress();
  notify();
  void saveCloudProgress([], cloudStats());
  return progress.streak;
}

/**
 * The week's freeze when its challenge was finished another way than completeLesson sees: with
 * questions, or with fewer lessons because no more are left (hooks/use-weekly-challenge.ts).
 */
export async function collectWeeklyFreeze(week: string) {
  await progressReady();
  if (progress.freezeWeeks.includes(week) || progress.streakFreezes >= MAX_FREEZES) return;
  giveWeeklyFreeze(week);
  await saveProgress();
  notify();
  void saveCloudProgress([], cloudStats());
}

/** Adds a freeze that was bought (data/coin-shop.ts takes the coins). */
export async function addFreeze() {
  await progressReady();
  if (progress.streakFreezes >= MAX_FREEZES) throw new Error(`You already have ${MAX_FREEZES} freezes, the most you can hold.`);
  progress.streakFreezes += 1;
  await saveProgress();
  notify();
  void saveCloudProgress([], cloudStats());
  return progress.streakFreezes;
}

/** Spends freezes (e.g. to protect a friend streak). False when there are not enough. */
export async function spendStreakFreezes(count: number) {
  await progressReady();
  const n = Math.max(1, Math.floor(count));
  if (progress.streakFreezes < n) return false;
  progress.streakFreezes -= n;
  await saveProgress();
  notify();
  void saveCloudProgress([], cloudStats());
  return true;
}

export async function completeLesson(lessonId: string, _subject: Subject, xp: number, at = Date.now(), title?: string) {
  await progressReady();

  // Prevent duplicate XP (doing a lesson again still counts for the streak)
  if (progress.completedLessons.includes(lessonId)) {
    await recordActivity();
    return false;
  }

  const lessonsBefore = progress.completedLessons.length;
  const levelBefore = progress.level;
  progress.completedLessons.push(lessonId);
  progress.lessonCompletedAt[lessonId] = at;
  progress.lessonsCompleted = progress.completedLessons.length;
  syncSubjectProgress();
  await updateStreak(at);
  checkFreezeEarned(at);

  const key = `lesson:${lessonId}`;
  const label = findLesson(lessonId)?.lesson.title ?? title ?? 'Lesson';
  // Friends see it on Connect (data/activity-share.ts); loaded on demand like the coins below.
  void import('@/data/activity-share').then((share) => share.shareActivity({ k: 'lesson', t: label, at })).catch(() => undefined);
  if (!progress.awardedKeys.includes(key)) {
    addLedgerEntry({ key, sourceType: 'lesson', sourceId: lessonId, amount: xp, label: `Lesson completed · ${label}`, at });
    noteLevelUp(levelBefore);
  }
  const lessonCount = lessonCountMilestone(lessonsBefore, progress.completedLessons.length);
  if (lessonCount) {
    shareMilestone({ k: 'lessons', t: `${lessonCount} lessons`, m: slugKey('lessons', lessonCount) });
    celebrate({ id: `lessons-${lessonCount}`, title: `${lessonCount} lessons completed!`, body: 'Congratulations on a big milestone.', action: 'See your progress', href: '/progress' });
  }

  await saveProgress();
  notify();
  void pushXpEvents();
  void saveCloudProgress(cloudLessonRows(), cloudStats());
  // +10 Apex Coins for a first completion (data/apex-coins.ts; loaded here on demand because
  // apex-coins imports this module). Best effort: a failed reward never fails the lesson.
  void import('@/data/apex-coins').then((coins) => coins.awardLessonCoins(lessonId, xp, at)).catch((error) => console.warn('Could not add lesson coins:', error));
  track('lesson_complete', { lesson_id: lessonId });
  if (progress.lessonsCompleted === 1) track('first_lesson_complete', { lesson_id: lessonId });
  return true;
}

function resetProgress() {
  progress.xp = 0;
  progress.level = 1;
  progress.streak = 0;
  progress.lessonsCompleted = 0;
  progress.lastActivityDate = null;
  progress.completedLessons = [];
  progress.lessonCompletedAt = {};
  progress.xpLedger = [];
  progress.awardedKeys = [];
  progress.cloudXp = 0;
  progress.cloudSeq = 0;
  progress.ledgerBackfilled = true;
  legacyFloorXp = undefined;
  progress.streakFreezes = 0;
  progress.freezeWeeks = [];
  progress.lostStreak = null;
  progress.resetAt = 0;
  lastSaved = null;
  SUBJECTS.forEach((subject) => {
    progress.subjects[subject].progress = 0;
  });
  notify();
}

/** Reset the signed-in learner's cloud and on-device learning history. */
export async function resetAllLearningProgress() {
  const userId = await getAuthenticatedLearningUserId();
  if (!userId) throw new Error('Sign in before resetting your learning progress.');
  await ensureProgressLoaded();
  if (progressSyncPromise) await progressSyncPromise;

  await Promise.all([
    ensureEventsLoaded(),
    ensureLessonSessionsLoaded(),
    ensurePowerupsLoaded(),
    ensureLegacyScheduleLoaded(),
    ensureQuestionHistoryLoaded(),
    ensureQuizHistoryLoaded(),
  ]);
  if ((await getAuthenticatedLearningUserId()) !== userId) throw new Error('Your account changed. Please try again.');

  await resetCloudLearningProgress();
  if ((await getAuthenticatedLearningUserId()) !== userId) throw new Error('Your account changed. Please sign in again.');

  resetProgress();
  progress.resetAt = Date.now(); // another open copy must not bring the old progress back
  await saveProgress();
  await Promise.all([
    resetLearningEvents(),
    resetLessonSessions(),
    resetLessonPlaces(),
    resetPowerups(),
    resetLegacyReviewSchedule(),
    resetQuestionHistory(),
    resetQuizHistory(),
  ]);
}

let activeLearningUserId: string | null | undefined;
subscribeToLearningAuthChanges((userId) => {
  if (activeLearningUserId === userId) return;
  activeLearningUserId = userId;
  progressLoadPromise = null;
  resetProgress();
  if (userId) void ensureProgressLoaded();
});
