import { deleteDoc, getCountFromServer, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { useEffect, useSyncExternalStore } from 'react';

import { auth } from '@/lib/firebase';
import { watchLearnerDataRoute } from '@/data/app-data-failover';
import { changeKeptList, keptList } from '@/data/kept-list';
import { activeLearningStorage, deleteLearningMirror, learningStorageCollection, learningStorageDoc, mirrorLearningRecords, retryLearningOperationOnQuota } from '@/data/learning-storage';

// Starred questions: questions a learner saved to practise again. One document each,
// progress/{uid}/starred/{questionId}, owner only (firestore.grate-apex.rules).

const EMPTY: ReadonlySet<string> = new Set();
let current: Set<string> = new Set();
let loadedFor: string | null = null;
let loading: Promise<void> | null = null;
let watchingRoute = false;
let routeVersion = 0;
const listeners = new Set<() => void>();

function emit() {
  listeners.forEach((listener) => listener());
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

// Firestore ids cannot contain "/", so the question id is encoded.
function starRef(store: Awaited<ReturnType<typeof activeLearningStorage>>, uid: string, questionId: string) {
  return learningStorageDoc(store, uid, 'starred', encodeURIComponent(questionId));
}

async function load() {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    current = new Set();
    loadedFor = null;
    emit();
    return;
  }
  const version = routeVersion;
  const store = await activeLearningStorage();
  const loadKey = `${uid}:${store.route}`;
  if (loadedFor === loadKey) return;
  // Kept on the device: a start asks how many there are, not for every one of them (data/kept-list-rules.ts).
  const ids = await keptList<string>(listName(uid, store.route), {
    count: async () => (await getCountFromServer(learningStorageCollection(store, uid, 'starred'))).data().count,
    read: async () => {
      const { result: snap } = await getDocs(learningStorageCollection(store, uid, 'starred'))
        .then((result) => ({ store, result }))
        .catch((problem) => retryLearningOperationOnQuota(store, problem, (next) => getDocs(learningStorageCollection(next, uid, 'starred'))));
      return { items: snap.docs.map((item) => String(item.data().questionId ?? decodeURIComponent(item.id))), fromCache: snap.metadata.fromCache };
    },
  });
  if (version !== routeVersion) return load();
  current = new Set(ids);
  loadedFor = loadKey;
  emit();
}
const listName = (uid: string, route: string) => `starred:${uid}:${route}`;

export function ensureStarredLoaded(): Promise<void> {
  if (!loading) loading = load().catch(() => undefined).finally(() => { loading = null; });
  return loading;
}

/** The ids of the questions this learner has starred. Re-renders when a star changes. */
export function useStarredIds(): ReadonlySet<string> {
  const ids = useSyncExternalStore(subscribe, () => current, () => EMPTY);
  useEffect(() => {
    void ensureStarredLoaded();
    if (!watchingRoute) {
      watchingRoute = true;
      watchLearnerDataRoute(() => {
        routeVersion += 1;
        loadedFor = null;
        void ensureStarredLoaded();
      });
    }
  }, []);
  return ids;
}

/** Stars or un-stars a question. Shows the change at once; undoes it if the cloud refuses. */
export async function toggleStar(questionId: string): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in to star questions.');
  const was = current.has(questionId);
  const next = new Set(current);
  if (was) next.delete(questionId);
  else next.add(questionId);
  current = next;
  emit();
  let store: Awaited<ReturnType<typeof activeLearningStorage>>;
  try {
    store = await activeLearningStorage();
    const write = (target: typeof store) => was
      ? deleteDoc(starRef(target, uid, questionId))
      : setDoc(starRef(target, uid, questionId), { questionId: questionId.slice(0, 200), starredAt: serverTimestamp() });
    try {
      await write(store);
    } catch (problem) {
      store = (await retryLearningOperationOnQuota(store, problem, write)).store;
    }
    await changeKeptList<string>(listName(uid, store.route), (ids) => (was ? ids.filter((id) => id !== questionId) : [...new Set([...ids, questionId])]));
    if (was) await deleteLearningMirror(uid, 'starred', encodeURIComponent(questionId));
    else if (store.route !== 'grate-apex-3') {
      void mirrorLearningRecords(uid, 'starred', [{ id: encodeURIComponent(questionId), data: { questionId: questionId.slice(0, 200) } }], true);
    }
  } catch (problem) {
    const reverted = new Set(current);
    if (was) reverted.add(questionId);
    else reverted.delete(questionId);
    current = reverted;
    emit();
    throw problem;
  }
}

/** How many questions are starred, only if they were already loaded this visit (no read of its own). */
export function useStarredCountIfLoaded(): number {
  const ids = useSyncExternalStore(subscribe, () => current, () => EMPTY);
  return loadedFor ? ids.size : 0;
}
