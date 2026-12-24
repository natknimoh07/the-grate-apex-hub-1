import { onAuthStateChanged } from 'firebase/auth';
import { deleteDoc, getDoc, getDocFromCache, onSnapshot, runTransaction, serverTimestamp, setDoc } from 'firebase/firestore';

import { auth } from '@/lib/firebase';
import { activateLearningFailover, watchLearnerDataRoute } from '@/data/app-data-failover';
import { activeLearningStorage, deleteLearningMirror, learningStorageCollection, learningStorageDoc, mirrorLearningRecords, retryLearningOperationOnQuota } from '@/data/learning-storage';

// A quiz the learner has started but not finished. One document per quiz,
// progress/{uid}/quizDrafts/{key}, owner only (firestore.grate-apex.rules). The quiz's details are
// kept as one JSON string so the document stays simple.

export type QuizDraft = {
  key: string; // which quiz this is: its kind and what it covers
  lessonId: string | null;
  title: string;
  query: string; // the quiz link's parameters, so the quiz can be reopened
  path?: string; // which screen the quiz opens on (default /learn/quiz)
  seed: string;
  mode: 'instant' | 'submit';
  itemIds: string[]; // the questions, in order
  /** HB practice: the questions dealt, in order, and how many were asked for, so a resume (on any device) rebuilds the same practice. */
  draw?: { ids: string[]; size: number };
  index: number; // the question the learner is on
  answers: Record<string, unknown>;
  checked: string[];
  skipped: string[];
  recorded: string[];
  timedOut: string[];
  elapsed?: number; // seconds already spent, so the timer carries on
  confidence?: Record<string, 'sure' | 'guess'>;
  savedAt: number;
  mockEvent?: { status: 'started' | 'submitted'; startedAt: number; attemptId?: string; score?: number };
};

const MAX_DATA = 300000;

function uid(): string {
  const user = auth.currentUser;
  if (!user) throw new Error('Sign in to save your quiz.');
  return user.uid;
}

function draftRef(store: Awaited<ReturnType<typeof activeLearningStorage>>, owner: string, key: string) {
  return learningStorageDoc(store, owner, 'quizDrafts', encodeURIComponent(key));
}

function parse(raw: unknown): QuizDraft | null {
  if (typeof raw !== 'string') return null;
  try {
    const value = JSON.parse(raw) as QuizDraft;
    return value && Array.isArray(value.itemIds) ? value : null;
  } catch {
    return null;
  }
}

export async function saveQuizDraft(input: Omit<QuizDraft, 'savedAt'>): Promise<void> {
  const owner = uid();
  const draft: QuizDraft = { ...input, savedAt: Date.now() };
  const data = JSON.stringify(draft);
  if (data.length > MAX_DATA) throw new Error('This quiz is too long to save.');
  const fields = {
    lessonId: draft.lessonId,
    title: draft.title.slice(0, 200),
    data,
  };
  let store = await activeLearningStorage();
  const save = (target: typeof store) => setDoc(draftRef(target, owner, draft.key), { ...fields, savedAt: serverTimestamp() });
  const persist = async () => {
    try {
      await save(store);
    } catch (problem) {
      store = (await retryLearningOperationOnQuota(store, problem, save)).store;
    }
    if (store.route !== 'grate-apex-3') {
      void mirrorLearningRecords(owner, 'quizDrafts', [{ id: encodeURIComponent(draft.key), data: fields }]);
    }
  };
  // Firebase keeps the write on the device at once and sends it when it can, but only
  // answers once the server has it: with no connection (or the free daily quota used up)
  // "Save & exit" waited for ever (owner, 2026-11-04). After a few seconds the saved copy
  // on the device is enough; a refused write still shows as an error.
  const write = persist();
  const outcome = await Promise.race([write.then(() => 'saved' as const), wait(SERVER_WAIT_MS).then(() => 'queued' as const)]);
  if (outcome === 'queued') write.catch((problem: unknown) => console.warn('Could not save quiz progress:', problem));
}

/** Claims a one-attempt scheduled mock atomically, so two devices cannot both start it. */
export async function claimQuizDraft(input: Omit<QuizDraft, 'savedAt'>): Promise<boolean> {
  const owner = uid();
  const draft: QuizDraft = { ...input, savedAt: Date.now() };
  const data = JSON.stringify(draft);
  if (data.length > MAX_DATA) throw new Error('This quiz is too long to save.');
  let store = await activeLearningStorage();
  const id = encodeURIComponent(draft.key);
  const fields = { lessonId: draft.lessonId, title: draft.title.slice(0, 200), data };
  const claim = (target: typeof store) => runTransaction(target.database, async (transaction) => {
    const ref = draftRef(target, owner, draft.key);
    const existing = await transaction.get(ref);
    if (existing.exists()) return false;
    transaction.set(ref, { ...fields, savedAt: serverTimestamp() });
    return true;
  });
  let claimed = false;
  let finished = false;
  while (!finished) {
    try {
      claimed = await claim(store);
      finished = true;
    } catch (problem) {
      const previousRoute = store.route;
      // Advance through main -> Live -> GrAte Apex 3 in one start action. The
      // transaction only failed, so retrying it on the next project is safe.
      const retried = await retryLearningOperationOnQuota(store, problem, async (next) => next);
      store = retried.result;
      if (store.route === previousRoute) throw problem;
    }
  }
  if (claimed && store.route !== 'grate-apex-3') {
    void mirrorLearningRecords(owner, 'quizDrafts', [{ id, data: fields }], true);
  }
  return claimed;
}

const SERVER_WAIT_MS = 4000;
const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export async function getQuizDraft(key: string): Promise<QuizDraft | null> {
  const owner = uid();
  let store = await activeLearningStorage();
  let ref = draftRef(store, owner, key);
  // The copy on the device when the server does not answer, so "Resume" still works offline.
  let raw: unknown;
  try {
    const snap = await Promise.race([getDoc(ref), wait(SERVER_WAIT_MS).then(() => getDocFromCache(ref))]);
    if (snap.exists()) raw = snap.data().data;
  } catch (problem) {
    try {
      const retried = await retryLearningOperationOnQuota(store, problem, (next) => getDoc(draftRef(next, owner, key)));
      store = retried.store;
      ref = draftRef(store, owner, key);
      const snap = retried.result;
      if (snap.exists()) raw = snap.data().data;
    } catch {
      const cached = await getDocFromCache(ref).catch(() => null);
      if (cached?.exists()) raw = cached.data().data;
    }
  }
  return parse(raw);
}

// A quiz belongs to a lesson if it was saved for that lesson, or its link names that lesson.
// A topic quiz is matched by the topic in its link.
type DraftScope = { lessonId?: string; topicId?: string; all?: boolean };

function belongsTo(draft: QuizDraft, scope: DraftScope): boolean {
  if (scope.all) return true;
  const parts = draft.query.split('&');
  if (scope.lessonId) {
    return draft.lessonId === scope.lessonId || parts.includes(`lesson=${encodeURIComponent(scope.lessonId)}`);
  }
  if (scope.topicId) return parts.includes(`topic=${encodeURIComponent(scope.topicId)}`);
  return false;
}

function watchDrafts(
  scope: DraftScope,
  onChange: (drafts: QuizDraft[]) => void,
  onError: (message: string) => void
): () => void {
  let stopCollection: (() => void) | null = null;
  let stopRoute: (() => void) | null = null;
  let generation = 0;
  const stopAuth = onAuthStateChanged(auth, (user) => {
    generation += 1;
    stopCollection?.();
    stopCollection = null;
    stopRoute?.();
    stopRoute = null;
    if (!user) {
      onChange([]);
      return;
    }
    stopRoute = watchLearnerDataRoute(({ learningRoute }) => {
      const currentGeneration = ++generation;
      stopCollection?.();
      stopCollection = null;
      const subscribe = async () => {
        try {
          const store = await activeLearningStorage();
          if (currentGeneration !== generation) return;
          stopCollection = onSnapshot(
            learningStorageCollection(store, user.uid, 'quizDrafts'),
            (snap) => {
              const drafts = snap.docs
                .map((item) => parse(item.data().data))
                .filter((item): item is QuizDraft => item !== null && belongsTo(item, scope))
                .sort((a, b) => b.savedAt - a.savedAt);
              onChange(drafts);
              if (store.route !== 'grate-apex-3') {
                const changes = snap.docChanges();
                const updated = changes
                  .filter((change) => change.type !== 'removed' && parse(change.doc.data().data) !== null)
                  .map((change) => ({ id: change.doc.id, data: change.doc.data() }));
                const removed = changes.filter((change) => change.type === 'removed').map((change) => change.doc.id);
                if (updated.length) void mirrorLearningRecords(user.uid, 'quizDrafts', updated);
                if (removed.length) void Promise.all(removed.map((id) => deleteLearningMirror(user.uid, 'quizDrafts', id)));
              }
            },
            (problem) => {
              if ((problem as { code?: string }).code === 'resource-exhausted') {
                void activateLearningFailover(learningRoute === 'main' ? 'main' : 'live').catch(() => onError(problem.message));
              } else onError(problem.message);
            }
          );
        } catch (problem) {
          if (currentGeneration === generation) onError(problem instanceof Error ? problem.message : 'Could not load saved quizzes.');
        }
      };
      void subscribe();
    });
  });
  return () => {
    generation += 1;
    stopAuth();
    stopCollection?.();
    stopRoute?.();
  };
}

/**
 * Keeps up to date the list of unfinished quizzes for one lesson: it calls onChange now, and again
 * whenever one is saved or cleared. Returns a function that stops listening.
 */
export function watchQuizDraftsForLesson(
  lessonId: string,
  onChange: (drafts: QuizDraft[]) => void,
  onError: (message: string) => void
): () => void {
  return watchDrafts({ lessonId }, onChange, onError);
}

/** The same, for the cumulative quiz of one topic. */
export function watchQuizDraftsForTopic(
  topicId: string,
  onChange: (drafts: QuizDraft[]) => void,
  onError: (message: string) => void
): () => void {
  return watchDrafts({ topicId }, onChange, onError);
}

export async function deleteQuizDraft(key: string): Promise<void> {
  const owner = uid();
  let store = await activeLearningStorage();
  const remove = (target: typeof store) => deleteDoc(draftRef(target, owner, key));
  try {
    await remove(store);
  } catch (problem) {
    store = (await retryLearningOperationOnQuota(store, problem, remove)).store;
  }
  await deleteLearningMirror(owner, 'quizDrafts', encodeURIComponent(key));
}

/** Every unfinished quiz of the learner (used to show "Resume" on lesson cards). */
export function watchAllQuizDrafts(
  onChange: (drafts: QuizDraft[]) => void,
  onError: (message: string) => void
): () => void {
  return watchDrafts({ all: true }, onChange, onError);
}
