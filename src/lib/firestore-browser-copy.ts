import type { FirebaseApp } from 'firebase/app';
import { type Firestore, getFirestore, initializeFirestore, persistentLocalCache, persistentMultipleTabManager } from 'firebase/firestore';
import { Platform } from 'react-native';

import { webStorageBlocked } from '@/lib/web-guards';

// A Firestore that also keeps what it reads in the browser (IndexedDB), shared by all open tabs, so a
// learner still sees what they opened before when the project can't be reached or its free daily reads are
// used up. Used by grate-apex-6 (chats), -7 (the feed) and -8 (the bell). If the browser refuses storage, or its copy breaks, that project
// is kept in memory for a week instead, as before.
//
// Nothing here may run while this file is still loading: a function called before the constants below exist
// fails, and that failure looks like "storage is blocked" (lib/firebase.ts had this problem until 2026-12-31).

const MEMORY_DAYS = 7;
const BROKEN_COPY = /INTERNAL ASSERTION FAILED|IndexedDbTransactionError|PutOrAdd|not enough space|Database deleted/i;

function keptInMemory(key: string) {
  if (webStorageBlocked) return true;
  try {
    return Number(localStorage.getItem(key)) > Date.now();
  } catch {
    return true; // storage blocked for this site: the browser's database will be too
  }
}

function watchCopy(key: string) {
  const onProblem = (reason: unknown) => {
    if (!BROKEN_COPY.test(reason instanceof Error ? reason.message : String(reason ?? ''))) return;
    try {
      localStorage.setItem(key, String(Date.now() + MEMORY_DAYS * 24 * 3600_000)); // the next open uses memory
    } catch {
      // storage blocked: the next open finds that out by itself
    }
  };
  window.addEventListener('unhandledrejection', (event) => onProblem(event.reason));
  window.addEventListener('error', (event) => onProblem(event.error ?? event.message));
}

/** `memoryKey`: where this device remembers that the project's copy broke. */
export function firestoreWithBrowserCopy(app: FirebaseApp, memoryKey: string): Firestore {
  if (Platform.OS === 'web' && typeof indexedDB !== 'undefined' && !keptInMemory(memoryKey)) {
    watchCopy(memoryKey);
    try {
      return initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) });
    } catch {
      // Already set up (a hot reload in development): use it.
    }
  }
  return getFirestore(app);
}
