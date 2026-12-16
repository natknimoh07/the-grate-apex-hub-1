import { collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';

import { activateLearningFailover, ensureAppDataSignIn, getLearnerDataRoute } from '@/data/app-data-failover';
import { isPrimaryFirestoreQuotaError } from '@/data/live-quiz';
import { db } from '@/lib/firebase';
import { liveQuizDb, liveQuizFirebaseConfigured } from '@/lib/live-quiz-firebase';
import { grateApex3Db, grateApex3FirebaseConfigured } from '@/lib/grate-apex-3-firebase';

export type LearningStorageRoute = 'main' | 'live' | 'grate-apex-3';
export type LearningStorage = { database: Firestore; root: 'progress' | 'xpLedgers'; route: LearningStorageRoute };

export async function activeLearningStorage(): Promise<LearningStorage> {
  const route = await getLearnerDataRoute().catch(() => 'main' as const);
  if (route !== 'main') await ensureAppDataSignIn();
  return {
    database: route === 'main' ? db : route === 'live' ? liveQuizDb : grateApex3Db,
    root: route === 'main' ? 'progress' : 'xpLedgers',
    route,
  };
}

export const learningStorageCollection = (store: LearningStorage, uid: string, name: string) =>
  collection(store.database, store.root, uid, name);

export const learningStorageDoc = (store: LearningStorage, uid: string, name?: string, id?: string) =>
  name && id ? doc(store.database, store.root, uid, name, id) : doc(store.database, store.root, uid);

/** Learning records are no longer copied to other projects (owner, 2026-12-12): each project keeps
 * its own allowance for its own work, so the copies only used up the backups' daily writes. */
async function downstreamLearningDatabases(): Promise<Firestore[]> {
  return [];
}

function reportLiveBackupQuota(database: Firestore, problem: unknown) {
  if (database === liveQuizDb && isPrimaryFirestoreQuotaError(problem)) {
    void activateLearningFailover('live').catch(() => {});
  }
}

export async function mirrorLearningRecords(
  uid: string,
  name: 'notes' | 'starred' | 'quizDrafts',
  rows: readonly { id: string; data: Record<string, unknown> }[],
  createOnly = false,
) {
  if (!rows.length) return;
  try {
    await ensureAppDataSignIn();
  } catch {
    return;
  }
  const backups = await downstreamLearningDatabases();
  await Promise.all(backups.map(async (backup) => {
    await Promise.all(rows.map(async ({ id, data }) => {
      const ref = doc(backup, 'xpLedgers', uid, name, id);
      try {
        if (createOnly && (await getDoc(ref)).exists()) return;
        const timeField = name === 'notes'
          ? { updatedAt: serverTimestamp() }
          : name === 'quizDrafts'
            ? { savedAt: serverTimestamp() }
            : { starredAt: serverTimestamp() };
        await setDoc(ref, { ...data, ...timeField }, { merge: !createOnly });
      } catch (problem) {
        // A backup that is not configured yet does not stop the current project.
        reportLiveBackupQuota(backup, problem);
      }
    }));
  }));
}

export async function deleteLearningMirror(uid: string, name: 'notes' | 'starred' | 'quizDrafts', id: string) {
  try {
    await ensureAppDataSignIn();
  } catch {
    return;
  }
  const targets = [
    ...(liveQuizFirebaseConfigured ? [liveQuizDb] : []),
    ...(grateApex3FirebaseConfigured ? [grateApex3Db] : []),
  ];
  await Promise.all(targets.map((target) => deleteDoc(doc(target, 'xpLedgers', uid, name, id)).catch((problem) => {
    reportLiveBackupQuota(target, problem);
  })));
}

export async function retryLearningOperationOnQuota<T>(
  store: LearningStorage,
  problem: unknown,
  operation: (next: LearningStorage) => Promise<T>,
): Promise<{ store: LearningStorage; result: T }> {
  if (store.route === 'grate-apex-3' || !isPrimaryFirestoreQuotaError(problem)) throw problem;
  await activateLearningFailover(store.route === 'main' ? 'main' : 'live');
  const next = await activeLearningStorage();
  return { store: next, result: await operation(next) };
}
