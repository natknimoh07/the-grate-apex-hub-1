import { Platform } from 'react-native';

// Browser problems the app cannot prevent, made harmless (web only). Imported first by
// _layout.tsx and by lib/firebase.ts, so it runs before anything reads storage.

const isWeb = Platform.OS === 'web' && typeof window !== 'undefined';

// ── Blocked storage ──────────────────────────────────────────────────────
// Some browsers refuse this site its storage (e.g. Edge or Chrome set to block all site
// data): even reading window.localStorage throws "SecurityError: Failed to read the
// 'localStorage' property from 'Window': Access is denied for this document." Every saved
// setting then failed, on the sign-in page too (crash reports 2026-10-27 to 11-22). The app
// now keeps those things in memory for the visit instead, so it still works.

function memoryStorage(): Storage {
  const items = new Map<string, string>();
  return {
    get length() {
      return items.size;
    },
    key: (index: number) => [...items.keys()][index] ?? null,
    getItem: (key: string) => items.get(String(key)) ?? null,
    setItem: (key: string, value: string) => {
      items.set(String(key), String(value));
    },
    removeItem: (key: string) => {
      items.delete(String(key));
    },
    clear: () => items.clear(),
  };
}

/** True when the browser refused this storage (it is then replaced by one in memory). */
function guardStorage(name: 'localStorage' | 'sessionStorage'): boolean {
  try {
    if (window[name]) return false;
  } catch {
    // refused: replaced below
  }
  try {
    Object.defineProperty(window, name, { value: memoryStorage(), configurable: true });
  } catch {
    // cannot be replaced: callers keep their own try/catch
  }
  return true;
}

/** The browser refuses this site its storage, so saved data only lasts for this visit. */
export const webStorageBlocked = isWeb ? guardStorage('localStorage') : false;
if (isWeb) guardStorage('sessionStorage');

// ── Translated or extension-edited pages ─────────────────────────────────
// A browser's "Translate this page" (and some extensions) moves the page's text into new
// elements, so React later fails to remove or place one: "NotFoundError: Failed to execute
// 'removeChild' on 'Node'" (crash report 2026-11-18, a practice page in Edge). The known
// workaround (facebook/react#11538): skip a removal or insertion that no longer applies.
if (isWeb && typeof Node === 'function' && Node.prototype) {
  const removeChild = Node.prototype.removeChild;
  Node.prototype.removeChild = function guardedRemoveChild<T extends Node>(this: Node, child: T): T {
    if (child.parentNode !== this) return child;
    return removeChild.call(this, child) as T;
  };
  const insertBefore = Node.prototype.insertBefore;
  Node.prototype.insertBefore = function guardedInsertBefore<T extends Node>(this: Node, node: T, reference: Node | null): T {
    if (reference && reference.parentNode !== this) return node;
    return insertBefore.call(this, node, reference) as T;
  };
}
