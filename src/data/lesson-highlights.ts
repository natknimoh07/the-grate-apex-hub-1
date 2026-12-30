// The learner's highlights in every lesson (rules in highlight-rules.ts): on the device at once, and on the
// account with the other small records (synced.highlights in account-sync.ts), so opening a lesson never
// reads the database.
import { useEffect, useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { accountCopy, type AllHighlights, mergeHighlights, type TextHighlight } from '@/data/highlight-rules';
import { getAuthenticatedLearningUserId, readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';

const KEY = 'grateapex_highlights';
const NONE: readonly TextHighlight[] = [];

let all: AllHighlights = {};
let loading: Promise<void> | null = null;
/** Whose highlights these are; undefined before the first load. */
let owner: string | null | undefined;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

async function load() {
  const user = await getAuthenticatedLearningUserId();
  owner = user;
  const mine = async () => (await getAuthenticatedLearningUserId()) === user;
  const saved = await readLearningCache(KEY).catch(() => null);
  if (saved && (await mine())) {
    try {
      all = mergeHighlights(all, JSON.parse(saved) as AllHighlights);
      emit();
    } catch {
      // A damaged copy: the account's is read next.
    }
  }
  const remote = await syncedValue<AllHighlights>('highlights').catch(() => undefined);
  if (remote && (await mine())) {
    all = mergeHighlights(all, remote);
    emit();
  }
}

const ensureLoaded = () => (loading ??= load().catch(() => undefined));

export function saveHighlights(lessonId: string, items: TextHighlight[]) {
  all = { ...all, [lessonId]: { at: Date.now(), items } };
  emit();
  // Saved once this account's earlier highlights are in, so they are never written over.
  void ensureLoaded().then(() => {
    saveSynced('highlights', accountCopy(all));
    return writeLearningCache(KEY, JSON.stringify(all));
  }).catch(() => undefined);
}

export function useHighlights(lessonId: string): readonly TextHighlight[] {
  const value = useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => all[lessonId]?.items ?? NONE,
    () => NONE
  );
  useEffect(() => { void ensureLoaded(); }, []);
  return value;
}

subscribeToLearningAuthChanges((user) => {
  if (owner === user) return;
  owner = user;
  all = {};
  loading = null;
  emit();
  if (user) void ensureLoaded();
});
