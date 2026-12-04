import { collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import type { Firestore } from 'firebase/firestore';

import { activateAppDataFailover, ensureAppDataSignIn, getLearningDataRoute } from '@/data/app-data-failover';
import { isPrimaryFirestoreQuotaError } from '@/data/live-quiz';
import { db } from '@/lib/firebase';
import { liveQuizDb, liveQuizFirebaseConfigured } from '@/lib/live-quiz-firebase';
import { grateApex3Db, grateApex3FirebaseConfigured } from '@/lib/grate-apex-3-firebase';

export type LearningStorageRoute = 'main' | 'live' | 'grate-apex-3';
export type LearningStorage = { database: Firestore; root: 'progress' | 'xpLedgers'; route: LearningStorageRoute };

export async function activeLearningStorage(): Promise<LearningStorage> {
  const route = await getLearningDataRoute().catch(() => 'main' as const);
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

/** Copy a learning record to the downstream backup projects while this route is upstream. */
async function downstreamLearningDatabases() {
  const route = await getLearningDataRoute().catch(() => 'main' as const);
  return [
    ...(route === 'main' && liveQuizFirebaseConfigured ? [liveQuizDb] : []),
    ...(route !== 'grate-apex-3' && grateApex3FirebaseConfigured ? [grateApex3Db] : []),
  ];
}

function reportLiveBackupQuota(database: Firestore, problem: unknown) {
  if (database === liveQuizDb && isPrimaryFirestoreQuotaError(problem)) {
    void activateAppDataFailover('live').catch(() => {});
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
  await activateAppDataFailover(store.route === 'main' ? 'main' : 'live');
  const next = await activeLearningStorage();
  return { store: next, result: await operation(next) };
}
