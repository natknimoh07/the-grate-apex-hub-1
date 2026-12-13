import { collection, deleteDoc, doc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { useEffect, useSyncExternalStore } from 'react';

import { auth } from '@/lib/firebase';
import { watchLearnerDataRoute } from '@/data/app-data-failover';
import { activeLearningStorage, deleteLearningMirror, learningStorageCollection, learningStorageDoc, mirrorLearningRecords, retryLearningOperationOnQuota } from '@/data/learning-storage';

// Personal notes on questions (a mnemonic, why you got it wrong). One document each,
// progress/{uid}/notes/{questionId}, owner only (firestore.grate-apex.rules).

export const MAX_NOTE_LENGTH = 1000;

const EMPTY: ReadonlyMap<string, string> = new Map();
let current: Map<string, string> = new Map();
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
function noteRef(store: Awaited<ReturnType<typeof activeLearningStorage>>, uid: string, questionId: string) {
  return learningStorageDoc(store, uid, 'notes', encodeURIComponent(questionId));
}

async function load() {
  const uid = auth.currentUser?.uid;
  if (!uid) {
    current = new Map();
    loadedFor = null;
    emit();
    return;
  }
  const version = routeVersion;
  let store = await activeLearningStorage();
  const loadKey = `${uid}:${store.route}`;
  if (loadedFor === loadKey) return;
  const loaded = await getDocs(learningStorageCollection(store, uid, 'notes'))
    .then((result) => ({ store, result }))
    .catch((problem) => retryLearningOperationOnQuota(store, problem, (next) => getDocs(learningStorageCollection(next, uid, 'notes'))));
  store = loaded.store;
  const snap = loaded.result;
  if (version !== routeVersion) return load();
  current = new Map(
    snap.docs.map((item) => [String(item.data().questionId ?? decodeURIComponent(item.id)), String(item.data().text ?? '')])
  );
  loadedFor = `${uid}:${store.route}`;
  emit();
  if (store.route !== 'grate-apex-3') {
    void mirrorLearningRecords(uid, 'notes', snap.docs.map((item) => ({ id: item.id, data: item.data() })));
  }
}

export function ensureNotesLoaded(): Promise<void> {
  if (!loading) loading = load().catch(() => undefined).finally(() => { loading = null; });
  return loading;
}

/** Every note this learner has written, by question id. Re-renders when one changes. */
export function useQuestionNotes(): ReadonlyMap<string, string> {
  const notes = useSyncExternalStore(subscribe, () => current, () => EMPTY);
  useEffect(() => {
    void ensureNotesLoaded();
    if (!watchingRoute) {
      watchingRoute = true;
      watchLearnerDataRoute(() => {
        routeVersion += 1;
        loadedFor = null;
        void ensureNotesLoaded();
      });
    }
  }, []);
  return notes;
}

/** Saves a note (an empty note removes it). Shows the change at once; undoes it if the cloud refuses. */
export async function saveQuestionNote(questionId: string, text: string): Promise<void> {
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in to save notes.');
  const clean = text.trim().slice(0, MAX_NOTE_LENGTH);
  const before = current.get(questionId);
  const next = new Map(current);
  if (clean) next.set(questionId, clean);
  else next.delete(questionId);
  current = next;
  emit();
  let store: Awaited<ReturnType<typeof activeLearningStorage>>;
  try {
    store = await activeLearningStorage();
    const write = async (target: typeof store) => clean
      ? setDoc(noteRef(target, uid, questionId), { questionId: questionId.slice(0, 200), text: clean, updatedAt: serverTimestamp() })
      : deleteDoc(noteRef(target, uid, questionId));
    try {
      await write(store);
    } catch (problem) {
      store = (await retryLearningOperationOnQuota(store, problem, write)).store;
    }
    if (clean && store.route !== 'grate-apex-3') {
      void mirrorLearningRecords(uid, 'notes', [{ id: encodeURIComponent(questionId), data: { questionId: questionId.slice(0, 200), text: clean } }]);
    } else if (!clean) await deleteLearningMirror(uid, 'notes', encodeURIComponent(questionId));
  } catch (problem) {
    const reverted = new Map(current);
    if (before) reverted.set(questionId, before);
    else reverted.delete(questionId);
    current = reverted;
    emit();
    throw problem;
  }
}
