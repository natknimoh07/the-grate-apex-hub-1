import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  collection,
  deleteField,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  updateDoc,
  writeBatch,
  type Firestore,
  type Unsubscribe,
  arrayUnion,
  Timestamp,
  where,
} from 'firebase/firestore';
import { onAuthStateChanged } from 'firebase/auth';
import { AppState } from 'react-native';


import {
  appLessonIdsInSharedMap,
  completionWrites,
  readCompletions,
  type StoredCompletion,
  streakFromDays,
} from '@/data/lesson-completions';
import { mergeAppLessons } from '@/data/legacy-lessons';
import { isLegacyLessonId } from '@/data/legacy-ids';
import { createCacheStore } from '@/data/learning/cache-store';
import { streakIsCurrent } from '@/data/learning/progress-merge';
import { applyUploads, type CloudLedger, cloudLedgerOf, type LedgerUpload } from '@/data/learning/xp-ledger';
import { liveWritesExhausted, markLiveWritesExhausted, readOverflowAttempts, watchOverflowAttempts, writeOverflowDays } from '@/data/learning-overflow';
import {
  ATTEMPT_DAYS,
  AttemptQueue,
  type AttemptRow,
  DAYS_ON_FIRST_LOAD,
  DAYS_ON_LATER_LOADS,
  FLUSH_MAX_MS,
  FLUSH_QUIET_MS,
  groupByDay,
  MIGRATED_MARK,
  MIGRATION_SLACK_MS,
  mergeById,
  rowsOfDay,
  storable,
} from '@/data/question-attempt-days';
import { auth, db } from '@/lib/firebase';
import { activateLearningFailover, ensureAppDataSignIn, getLearnerDataRoute, learnerOnLearningHome, serverReward, watchLearnerDataRoute } from '@/data/app-data-failover';
import { isPrimaryFirestoreQuotaError } from '@/data/live-quiz';
import { liveQuizDb, liveQuizFirebaseConfigured } from '@/lib/live-quiz-firebase';
import { grateApex3Db, grateApex3FirebaseConfigured } from '@/lib/grate-apex-3-firebase';
import { spareStore } from '@/lib/spare-store';

const LEGACY_CACHE_OWNER_KEY = 'grateapex_learning_cache_owner';

export type CloudLearningStats = {
  total_xp: number;
  current_streak: number;
  last_activity_date: string | null;
  // Streak protection (data/learning/streak-rules.ts), when the app knows it.
  streak_freezes?: number;
  freeze_weeks?: string[];
  lost_streak?: { streak: number; on: string } | null;
};

/** The streak fields worth saving next to the XP (progress/{uid}). */
function streakFields(stats: CloudLearningStats) {
  const fields: Record<string, unknown> = {};
  if (stats.streak_freezes !== undefined) fields.streakFreezes = stats.streak_freezes;
  if (stats.freeze_weeks !== undefined) fields.freezeWeeks = stats.freeze_weeks;
  if (stats.lost_streak !== undefined) fields.lostStreak = stats.lost_streak;
  return fields;
}

/** The summary fields to write: not the streak when another device has studied since (progress-merge.ts). */
function summaryNames(account: Record<string, unknown> | undefined, stats: CloudLearningStats) {
  return ['savedAt', 'updatedAt', ...(streakIsCurrent(account?.lastActivityDate, stats.last_activity_date) ? ['streak', 'lastActivityDate', ...Object.keys(streakFields(stats))] : [])];
}

export type CloudLessonRow = { lessonId: string; completedAt: number | null };

export type CloudProgress = {
  stats: CloudLearningStats | null;
  completedLessons: CloudLessonRow[];
  /** Saved streak protection; absent on accounts that never saved it. */
  streak?: { freezes: number; freezeWeeks: string[]; lost: unknown };
  /** The account's XP ledger (data/learning/xp-ledger.ts): total, recent events, change count. */
  ledger: CloudLedger;
};

export type AttemptMode =
  | 'interactive'
  | 'interactive-retry'
  | 'lesson-quiz'
  | 'topic-quiz'
  | 'practice'
  | 'review'
  | 'recall'
  | 'apex'
  | 'mastery-check';

export type CloudQuestionAttempt = {
  id: string;
  questionId: string;
  topicId: string;
  lessonId: string;
  concept: string;
  correct: boolean;
  attemptedAt: number;
  mode: AttemptMode;
};

export type CloudQuizKind = 'lesson' | 'apex_challenge' | 'topic' | 'review' | 'practice';

export type CloudQuizAttempt = {
  id: string;
  attemptType: CloudQuizKind;
  courseId: string | null;
  lessonId: string | null;
  score: number;
  total: number;
  percentage: number;
  timeSeconds: number;
  wrongConcepts: string[];
  wrongQuestionIds: string[];
  practice: boolean;
  completedAt: number;
};

export type CloudReviewItem = {
  lessonId: string;
  concept: string;
  stage: number;
  dueAt: number;
  misses: number;
  lastReviewedAt: number;
  firstTrackedAt: number;
  reason: 'learned' | 'missed';
};

export type CloudLearningEvent = {
  id: string;
  type: string;
  at: number;
  topicId: string | null;
  lessonId: string | null;
  refId: string | null;
  data: Record<string, unknown> | null;
};

/**
 * A read of part of the history. `ok` is true only when the database itself answered (not the
 * browser's copy, and no error), so the caller knows it may remember how far it has read.
 */
export type CloudRead<T> = { rows: T[]; cursor: number; ok: boolean };
const failedRead = <T,>(): CloudRead<T> => ({ rows: [], cursor: 0, ok: false });
const newestSaved = (docs: readonly { data: () => Record<string, unknown> }[]) => docs.reduce((most, item) => Math.max(most, toMillis(item.data().savedAt) || 0), 0);
/** Only what the database saved after `since` (see data/learning/cloud-cursor.ts). */
const savedAfter = (base: ReturnType<typeof collection>, since: number, max: number) => query(base, where('savedAt', '>', Timestamp.fromMillis(since)), orderBy('savedAt', 'asc'), limit(max));

/** Whose records and which project a sync mark belongs to. */
export async function learningSyncKey(): Promise<string | null> {
  const userId = await getUserId();
  if (!userId) return null;
  return `${userId}:${(await learningStore()).route}`;
}

const QUESTION_ATTEMPT_LIMIT = 5000;
const LEARNING_EVENT_LIMIT = 1500;
const mirroredXpSeq = new Map<string, number>();

const emptyCloudLedger = (): CloudLedger => ({ xp: 0, xpEvents: {}, xpSeq: 0 });
const MAX_FALLBACK_LESSONS = 2000;
const mirroredLessonProgress = new Map<string, string>();

type LearningStore = { database: Firestore; root: 'progress' | 'xpLedgers'; route: 'main' | 'live' | 'grate-apex-3' };

async function learningStore(): Promise<LearningStore> {
  const route = await getLearnerDataRoute().catch(() => 'main' as const);
  if (route === 'main') return { database: db, root: 'progress', route };
  return {
    database: route === 'grate-apex-3' ? grateApex3Db : liveQuizDb,
    root: 'xpLedgers',
    route,
  };
}

function learningRootDoc(store: LearningStore, userId: string) {
  return doc(store.database, store.root, userId);
}

function learningSubcollection(store: LearningStore, userId: string, name: string) {
  return collection(store.database, store.root, userId, name);
}

async function mirrorLearningSubcollection(
  userId: string,
  name: 'attempts' | 'questionAttempts' | 'learningEvents',
  rows: readonly { id: string; data: Record<string, unknown> }[],
) {
  if (!rows.length) return;
  try {
    await ensureAppDataSignIn();
  } catch {
    return;
  }
  const backups = await learningBackupDatabases();
  if (backups.length === 0) return;
  await Promise.all(backups.map(async (backupDb) => {
    await Promise.all(rows.map(async ({ id, data }) => {
      const ref = doc(backupDb, 'xpLedgers', userId, name, id);
      try {
        if ((await getDoc(ref)).exists()) return;
        await setDoc(ref, { ...data, savedAt: serverTimestamp() });
      } catch (problem) {
        // Mirroring is best effort while the primary database is healthy.
        reportLiveBackupQuota(backupDb, problem);
      }
    }));
  }));
}

async function mirrorLearningRootFields(userId: string, fields: Record<string, unknown>) {
  try {
    await ensureAppDataSignIn();
  } catch {
    return;
  }
  const backups = await learningBackupDatabases();
  if (backups.length === 0) return;
  await Promise.all(backups.map((backupDb) =>
    setDoc(doc(backupDb, 'xpLedgers', userId), { ...fields, updatedAt: Date.now() }, { merge: true }).catch((problem) => {
      reportLiveBackupQuota(backupDb, problem);
    })
  ));
}

function lessonProgressMap(value: unknown): Record<string, number | null> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(Object.entries(value as Record<string, unknown>)
    .filter(([id, at]) => id.length > 0 && id.length <= 160 && (at === null || (typeof at === 'number' && Number.isFinite(at) && at >= 0)))
    .slice(-MAX_FALLBACK_LESSONS)) as Record<string, number | null>;
}

function lessonProgressRows(value: unknown): CloudLessonRow[] {
  return Object.entries(lessonProgressMap(value)).map(([lessonId, completedAt]) => ({ lessonId, completedAt }));
}

function mergeLessonProgress(current: unknown, incoming: readonly { lessonId: string; completedAt?: number | null }[]) {
  const merged = lessonProgressMap(current);
  for (const row of incoming) {
    if (typeof row.lessonId !== 'string' || !row.lessonId || row.lessonId.length > 160) continue;
    const at = typeof row.completedAt === 'number' && Number.isFinite(row.completedAt) && row.completedAt > 0 ? Math.round(row.completedAt) : null;
    if (!(row.lessonId in merged)) merged[row.lessonId] = at;
    else if (at !== null && (merged[row.lessonId] === null || at < merged[row.lessonId]!)) merged[row.lessonId] = at;
  }
  const entries = Object.entries(merged);
  return Object.fromEntries(entries.slice(-MAX_FALLBACK_LESSONS));
}

function sameLessonProgress(left: Record<string, number | null>, right: Record<string, number | null>) {
  const a = Object.keys(left).sort();
  const b = Object.keys(right).sort();
  return a.length === b.length && a.every((key, index) => key === b[index] && left[key] === right[key]);
}

// Learning data is no longer copied into the other projects (owner, 2026-12-12): the copies used up
// the backups' daily writes, which is what kept pushing them over their free limit.
async function learningBackupDatabases(): Promise<Firestore[]> {
  return [];
}

function reportLiveBackupQuota(backupDb: Firestore, problem: unknown) {
  if (backupDb === liveQuizDb && isPrimaryFirestoreQuotaError(problem)) {
    void activateLearningFailover('live').catch(() => {});
  }
}

async function routedLearningBackupDb() {
  await ensureAppDataSignIn();
  return await getLearnerDataRoute() === 'grate-apex-3' ? grateApex3Db : liveQuizDb;
}

async function mirrorLessonProgressToLiveProject(userId: string, rows: readonly CloudLessonRow[]) {
  if (rows.length === 0) return;
  const incoming = mergeLessonProgress({}, rows);
  const signature = JSON.stringify(Object.entries(incoming).sort(([a], [b]) => a.localeCompare(b)));
  await ensureAppDataSignIn();
  const backups = await learningBackupDatabases();
  if (backups.length === 0) return;
  await Promise.all(backups.map(async (backupDb) => {
    const mirrorKey = `${userId}:${backupDb === liveQuizDb ? 'live' : 'grate-apex-3'}`;
    if (mirroredLessonProgress.get(mirrorKey) === signature) return;
    const ref = doc(backupDb, 'xpLedgers', userId);
    try {
      await runTransaction(backupDb, async (transaction) => {
        const current = await transaction.get(ref);
        const currentData = current.data() ?? {};
        const saved = lessonProgressMap(currentData.lessonProgress);
        const merged = mergeLessonProgress(saved, rows);
        if (!sameLessonProgress(saved, merged)) transaction.set(ref, { lessonProgress: merged, updatedAt: Date.now() }, { mergeFields: ['lessonProgress', 'updatedAt'] });
      });
    } catch (problem) {
      reportLiveBackupQuota(backupDb, problem);
      return;
    }
    mirroredLessonProgress.set(mirrorKey, signature);
  }));
}

async function saveFallbackLearningProgress(userId: string, completedLessons: readonly { lessonId: string; completedAt?: number | null }[], stats: CloudLearningStats) {
  const backupDb = await routedLearningBackupDb();
  const ref = doc(backupDb, 'xpLedgers', userId);
  let savedLessonProgress: Record<string, number | null> = {};
  await runTransaction(backupDb, async (transaction) => {
    const current = await transaction.get(ref);
    const currentData = current.data() ?? {};
    const lessonProgress = mergeLessonProgress(currentData.lessonProgress, completedLessons);
    transaction.set(ref, { lessonProgress, ...summaryFields(stats), updatedAt: Date.now() }, {
      mergeFields: ['lessonProgress', ...summaryNames(currentData, stats)],
    });
    savedLessonProgress = lessonProgress;
  });
  if (await getLearnerDataRoute().catch(() => 'main' as const) === 'live') {
    await mirrorLessonProgressToLiveProject(userId, lessonProgressRows(savedLessonProgress)).catch(() => {});
  }
}

async function loadFallbackXpLedger(userId: string) {
  const backupDb = await routedLearningBackupDb();
  const snap = await getDoc(doc(backupDb, 'xpLedgers', userId));
  return { snap, ledger: cloudLedgerOf(snap.data()) };
}

async function mirrorXpLedgerToLiveProject(userId: string, ledger: CloudLedger, stats: CloudLearningStats) {
  if (ledger.xpSeq <= 0 && ledger.xp <= 0) return;
  await ensureAppDataSignIn();
  const backups = await learningBackupDatabases();
  if (backups.length === 0) return;
  await Promise.all(backups.map(async (backupDb) => {
    const mirrorKey = `${userId}:${backupDb === liveQuizDb ? 'live' : 'grate-apex-3'}`;
    if (ledger.xpSeq <= (mirroredXpSeq.get(mirrorKey) ?? -1)) return;
    let currentSeq = ledger.xpSeq;
    try {
      await runTransaction(backupDb, async (transaction) => {
        const ref = doc(backupDb, 'xpLedgers', userId);
        const current = await transaction.get(ref);
        if (current.exists()) {
          const saved = cloudLedgerOf(current.data());
          if (saved.xpSeq > ledger.xpSeq || (saved.xpSeq === ledger.xpSeq && saved.xp >= ledger.xp)) {
            currentSeq = Math.max(currentSeq, saved.xpSeq);
            return;
          }
        }
        transaction.set(ref, { ...ledger, ...summaryFields(stats), updatedAt: Date.now() }, {
          mergeFields: ['xp', 'xpEvents', 'xpSeq', 'streak', 'lastActivityDate', 'savedAt', 'updatedAt', ...Object.keys(streakFields(stats))],
        });
      });
    } catch (problem) {
      reportLiveBackupQuota(backupDb, problem);
      return;
    }
    mirroredXpSeq.set(mirrorKey, currentSeq);
  }));
}

/**
 * The server adds the XP (2026-12-24): it holds each reward to what it can be worth. Null when it
 * can't be asked just now (a local preview, a slow connection): the app then writes the ledger itself,
 * which the database allows only until the rules of 2026-12-24 are published; after that the entries
 * wait on the device and are sent again later.
 */
async function uploadXpThroughServer(uploads: readonly LedgerUpload[], stats: CloudLearningStats) {
  if (!uploads.length || !(await learnerOnLearningHome().catch(() => false))) return null;
  try {
    const data = await serverReward('xp-upload', { uploads, stats });
    return { ...cloudLedgerOf(data), duplicates: Array.isArray(data.duplicates) ? data.duplicates.map(String) : [], changed: data.changed === true, scored: data.scored === true };
  } catch (error) {
    console.warn('The server could not add the XP just now:', error);
    return null;
  }
}

async function uploadFallbackXpEvents(
  userId: string,
  uploads: readonly LedgerUpload[],
  stats: CloudLearningStats,
  floorXp?: number,
  seed?: CloudLedger
) {
  const backupDb = await routedLearningBackupDb();
  const ref = doc(backupDb, 'xpLedgers', userId);
  const result = await runTransaction(backupDb, async (transaction) => {
    const current = await transaction.get(ref);
    const stored = current.exists() ? cloudLedgerOf(current.data()) : emptyCloudLedger();
    const base = seed && (seed.xpSeq > stored.xpSeq || (seed.xpSeq === stored.xpSeq && seed.xp > stored.xp)) ? seed : stored;
    const next = applyUploads(base, uploads, floorXp);
    if (next.changed) transaction.set(ref, { xp: next.xp, xpEvents: next.xpEvents, xpSeq: next.xpSeq, ...summaryFields(stats), updatedAt: Date.now() }, {
      mergeFields: ['xp', 'xpEvents', 'xpSeq', ...summaryNames(current.data(), stats)],
    });
    return next;
  });
  return result;
}

async function getUserId(): Promise<string | null> {
  return auth.currentUser?.uid ?? null;
}

export async function getAuthenticatedLearningUserId(): Promise<string | null> {
  return getUserId();
}

// When the browser's storage is full, saves move to its bigger one (data/learning/cache-store.ts).
const cacheStore = createCacheStore(AsyncStorage, spareStore);
const LARGEST_RECORD = 'grateapex_question_history'; // up to 5,000 answers

export async function readLearningCache(key: string) {
  const userId = await getUserId();
  if (!userId) return cacheStore.read(key);

  const accountKey = `${key}:${userId}`;
  const accountValue = await cacheStore.read(accountKey);
  if (accountValue !== null) return accountValue;

  const legacyOwner = await AsyncStorage.getItem(LEGACY_CACHE_OWNER_KEY);
  if (legacyOwner && legacyOwner !== userId) return null;

  if (!legacyOwner) {
    await AsyncStorage.setItem(LEGACY_CACHE_OWNER_KEY, userId).catch(() => undefined);
  }
  const legacyValue = await cacheStore.read(key);
  if (legacyValue !== null) {
    await cacheStore.write(accountKey, legacyValue).catch(() => undefined);
  }
  return legacyValue;
}

export async function writeLearningCache(key: string, value: string) {
  const userId = await getUserId();
  const storageKey = userId ? `${key}:${userId}` : key;
  await cacheStore.write(storageKey, value, userId ? [LARGEST_RECORD, `${LARGEST_RECORD}:${userId}`] : [LARGEST_RECORD]);
}

export function subscribeToLearningAuthChanges(listener: (userId: string | null) => void) {
  return onAuthStateChanged(auth, (user) => {
    listener(user?.uid ?? null);
  });
}

function toMillis(value: any): number {
  if (!value) return Date.now();
  if (typeof value === 'number') return value;
  if (value?.toMillis) return value.toMillis();
  if (value?.toDate) return value.toDate().getTime();
  const parsed = Date.parse(String(value));
  return Number.isFinite(parsed) ? parsed : Date.now();
}

export function createLearningRecordId() {
  const cryptoApi = globalThis.crypto;
  if (cryptoApi?.randomUUID) return cryptoApi.randomUUID();

  const bytes = new Uint8Array(16);
  if (cryptoApi?.getRandomValues) {
    cryptoApi.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i += 1) {
      bytes[i] = Math.floor(Math.random() * 256);
    }
  }
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

// ─── Progress ────────────────────────────────────────────────────────

export async function loadCloudProgress(): Promise<CloudProgress | null> {
  const userId = await getUserId();
  if (!userId) return null;
  const learningRoute = await getLearnerDataRoute().catch(() => 'main' as const);
  const fallbackActive = learningRoute !== 'main';
  // Once the shared switch is set, avoid spending more reads on the original project.
  if (fallbackActive) {
    try {
      return await fallbackCloudProgress(userId);
    } catch (error) {
      console.warn('Could not load learning progress from the Live project:', error);
      return null;
    }
  }

  try {
    const progressDocRef = doc(db, 'progress', userId);
    const snap = await getDoc(progressDocRef);
    if (await getLearnerDataRoute().catch(() => 'main' as const) !== 'main') return await fallbackCloudProgress(userId);

    if (!snap.exists()) {
      return null;
    }

    const d = snap.data() || {};
    const ledger = cloudLedgerOf(d);
    // This app's own streak field, else the current streak from the original
    // app's daily activity (not the number of days ever studied).
    const streak = typeof d.streak === 'number' ? d.streak : streakFromDays(d.days);

    // The day the learner last studied. (savedAt is only when progress was last
    // saved — opening the app also saves — so it is a fallback for old documents.)
    const lastActivity = typeof d.lastActivityDate === 'string'
      ? d.lastActivityDate
      : d.savedAt?.toDate
        ? d.savedAt.toDate().toISOString().split('T')[0]
        : null;

    // Completions subcollection + earlier object entries in the shared map
    // (lesson-completions.ts); the original app's numbers are never read.
    const stored = await readCompletionDocs(userId);
    const completedLessons: CloudLessonRow[] = readCompletions(
      stored ? [...stored].map(([id, value]) => ({ id, data: value })) : [],
      d.lessons
    );
    const stats: CloudLearningStats = {
      total_xp: ledger.xp,
      current_streak: typeof d.streak === 'number' ? d.streak : streakFromDays(d.days),
      last_activity_date: typeof d.lastActivityDate === 'string' ? d.lastActivityDate : null,
      streak_freezes: Number(d.streakFreezes) || 0,
      freeze_weeks: Array.isArray(d.freezeWeeks) ? d.freezeWeeks.filter((week: unknown): week is string => typeof week === 'string') : [],
      lost_streak: d.lostStreak ?? null,
    };
    await Promise.all([
      mirrorXpLedgerToLiveProject(userId, ledger, stats).catch((error) => console.warn('Could not refresh the XP backup:', error)),
      mirrorLessonProgressToLiveProject(userId, completedLessons).catch((error) => console.warn('Could not refresh the lesson-progress backup:', error)),
    ]);

    return {
      stats: { ...stats, current_streak: streak, last_activity_date: lastActivity },
      completedLessons,
      streak: 'streakFreezes' in d || 'freezeWeeks' in d || 'lostStreak' in d
        ? {
            freezes: Number(d.streakFreezes) || 0,
            freezeWeeks: Array.isArray(d.freezeWeeks) ? d.freezeWeeks.filter((week: unknown): week is string => typeof week === 'string') : [],
            lost: d.lostStreak ?? null,
          }
        : undefined,
      ledger,
    };
  } catch (error) {
    if (isPrimaryFirestoreQuotaError(error)) {
      try {
        if (!fallbackActive) await activateLearningFailover('main');
        return await fallbackCloudProgress(userId);
      } catch (fallbackError) {
        console.warn('Could not switch learning progress to the Live project:', fallbackError);
      }
    }
    console.warn('Could not load learning progress from Firestore:', error);
    return null;
  }
}

async function fallbackCloudProgress(userId: string): Promise<CloudProgress> {
  let loaded: Awaited<ReturnType<typeof loadFallbackXpLedger>>;
  try {
    loaded = await loadFallbackXpLedger(userId);
  } catch (error) {
    if (await getLearnerDataRoute().catch(() => 'main' as const) !== 'live' || !isPrimaryFirestoreQuotaError(error)) throw error;
    await activateLearningFailover('live');
    loaded = await loadFallbackXpLedger(userId);
  }
  const { snap, ledger } = loaded;
  const d = snap.data() ?? {};
  return {
    stats: {
      total_xp: ledger.xp,
      current_streak: Number(d.streak) || 0,
      last_activity_date: typeof d.lastActivityDate === 'string' ? d.lastActivityDate : null,
      streak_freezes: Number(d.streakFreezes) || 0,
      freeze_weeks: Array.isArray(d.freezeWeeks) ? d.freezeWeeks.filter((week: unknown): week is string => typeof week === 'string') : [],
      lost_streak: d.lostStreak ?? null,
    },
    completedLessons: lessonProgressRows(d.lessonProgress),
    streak: {
      freezes: Number(d.streakFreezes) || 0,
      freezeWeeks: Array.isArray(d.freezeWeeks) ? d.freezeWeeks.filter((week: unknown): week is string => typeof week === 'string') : [],
      lost: d.lostStreak ?? null,
    },
    ledger,
  };
}

export type AccountStreak = { day: string | null; streak: number; freezes: number; freezeWeeks: string[]; lost: unknown };

function accountStreakOf(d: Record<string, unknown> | undefined): AccountStreak {
  return {
    day: typeof d?.lastActivityDate === 'string' ? d.lastActivityDate : null,
    streak: Number(d?.streak) || 0,
    freezes: Number(d?.streakFreezes) || 0,
    freezeWeeks: Array.isArray(d?.freezeWeeks) ? d.freezeWeeks.filter((week: unknown): week is string => typeof week === 'string') : [],
    lost: d?.lostStreak ?? null,
  };
}

/** Live XP updates after the account-wide quota switch has moved the ledger. */
export function watchCloudXpLedger(userId: string, onChange: (ledger: CloudLedger, completedLessons: CloudLessonRow[], streak: AccountStreak) => void, onError?: (error: Error) => void) {
  let active = true;
  let stop: Unsubscribe | null = null;
  let currentProject: 'main' | 'live' | 'grate-apex-3' | null = null;
  const stopRoute = watchLearnerDataRoute((route) => {
    if (!active || currentProject === route.learningRoute) return;
    stop?.();
    currentProject = route.learningRoute;
    const targetDb = route.learningRoute === 'grate-apex-3' ? grateApex3Db : route.learningRoute === 'live' ? liveQuizDb : db;
    stop = onSnapshot(doc(targetDb, route.learningRoute === 'main' ? 'progress' : 'xpLedgers', userId), (snapshot) => {
      if (snapshot.metadata.fromCache) return;
      const data = snapshot.data();
      onChange(route.learningRoute === 'main' ? cloudLedgerOf(data) : cloudLedgerOf(data), route.learningRoute === 'main'
        ? []
        : lessonProgressRows(data?.lessonProgress), accountStreakOf(data));
    }, (error) => {
      if (isPrimaryFirestoreQuotaError(error)) {
        void activateLearningFailover(route.learningRoute === 'main' ? 'main' : 'live').catch((fallbackError) => onError?.(fallbackError instanceof Error ? fallbackError : new Error('Could not switch learning data projects.')));
      } else onError?.(error);
    });
  });
  return () => {
    active = false;
    stop?.();
    stopRoute();
  };
}

// progress/{uid}/completions as a map, or null when it can't be read — for
// example while its rule is not deployed (then nothing can be stored there).
// One read per completed lesson, so it is read once and kept for a while
// (2026-10-26: reading it on every sync helped use up the free plan's daily
// reads); what this device writes is added to the kept copy.
const COMPLETIONS_KEEP_MS = 30 * 60_000;
let completionsCache: { userId: string; route: LearningStore['route']; at: number; stored: Map<string, StoredCompletion> } | null = null;

/** Another device completed a lesson: the next sync reads the completions again. */
export function forgetCompletionsCache() {
  completionsCache = null;
}

async function readCompletionDocs(userId: string): Promise<Map<string, StoredCompletion> | null> {
  const route = await getLearnerDataRoute().catch(() => null);
  if (completionsCache && completionsCache.userId === userId
    && (route === null || route === completionsCache.route)
    && Date.now() - completionsCache.at < COMPLETIONS_KEEP_MS) {
    return new Map(completionsCache.stored);
  }
  try {
    const store = await learningStore();
    if (store.route !== 'main') {
      const root = await getDoc(learningRootDoc(store, userId));
      const stored = new Map<string, StoredCompletion>();
      Object.entries(lessonProgressMap(root.data()?.lessonProgress)).forEach(([lessonId, completedAt]) => {
        stored.set(lessonId, { completedAt: Number(completedAt) || 0, xp: 0 });
      });
      completionsCache = { userId, route: store.route, at: Date.now(), stored: new Map(stored) };
      return stored;
    }
    const snap = await getDocs(learningSubcollection(store, userId, 'completions'));
    const stored = new Map<string, StoredCompletion>();
    snap.docs.forEach((item) => {
      const data = item.data();
      stored.set(item.id, { completedAt: Number(data.completedAt) || 0, xp: Number(data.xp) || 0 });
    });
    completionsCache = { userId, route: store.route, at: Date.now(), stored: new Map(stored) };
    return stored;
  } catch {
    return null;
  }
}

function rememberCompletions(userId: string, writes: readonly { lessonId: string; completedAt: number; xp: number }[]) {
  if (completionsCache?.userId !== userId) return;
  for (const write of writes) completionsCache.stored.set(write.lessonId, { completedAt: write.completedAt, xp: write.xp });
}

const isPermissionDenied = (error: unknown) => (error as { code?: string } | null)?.code === 'permission-denied';

// Deletes every document in one of the learner's own subcollections. A path
// the rules don't open can't hold anything, so "permission denied" on the
// listing means there is nothing to delete.
async function deleteOwnSubcollection(userId: string, name: 'completions' | 'attempts' | 'questionAttempts' | 'learningEvents') {
  if (name === 'completions') completionsCache = null;
  let snap;
  try {
    const store = await learningStore();
    snap = await getDocs(learningSubcollection(store, userId, name));
  } catch (error) {
    if (isPermissionDenied(error)) return;
    throw error;
  }
  for (let i = 0; i < snap.docs.length; i += 400) {
    const store = await learningStore();
    const batch = writeBatch(store.database);
    snap.docs.slice(i, i + 400).forEach((item) => batch.delete(item.ref));
    await batch.commit();
  }
}

/**
 * Clear this app's learning records for the signed-in learner: its lesson
 * completions, quiz attempts, XP and streak. The original app's own fields in
 * the shared document (cards, seen, terms, days, its lesson section counts…)
 * are left untouched. XP is one shared number, so it is reset too.
 */
export async function resetCloudLearningProgress() {
  const userId = await getUserId();
  if (!userId) throw new Error('Sign in before resetting your learning progress.');

  let fallbackActive = await getLearnerDataRoute().catch(() => 'main' as const) !== 'main';
  try {
    if (fallbackActive) throw new Error('Learning data is already routed to its backup project.');
    await deleteOwnSubcollection(userId, 'completions');
    await deleteOwnSubcollection(userId, 'attempts');
    await deleteOwnSubcollection(userId, 'questionAttempts');
    await deleteOwnSubcollection(userId, 'learningEvents');

    const progressDocRef = doc(db, 'progress', userId);
    const snap = await getDoc(progressDocRef);
    const update: Record<string, unknown> = {
      xp: 0,
      xpEvents: deleteField(),
      xpSeq: deleteField(),
      questionAttempts: deleteField(),
      learningEvents: deleteField(),
      streak: 0,
      lastActivityDate: null,
      savedAt: serverTimestamp(),
      updatedAt: Date.now(),
    };
    // Earlier completions this app stored in the shared map (objects only).
    for (const lessonId of appLessonIdsInSharedMap(snap.data()?.lessons)) {
      update[`lessons.${lessonId}`] = deleteField();
    }
    if (snap.exists()) await updateDoc(progressDocRef, update);
  } catch (error) {
    if (!fallbackActive && !isPrimaryFirestoreQuotaError(error)) throw error;
    if (!fallbackActive) await activateLearningFailover('main');
    fallbackActive = true;
  }
  if (fallbackActive || liveQuizFirebaseConfigured || grateApex3FirebaseConfigured) {
    try {
      let backupDb = await routedLearningBackupDb();
      let resetSeq = 0;
      const reset = async () => runTransaction(backupDb, async (transaction) => {
        const ref = doc(backupDb, 'xpLedgers', userId);
        const current = await transaction.get(ref);
        resetSeq = cloudLedgerOf(current.data()).xpSeq + 1;
        transaction.set(ref, {
          xp: 0,
          xpEvents: {},
          xpSeq: resetSeq,
          streak: 0,
          lastActivityDate: null,
          streakFreezes: 0,
          freezeWeeks: [],
          lostStreak: null,
          lessonProgress: {},
          savedAt: serverTimestamp(),
          updatedAt: Date.now(),
        }, {
          mergeFields: ['xp', 'xpEvents', 'xpSeq', 'streak', 'lastActivityDate', 'streakFreezes', 'freezeWeeks', 'lostStreak', 'lessonProgress', 'savedAt', 'updatedAt'],
        });
      });
      try {
        // The server clears the XP (the app may not change it); the app does it itself only where the server can't.
        const cleared = await serverReward('xp-reset').then(() => true, () => false);
        if (!cleared) await reset();
      } catch (error) {
        if (backupDb !== liveQuizDb || !isPrimaryFirestoreQuotaError(error)) throw error;
        await activateLearningFailover('live');
        backupDb = grateApex3Db;
        await reset();
      }
      for (const key of mirroredXpSeq.keys()) if (key.startsWith(`${userId}:`)) mirroredXpSeq.delete(key);
      for (const key of mirroredLessonProgress.keys()) if (key.startsWith(`${userId}:`)) mirroredLessonProgress.delete(key);
    } catch (error) {
      if (fallbackActive) throw error;
      console.warn('Could not reset the XP backup project:', error);
    }
  }
}

/**
 * The learner's public leaderboard entry, scores/{uid} — the same entry the
 * original app shows. Only fields both apps agree on are written (merged, so
 * the original app's answered/accuracy/courseXp stay as they are); the rules
 * require the real username. Skipped until the learner has a username.
 */
async function saveLeaderboardSummary(userId: string, totalXp: number, stats?: CloudLearningStats) {
  try {
    const profile = (await getDoc(doc(db, 'users', userId))).data();
    const username = profile?.username;
    if (typeof username !== 'string' || !/^[a-z0-9_]{3,20}$/.test(username)) return;
    const scoreRef = doc(db, 'scores', userId);
    await runTransaction(db, async (transaction) => {
      const current = await transaction.get(scoreRef);
      // The account's XP as it is (2026-11-14): it used to keep the highest figure ever
      // written, which left the leaderboard above the account after a penalty or a reset.
      const xp = Math.min(1_000_000, Math.max(0, Math.round(totalXp)));
      transaction.set(scoreRef, {
        username,
        xp,
        hall: typeof profile?.hall === 'string' ? profile.hall : '',
        semester: profile?.semester === 2 ? 2 : 1,
        // Friends see this streak; streakDay (the last study day) lets them tell when it has lapsed.
        ...(stats ? { streak: Math.max(0, Math.floor(stats.current_streak)), streakDay: stats.last_activity_date ?? '', streakFreezes: stats.streak_freezes ?? 0 } : {}),
        updatedAt: Date.now(),
      }, { merge: true });
    });
  } catch (error) {
    console.warn('Could not update the leaderboard entry:', error);
  }
}

/** The streak and activity fields every progress save carries (never the XP: see uploadCloudXpEvents). */
function summaryFields(stats: CloudLearningStats) {
  return {
    streak: stats.current_streak,
    lastActivityDate: stats.last_activity_date,
    ...streakFields(stats),
    savedAt: serverTimestamp(),
    updatedAt: Date.now(),
  };
}

export async function saveCloudProgress(
  completedLessons: { lessonId: string; xp: number; completedAt?: number }[],
  stats: CloudLearningStats
) {
  const userId = await getUserId();
  if (!userId) return;
  let fallbackActive = await getLearnerDataRoute().catch(() => 'main' as const) !== 'main';
  if (fallbackActive) {
    try {
      await saveFallbackLearningProgress(userId, completedLessons, stats);
    } catch (error) {
      if (await getLearnerDataRoute().catch(() => 'main' as const) === 'live' && isPrimaryFirestoreQuotaError(error)) {
        try {
          await activateLearningFailover('live');
          await saveFallbackLearningProgress(userId, completedLessons, stats);
          return;
        } catch (fallbackError) {
          console.warn('Could not save learning progress to the GrAte Apex 3 project:', fallbackError);
        }
      } else console.warn('Could not save learning progress to the backup project:', error);
    }
    return;
  }

  try {
    // Only this app's own fields, merged: the shared `lessons` map is not written, and the
    // XP is not either (2026-11-14): it is a sum of the events in the shared ledger, changed
    // only by uploadCloudXpEvents. Before, every save wrote "the higher of the account's and
    // this device's total", which undid penalties and paid day rewards once per device.
    const progressDocRef = doc(db, 'progress', userId);
    await setDoc(
      progressDocRef,
      {
        // How many lessons are done: another device that sees more than it has reads them again.
        ...(completedLessons.length ? { lessonsDone: completedLessons.length } : {}),
        ...summaryFields(stats),
      },
      { merge: true }
    );
    if (completedLessons.length === 0) return;

    const stored = await readCompletionDocs(userId);
    if (stored) {
      const writes = completionWrites(completedLessons, stored);
      for (let i = 0; i < writes.length; i += 400) {
        const batch = writeBatch(db);
        writes.slice(i, i + 400).forEach((write) =>
          batch.set(doc(db, 'progress', userId, 'completions', write.lessonId), { ...write, savedAt: serverTimestamp() })
        );
        await batch.commit();
      }
      rememberCompletions(userId, writes);
      await mirrorLessonProgressToLiveProject(userId, [
        ...[...stored].map(([lessonId, value]) => ({ lessonId, completedAt: value.completedAt || null })),
        ...completedLessons.map((lesson) => ({ lessonId: lesson.lessonId, completedAt: lesson.completedAt ?? null })),
      ]).catch((error) => console.warn('Could not refresh the lesson-progress backup:', error));
      return;
    }

    // The completions rule is not deployed yet: keep the earlier, protected
    // behaviour (this app's objects in the shared map; numbers never replaced).
    const snap = await getDoc(progressDocRef);
    // Never the original app's own lessons: that map holds its section counts.
    await setDoc(progressDocRef, { lessons: mergeAppLessons(snap.data()?.lessons, completedLessons.filter((lesson) => !isLegacyLessonId(lesson.lessonId))) }, { merge: true });
    await mirrorLessonProgressToLiveProject(userId, [
      ...readCompletions([], snap.data()?.lessons),
      ...completedLessons.map((lesson) => ({ lessonId: lesson.lessonId, completedAt: lesson.completedAt ?? null })),
    ])
      .catch((error) => console.warn('Could not refresh the lesson-progress backup:', error));
  } catch (error) {
    if (isPrimaryFirestoreQuotaError(error)) {
      try {
        await activateLearningFailover('main');
        await saveFallbackLearningProgress(userId, completedLessons, stats);
        return;
      } catch (fallbackError) {
        console.warn('Could not save learning progress to the backup project:', fallbackError);
      }
    }
    console.warn('Could not save learning progress to Firestore:', error);
  }
}

export type LedgerUploadResult = CloudLedger & { duplicates: string[] };

/**
 * Records XP events on the account, in one transaction (data/learning/xp-ledger.ts,
 * `applyUploads`): a key the account already holds is a duplicate — paid on another
 * device, not paid again — and a new one is added to the account's XP. Returns the
 * account ledger as committed (null when signed out). Throws when offline, so the
 * caller keeps the entries and tries again later. One read and one write however
 * many entries are sent, so a device coming back online costs the same as one award.
 */
export async function uploadCloudXpEvents(uploads: readonly LedgerUpload[], stats: CloudLearningStats, floorXp?: number, seed?: CloudLedger): Promise<LedgerUploadResult | null> {
  const userId = await getUserId();
  if (!userId) return null;
  let fallbackActive = await getLearnerDataRoute().catch(() => 'main' as const) !== 'main';
  let result: CloudLedger & { duplicates: string[]; changed: boolean };
  const byServer = await uploadXpThroughServer(uploads, stats);
  if (byServer) {
    if (byServer.changed && !byServer.scored) void saveLeaderboardSummary(userId, byServer.xp, { ...stats, total_xp: byServer.xp });
    return { xp: byServer.xp, xpEvents: byServer.xpEvents, xpSeq: byServer.xpSeq, duplicates: byServer.duplicates };
  }
  if (fallbackActive) {
    try {
      result = await uploadFallbackXpEvents(userId, uploads, stats, floorXp, seed);
    } catch (error) {
      if (await getLearnerDataRoute().catch(() => 'main' as const) !== 'live' || !isPrimaryFirestoreQuotaError(error)) throw error;
      await activateLearningFailover('live');
      result = await uploadFallbackXpEvents(userId, uploads, stats, floorXp, seed);
    }
    if (await getLearnerDataRoute().catch(() => 'main' as const) === 'live') {
      void mirrorXpLedgerToLiveProject(userId, result, stats).catch(() => {});
    }
  } else {
    const progressDocRef = doc(db, 'progress', userId);
    try {
      result = await runTransaction(db, async (transaction) => {
        const current = await transaction.get(progressDocRef);
        const next = applyUploads(cloudLedgerOf(current.data()), uploads, floorXp);
        if (next.changed) {
          // The event map is replaced whole (mergeFields), so entries trimmed from it go;
          // keys hold ':' and are written as plain object keys, never as field paths.
          transaction.set(
            progressDocRef,
            { xp: next.xp, xpEvents: next.xpEvents, xpSeq: next.xpSeq, ...summaryFields(stats) },
            { mergeFields: ['xp', 'xpEvents', 'xpSeq', ...summaryNames(current.data(), stats)] }
          );
        }
        return next;
      });
      await mirrorXpLedgerToLiveProject(userId, result, stats).catch((error) => console.warn('Could not refresh the XP backup:', error));
    } catch (error) {
      if (!isPrimaryFirestoreQuotaError(error)) throw error;
      await activateLearningFailover('main');
      fallbackActive = true;
      result = await uploadFallbackXpEvents(userId, uploads, stats, floorXp, seed);
    }
  }
  // The leaderboard summary stays in the main project with the rest of the social side. A learner
  // whose records live in grate-apex-live keeps it current too (2026-12-13); during a quota
  // switch it waits, as before.
  if (result.changed && (!fallbackActive || await learnerOnLearningHome().catch(() => false))) {
    void saveLeaderboardSummary(userId, result.xp, { ...stats, total_xp: result.xp });
  }
  return { xp: result.xp, xpEvents: result.xpEvents, xpSeq: result.xpSeq, duplicates: result.duplicates };
}

// ─── Quiz attempts ───────────────────────────────────────────────────
// One document per attempt at progress/{uid}/attempts/{attemptId}, private to
// the learner (firestore.grate-apex.rules). `scores/{uid}` is only the public leaderboard
// summary and never holds attempts.

export async function loadCloudQuizAttempts(since: number | null = null): Promise<CloudRead<CloudQuizAttempt>> {
  const userId = await getUserId();
  if (!userId) return failedRead();

  try {
    const store = await learningStore();
    const base = learningSubcollection(store, userId, 'attempts');
    const attemptsQuery = since === null ? query(base, orderBy('completedAt', 'desc'), limit(200)) : savedAfter(base, since, 200);
    const snap = await getDocs(attemptsQuery);

    const attempts = snap.docs.map((docSnap) => {
      const d = docSnap.data();
      return {
        id: docSnap.id,
        attemptType: d.attemptType || d.attempt_type || 'lesson',
        courseId: d.courseId || d.course_id || null,
        lessonId: d.lessonId || d.lesson_id || null,
        score: Number(d.score || 0),
        total: Number(d.total || 0),
        percentage: Number(d.percentage || 0),
        timeSeconds: Number(d.timeSeconds || d.time_seconds || 0),
        wrongConcepts: d.wrongConcepts || d.wrong_concepts || [],
        wrongQuestionIds: d.wrongQuestionIds || d.wrong_question_ids || [],
        practice: Boolean(d.practice),
        completedAt: toMillis(d.completedAt || d.completed_at),
      };
    });
    if (store.route !== 'grate-apex-3') {
      void mirrorLearningSubcollection(userId, 'attempts', snap.docs.map((item) => ({ id: item.id, data: item.data() } as { id: string; data: Record<string, unknown> })));
    }
    return { rows: attempts, cursor: newestSaved(snap.docs), ok: !snap.metadata.fromCache };
  } catch (error) {
    const store = await learningStore();
    if (store.route !== 'grate-apex-3' && isPrimaryFirestoreQuotaError(error)) {
      try {
        await activateLearningFailover(store.route === 'main' ? 'main' : 'live');
        return loadCloudQuizAttempts();
      } catch {
        // Keep the existing offline-safe empty result below.
      }
    }
    console.warn('Could not load quiz attempts from Firestore:', error);
    return failedRead();
  }
}

export async function saveCloudQuizAttempt(attempt: CloudQuizAttempt): Promise<boolean> {
  const userId = await getUserId();
  if (!userId || attempt.total <= 0) return false;

  const data = {
    id: attempt.id,
    userId,
    attemptType: attempt.attemptType,
    courseId: attempt.courseId,
    lessonId: attempt.lessonId,
    score: attempt.score,
    total: attempt.total,
    percentage: attempt.percentage,
    timeSeconds: attempt.timeSeconds,
    wrongConcepts: attempt.wrongConcepts,
    wrongQuestionIds: attempt.wrongQuestionIds,
    practice: attempt.practice,
    completedAt: attempt.completedAt,
    savedAt: serverTimestamp(),
  };
  try {
    let store = await learningStore();
    const attemptRef = doc(store.database, store.root, userId, 'attempts', attempt.id);
    // Create only: the rules never let an attempt change, so sending the same
    // attempt again (retry, second device) can't make a copy or alter it.
    // Exactly the fields the rules allow — no XP.
    await setDoc(attemptRef, data);
    if (store.route !== 'grate-apex-3') void mirrorLearningSubcollection(userId, 'attempts', [{ id: attempt.id, data }]);
    return true;
  } catch (error) {
    const route = await getLearnerDataRoute().catch(() => 'main' as const);
    if (isPrimaryFirestoreQuotaError(error) && route !== 'grate-apex-3') {
      try {
        await activateLearningFailover(route === 'main' ? 'main' : 'live');
        const store = await learningStore();
        await setDoc(doc(store.database, store.root, userId, 'attempts', attempt.id), data);
        return true;
      } catch {
        // Try the idempotent lookup below before reporting failure.
      }
    }
    // Already saved earlier counts as saved.
    try {
      const store = await learningStore();
      if ((await getDoc(doc(store.database, store.root, userId, 'attempts', attempt.id))).exists()) return true;
    } catch {
      // fall through
    }
    console.warn('Could not save quiz attempt to Firestore:', error);
    return false;
  }
}

// ─── Question attempts ───────────────────────────────────────────────

function questionAttemptOf(id: string, value: Record<string, any>): CloudQuestionAttempt | null {
  if (
    typeof value.questionId !== 'string' ||
    typeof value.topicId !== 'string' ||
    typeof value.lessonId !== 'string' ||
    typeof value.concept !== 'string' ||
    typeof value.correct !== 'boolean' ||
    typeof value.attemptedAt === 'undefined' ||
    typeof value.mode !== 'string'
  ) return null;
  return {
    id,
    questionId: value.questionId,
    topicId: value.topicId,
    lessonId: value.lessonId,
    concept: value.concept,
    correct: value.correct,
    attemptedAt: toMillis(value.attemptedAt),
    mode: value.mode as AttemptMode,
  };
}

// Answers are kept a day at a time (data/question-attempt-days.ts): reading a learner's history is a few
// reads, and a batch of answers is one write. Before this each answer was its own document (a write and a
// read per answer, 5,000 reads to load), which used up grate-apex-live's free daily allowance.
let deepLoadNext = true;

async function readAttemptDays(store: LearningStore, userId: string, days: number, since: number | null) {
  const base = collection(store.database, store.root, userId, ATTEMPT_DAYS);
  try {
    const [mark, snap] = await Promise.all([
      getDoc(doc(store.database, store.root, userId, ATTEMPT_DAYS, MIGRATED_MARK)),
      getDocs(since === null ? query(base, orderBy('day', 'desc'), limit(days)) : savedAfter(base, since, days)),
    ]);
    return {
      rows: snap.docs.flatMap((item) => rowsOfDay(item.data())), migratedAt: mark.exists() ? toMillis(mark.data()?.at) || 1 : null,
      unavailable: false, cursor: newestSaved(snap.docs), ok: !snap.metadata.fromCache,
    };
  } catch (error) {
    // The rules for the day documents are not published yet: carry on the old way.
    if ((error as { code?: string })?.code === 'permission-denied') return { rows: [] as AttemptRow[], migratedAt: null, unavailable: true, cursor: 0, ok: false };
    throw error;
  }
}

/** The older one-document-per-answer records (all of them before the move into days; only newer ones after). */
async function readLegacyAttempts(store: LearningStore, userId: string, after: number | null, since: number | null): Promise<CloudQuestionAttempt[]> {
  const base = learningSubcollection(store, userId, 'questionAttempts');
  const snap = await getDocs(
    after === null
      ? query(base, orderBy('attemptedAt', 'asc'), limit(QUESTION_ATTEMPT_LIMIT))
      : since !== null
        ? savedAfter(base, since, 500)
        : query(base, where('attemptedAt', '>', after - MIGRATION_SLACK_MS), orderBy('attemptedAt', 'asc'), limit(500)),
  );
  return snap.docs.flatMap((item) => {
    const attempt = questionAttemptOf(item.id, item.data());
    return attempt ? [attempt] : [];
  });
}

/** Copies the older records into day documents, once (best effort: it is tried again at the next load). */
async function migrateAttemptsToDays(store: LearningStore, userId: string, rows: readonly CloudQuestionAttempt[]) {
  try {
    const groups = [...groupByDay(rows)];
    for (let i = 0; i < groups.length || i === 0; i += 400) {
      const batch = writeBatch(store.database);
      for (const [day, list] of groups.slice(i, i + 400)) {
        batch.set(doc(store.database, store.root, userId, ATTEMPT_DAYS, day), { day, attempts: arrayUnion(...list.map(storable)), savedAt: serverTimestamp() }, { merge: true });
      }
      if (i + 400 >= groups.length) batch.set(doc(store.database, store.root, userId, ATTEMPT_DAYS, MIGRATED_MARK), { at: serverTimestamp() });
      await batch.commit();
    }
  } catch (error) {
    console.warn('Could not move answers into day documents yet:', error);
  }
}

export async function loadCloudQuestionAttempts(since: number | null = null): Promise<CloudRead<CloudQuestionAttempt>> {
  const userId = await getUserId();
  if (!userId) return failedRead();

  try {
    const store = await learningStore();
    const deep = deepLoadNext;
    const days = deep ? DAYS_ON_FIRST_LOAD : DAYS_ON_LATER_LOADS;
    const [legacyRoot, inDays, overflow] = await Promise.all([
      getDoc(learningRootDoc(store, userId)),
      readAttemptDays(store, userId, days, since),
      readOverflowAttempts(userId, days, since),
    ]);
    // Once moved into days, only answers newer than the move (made by an older app version) are read from
    // the old place; before that, all of them, and then they are moved.
    const older = await readLegacyAttempts(store, userId, inDays.migratedAt, since);
    if (inDays.migratedAt === null && !inDays.unavailable && deep && since === null) void migrateAttemptsToDays(store, userId, older);
    const fromRoot: CloudQuestionAttempt[] = [];
    for (const item of legacyRoot.data()?.questionAttempts ?? []) {
      if (item?.id && typeof item.id === 'string') {
        const attempt = questionAttemptOf(item.id, item);
        if (attempt) fromRoot.push(attempt);
      }
    }
    deepLoadNext = false;
    const rows = mergeById<CloudQuestionAttempt>(fromRoot, older, inDays.rows as CloudQuestionAttempt[], (overflow ?? []) as CloudQuestionAttempt[]).slice(-QUESTION_ATTEMPT_LIMIT);
    return { rows, cursor: inDays.cursor, ok: inDays.ok && overflow !== null };
  } catch (error) {
    const store = await learningStore();
    if (store.route !== 'grate-apex-3' && isPrimaryFirestoreQuotaError(error)) {
      try {
        await activateLearningFailover(store.route === 'main' ? 'main' : 'live');
        return loadCloudQuestionAttempts();
      } catch {
        // Preserve the existing offline-safe empty result below.
      }
    }
    console.warn('Could not load question attempts from Firestore:', error);
    return failedRead();
  }
}

// Answers wait here a little (a batch is written after a short pause, or when the app is left), so a
// learner who answers 30 questions causes a write or two, not 30.
const attemptQueue = new AttemptQueue();
let quietTimer: ReturnType<typeof setTimeout> | null = null;
let maxTimer: ReturnType<typeof setTimeout> | null = null;
let flushing: Promise<void> = Promise.resolve();

function scheduleAttemptFlush() {
  if (quietTimer) clearTimeout(quietTimer);
  quietTimer = setTimeout(() => void flushCloudQuestionAttempts(), FLUSH_QUIET_MS);
  if (!maxTimer) maxTimer = setTimeout(() => void flushCloudQuestionAttempts(), FLUSH_MAX_MS);
}

/** Queues answers to be saved (see above). Does not wait for the write: the device keeps its own copy. */
export async function saveCloudQuestionAttempts(attempts: CloudQuestionAttempt[]) {
  if (attempts.length === 0) return;
  const userId = await getUserId();
  if (!userId) return;
  attemptQueue.add(userId, attempts);
  scheduleAttemptFlush();
}

async function writeDay(store: LearningStore, userId: string, groups: ReadonlyMap<string, readonly AttemptRow[]>) {
  const batch = writeBatch(store.database);
  for (const [day, rows] of groups) {
    batch.set(doc(store.database, store.root, userId, ATTEMPT_DAYS, day), { day, attempts: arrayUnion(...rows.map(storable)), savedAt: serverTimestamp() }, { merge: true });
  }
  await batch.commit();
}

/** The old way, one document per answer: used only until the day documents' rules are published. */
async function writeEach(store: LearningStore, userId: string, rows: readonly AttemptRow[]) {
  await Promise.all(rows.map(async (attempt) => {
    const ref = doc(store.database, store.root, userId, 'questionAttempts', attempt.id);
    if ((await getDoc(ref)).exists()) return;
    await setDoc(ref, { ...attempt, savedAt: serverTimestamp() });
  }));
}

async function saveAttemptRows(userId: string, rows: readonly AttemptRow[]) {
  const groups = groupByDay(rows);
  let store = await learningStore();
  // grate-apex-live said no for lack of writes: until it resets, the answers go to grate-apex-8.
  if (store.route === 'live' && (await liveWritesExhausted())) {
    if (await writeOverflowDays(userId, groups)) return;
  }
  try {
    await writeDay(store, userId, groups);
  } catch (error) {
    const code = (error as { code?: string })?.code;
    if (code === 'permission-denied') {
      await writeEach(store, userId, rows);
      return;
    }
    if (!isPrimaryFirestoreQuotaError(error)) throw error;
    // Out of writes. A learner still on the main project moves to the learning home as before.
    if (store.route === 'main') {
      try {
        await activateLearningFailover('main');
        store = await learningStore();
        await writeDay(store, userId, groups);
        return;
      } catch (second) {
        if (!isPrimaryFirestoreQuotaError(second) && !(second instanceof Error && second.name === 'LearningQuotaError')) throw second;
      }
    }
    await markLiveWritesExhausted();
    if (await writeOverflowDays(userId, groups)) return;
    throw error;
  }
}

/** Writes what is waiting now (also when the app is hidden or closed). Safe to call at any time. */
export function flushCloudQuestionAttempts(): Promise<void> {
  if (quietTimer) { clearTimeout(quietTimer); quietTimer = null; }
  if (maxTimer) { clearTimeout(maxTimer); maxTimer = null; }
  const run = async () => {
    const userId = await getUserId();
    if (!userId) return;
    const rows = attemptQueue.take(userId);
    if (rows.length === 0) return;
    try {
      await saveAttemptRows(userId, rows);
    } catch (error) {
      console.warn('Could not save question attempts to Firestore (kept on this device, tried again soon):', error);
      attemptQueue.putBack(userId, rows);
      if (quietTimer) clearTimeout(quietTimer);
      quietTimer = setTimeout(() => void flushCloudQuestionAttempts(), 5 * 60_000);
    }
  };
  flushing = flushing.then(run, run);
  return flushing;
}

// Leaving the app writes what is waiting.
if (typeof document !== 'undefined' && typeof document.addEventListener === 'function') {
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') void flushCloudQuestionAttempts(); });
  if (typeof window !== 'undefined') window.addEventListener('pagehide', () => void flushCloudQuestionAttempts());
}
AppState.addEventListener('change', (state) => { if (state !== 'active') void flushCloudQuestionAttempts(); });

/** How far back a watcher looks when nothing says how far this device has read. */
const WATCH_BACK_MS = 60 * 60_000;

/** Receives newly saved question attempts from the learner's other devices. */
export function watchCloudQuestionAttempts(userId: string, onChange: (attempts: CloudQuestionAttempt[]) => void, since = Date.now() - WATCH_BACK_MS) {
  let active = true;
  let stop: Unsubscribe | null = null;
  let currentRoute: string | null = null;
  const stopOverflow = watchOverflowAttempts(userId, (rows) => { if (active) onChange(rows as CloudQuestionAttempt[]); }, since);
  const stopRoute = watchLearnerDataRoute(({ learningRoute }) => {
    if (!active || currentRoute === learningRoute) return;
    currentRoute = learningRoute;
    stop?.();
    void learningStore().then(async (store) => {
      if (!active || currentRoute !== learningRoute) return;
      // Only once the answers are in day documents (a few reads); before that the load does the work.
      const mark = await getDoc(doc(store.database, store.root, userId, ATTEMPT_DAYS, MIGRATED_MARK)).catch(() => null);
      if (!active || currentRoute !== learningRoute || !mark?.exists()) return;
      stop = onSnapshot(
        savedAfter(collection(store.database, store.root, userId, ATTEMPT_DAYS), since, 30),
        (snap) => {
          if (snap.metadata.fromCache) return;
          onChange(snap.docs.flatMap((item) => rowsOfDay(item.data()) as CloudQuestionAttempt[]));
        },
        (error) => {
          if (isPrimaryFirestoreQuotaError(error)) void activateLearningFailover(learningRoute === 'main' ? 'main' : 'live').catch(() => {});
        }
      );
    }).catch(() => {});
  });
  return () => { active = false; stop?.(); stopOverflow(); stopRoute(); };
}

// ─── Review schedule (projection of the memory model) ────────────────

export async function loadCloudReviewItems(): Promise<CloudReviewItem[]> {
  const userId = await getUserId();
  if (!userId) return [];

  try {
    const store = await learningStore();
    const progressDocRef = learningRootDoc(store, userId);
    const snap = await getDoc(progressDocRef);
    const d = snap.data();
    const items = d?.reviewSchedule || [];
    const result = items.map((item: any) => ({
      ...item,
      dueAt: toMillis(item.dueAt),
      lastReviewedAt: toMillis(item.lastReviewedAt),
      firstTrackedAt: toMillis(item.firstTrackedAt),
    }));
    if (store.route !== 'grate-apex-3' && Array.isArray(items)) void mirrorLearningRootFields(userId, { reviewSchedule: items });
    return result;
  } catch (error) {
    const store = await learningStore();
    if (store.route !== 'grate-apex-3' && isPrimaryFirestoreQuotaError(error)) {
      try {
        await activateLearningFailover(store.route === 'main' ? 'main' : 'live');
        return loadCloudReviewItems();
      } catch {
        // Keep the existing offline-safe empty result below.
      }
    }
    console.warn('Could not load review items from Firestore:', error);
    return [];
  }
}

export async function saveCloudReviewItems(items: CloudReviewItem[]) {
  if (items.length === 0) return;
  const userId = await getUserId();
  if (!userId) return;

  try {
    let store = await learningStore();
    const write = async () => setDoc(learningRootDoc(store, userId), { reviewSchedule: items, updatedAt: Date.now() }, { merge: true });
    try {
      await write();
    } catch (error) {
      if (store.route === 'grate-apex-3' || !isPrimaryFirestoreQuotaError(error)) throw error;
      await activateLearningFailover(store.route === 'main' ? 'main' : 'live');
      store = await learningStore();
      await write();
    }
    if (store.route !== 'grate-apex-3') void mirrorLearningRootFields(userId, { reviewSchedule: items });
  } catch (error) {
    console.warn('Could not save review items to Firestore:', error);
  }
}

// ─── Learning events ─────────────────────────────────────────────────

function learningEventOf(id: string, value: Record<string, any>): CloudLearningEvent | null {
  if (
    typeof value.type !== 'string' ||
    typeof value.at === 'undefined' ||
    (value.topicId !== null && typeof value.topicId !== 'string') ||
    (value.lessonId !== null && typeof value.lessonId !== 'string') ||
    (value.refId !== null && typeof value.refId !== 'string') ||
    (value.data !== null && (typeof value.data !== 'object' || Array.isArray(value.data)))
  ) return null;
  return { id, type: value.type, at: toMillis(value.at), topicId: value.topicId, lessonId: value.lessonId, refId: value.refId, data: value.data };
}

export async function loadCloudLearningEvents(since: number | null = null): Promise<CloudRead<CloudLearningEvent>> {
  const userId = await getUserId();
  if (!userId) return failedRead();

  try {
    const store = await learningStore();
    const [legacy, stored] = await Promise.all([
      getDoc(learningRootDoc(store, userId)),
      getDocs(since === null
        ? query(learningSubcollection(store, userId, 'learningEvents'), orderBy('at', 'desc'), limit(LEARNING_EVENT_LIMIT))
        : savedAfter(learningSubcollection(store, userId, 'learningEvents'), since, LEARNING_EVENT_LIMIT)),
    ]);
    const byId = new Map<string, CloudLearningEvent>();
    for (const item of legacy.data()?.learningEvents ?? []) {
      if (item?.id && typeof item.id === 'string') {
        const event = learningEventOf(item.id, item);
        if (event) byId.set(event.id, event);
      }
    }
    for (const item of stored.docs) {
      const event = learningEventOf(item.id, item.data());
      if (event) byId.set(event.id, event);
    }
    const events = [...byId.values()].sort((a, b) => b.at - a.at).slice(0, LEARNING_EVENT_LIMIT);
    if (store.route !== 'grate-apex-3') {
      void mirrorLearningSubcollection(userId, 'learningEvents', events.map((event) => ({ id: event.id, data: event as unknown as Record<string, unknown> })));
    }
    return { rows: events, cursor: newestSaved(stored.docs), ok: !stored.metadata.fromCache };
  } catch (error) {
    const store = await learningStore();
    if (store.route !== 'grate-apex-3' && isPrimaryFirestoreQuotaError(error)) {
      try {
        await activateLearningFailover(store.route === 'main' ? 'main' : 'live');
        return loadCloudLearningEvents();
      } catch {
        // Keep the existing offline-safe empty result below.
      }
    }
    console.warn('Could not load learning events from Firestore:', error);
    return failedRead();
  }
}

export async function saveCloudLearningEvents(events: CloudLearningEvent[]) {
  if (events.length === 0) return;
  const userId = await getUserId();
  if (!userId) return;

  // Written without reading first (2026-12-28: that was a read for every event saved). The rules let
  // an event be created only, so one that is already there is refused, which means it is saved.
  const save = async (store: LearningStore) => Promise.all(events.map((event) =>
    setDoc(doc(store.database, store.root, userId, 'learningEvents', event.id), { ...event, savedAt: serverTimestamp() })
      .catch((error) => { if (!isPermissionDenied(error)) throw error; })));
  try {
    let store = await learningStore();
    try {
      await save(store);
    } catch (error) {
      if (store.route === 'grate-apex-3' || !isPrimaryFirestoreQuotaError(error)) throw error;
      await activateLearningFailover(store.route === 'main' ? 'main' : 'live');
      store = await learningStore();
      await save(store);
    }
    if (store.route !== 'grate-apex-3') {
      void mirrorLearningSubcollection(userId, 'learningEvents', events.map((event) => ({ id: event.id, data: event as unknown as Record<string, unknown> })));
    }
  } catch (error) {
    console.warn('Could not save learning events to Firestore:', error);
  }
}

/** Receives new learning events from the learner's other devices. */
export function watchCloudLearningEvents(userId: string, onChange: (events: CloudLearningEvent[]) => void, since = Date.now() - WATCH_BACK_MS) {
  let active = true;
  let stop: Unsubscribe | null = null;
  let currentRoute: string | null = null;
  const stopRoute = watchLearnerDataRoute(({ learningRoute }) => {
    if (!active || currentRoute === learningRoute) return;
    currentRoute = learningRoute;
    stop?.();
    void learningStore().then((store) => {
      if (!active || currentRoute !== learningRoute) return;
      stop = onSnapshot(
        savedAfter(learningSubcollection(store, userId, 'learningEvents'), since, LEARNING_EVENT_LIMIT),
        (snap) => {
          if (snap.metadata.fromCache) return;
          onChange(snap.docs.flatMap((item) => {
            const event = learningEventOf(item.id, item.data());
            return event ? [event] : [];
          }));
        },
        (error) => {
          if (isPrimaryFirestoreQuotaError(error)) void activateLearningFailover(learningRoute === 'main' ? 'main' : 'live').catch(() => {});
        }
      );
    }).catch(() => {});
  });
  return () => { active = false; stop?.(); stopRoute(); };
}
