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
  /** Its entry script, so "Later" applies to this version only. */
  version: string | null;
  /** A check is running (Settings → Check now). */
  checking: boolean;
};

let state: AppUpdate = { ready: false, notes: [], version: null, checking: false };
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

/** Installs the new version: the page loads again from the live site. Only the learner's "Update now" calls this. */
export function applyAppUpdate() {
  if (Platform.OS === 'web' && typeof window !== 'undefined') void replaceSavedPages().finally(() => window.location.reload());
}
