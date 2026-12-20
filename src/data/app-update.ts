// The app update the learner can choose to install (owner, 2026-11-10): found by
// components/app-update-watcher.tsx, shown as its "Update ready" popup and in
// Settings → Help → App updates. Nothing reloads the app except applyAppUpdate(),
// which only the learner's "Update now" calls.
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { type UpdateNote, parseUpdateNotes } from '@/data/app-update-rules';
// The notes this version was built with (the live site's copy may be newer).
import whatsNew from '../../public/whats-new.json';

export const BUILT_WITH_NOTES: UpdateNote[] = parseUpdateNotes(whatsNew);

/** Asks the watcher to look for a new version now (Settings → Check now, a new service worker). */
export const UPDATE_CHECK_EVENT = 'grateapex:update-check';

export type AppUpdate = {
  /** A newer version is on the live site. */
  ready: boolean;
  /** What it brings (empty: small fixes). */
  notes: UpdateNote[];
  /** Its start-up scripts, so "Later" applies to this version only. */
  version: string | null;
  /** A check is running (Settings → Check now). */
  checking: boolean;
  /** "Update now" was pressed and the page is about to reload. */
  applying: boolean;
};

let state: AppUpdate = { ready: false, notes: [], version: null, checking: false, applying: false };
const listeners = new Set<() => void>();

export function setAppUpdate(next: Partial<AppUpdate>) {
  state = { ...state, ...next };
  listeners.forEach((listener) => listener());
}

export function useAppUpdate(): AppUpdate {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => state,
    () => state,
  );
}

export function requestUpdateCheck() {
  if (Platform.OS === 'web' && typeof window !== 'undefined') window.dispatchEvent(new Event(UPDATE_CHECK_EVENT));
}

/**
 * Replaces the pages the service worker saved (public/sw.js) with the live site's. The worker answers
 * every page load with its saved copy first and only refreshes it in the background for the NEXT load,
 * so reloading straight after "Update now" brought back the old version and the same "Update ready"
 * popup (owner, 2026-12-05). Never throws: if this fails, the reload still happens.
 */
async function replaceSavedPages() {
  try {
    if (typeof caches === 'undefined') return;
    const fresh = async (url: string) => {
      const reply = await fetch(url, { cache: 'no-store', credentials: 'same-origin' }).catch(() => null);
      return reply && reply.ok && !reply.redirected ? reply : null;
    };
    const response = await fresh('/');
    if (!response) return;
    // The page the learner is on now, so the reload shows that page, not the home page's copy.
    const here = location.pathname === '/' ? null : await fresh(location.href);
    const asset = /\.(?:js|css|png|jpe?g|svg|webp|gif|ico|woff2?|ttf|json|webmanifest|mp4|glb)$/i;
    for (const name of await caches.keys()) {
      // The worker's app cache (grateapex-pwa-…); the offline-study cache has another prefix and is left alone.
      if (!name.startsWith('grateapex-pwa-')) continue;
      const cache = await caches.open(name);
      // Saved pages only (not scripts or pictures): each one still names the old version's script.
      for (const request of await cache.keys()) {
        if (!asset.test(new URL(request.url).pathname)) await cache.delete(request);
      }
      await cache.put('/', response.clone());
      if (here) await cache.put(location.href, here.clone());
    }
  } catch {
    // Offline or storage trouble: the update is still installed by the reload below.
  }
}

// A page that is part of an older version asks for a piece of the app (a page chunk such as
// lesson-<hash>.js) that a newer deploy has replaced, so it fails to load (owner, 2026-12-06: "Something
// went wrong" on several pages; crash report "AsyncRequireError: Loading module … failed").
const MISSING_PIECE = /AsyncRequireError|Loading module .* failed|ChunkLoadError|Failed to fetch dynamically imported module|Importing a module script failed/i;

export function isMissingPieceError(error: unknown) {
  const item = error as { name?: unknown; message?: unknown } | null | undefined;
  return MISSING_PIECE.test(`${String(item?.name ?? '')} ${String(item?.message ?? '')}`);
}

const RECOVER_KEY = 'grateapex_missing_piece_recovery';
const RECOVER_GAP_MS = 2 * 60_000;

/**
 * For a missing-piece error: gets the newest version (saved pages replaced, then a reload), once. Returns
 * false when it already tried in the last two minutes, or cannot remember that it did, so a page that
 * keeps failing shows its error instead of reloading in a loop.
 */
export function recoverFromMissingPiece(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  try {
    const last = Number(sessionStorage.getItem(RECOVER_KEY) ?? 0);
    if (Date.now() - last < RECOVER_GAP_MS) return false;
    sessionStorage.setItem(RECOVER_KEY, String(Date.now()));
  } catch {
    return false;
  }
  applyAppUpdate();
  return true;
}

// Replacing the saved pages must never be able to hold the reload back: a slow connection or a busy
// cache (the service worker saving files at the same time) left "Update now" doing nothing (owner,
// 2026-12-20). After this long the page reloads anyway; the service worker serves the live page first.
const APPLY_WAIT_MS = 4000;
const APPLY_RESET_MS = 10_000;
let applying = false;

/** Installs the new version: the page loads again from the live site. Only the learner's "Update now" calls this. */
export function applyAppUpdate() {
  if (Platform.OS !== 'web' || typeof window === 'undefined' || applying) return;
  applying = true;
  setAppUpdate({ applying: true });
  // If the reload is somehow refused, the button works again.
  setTimeout(() => {
    applying = false;
    setAppUpdate({ applying: false });
  }, APPLY_RESET_MS);
  const waited = new Promise<void>((resolve) => setTimeout(resolve, APPLY_WAIT_MS));
  void Promise.race([replaceSavedPages(), waited]).finally(() => window.location.reload());
}
