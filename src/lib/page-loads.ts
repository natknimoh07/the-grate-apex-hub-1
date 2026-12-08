// Page scripts that are slow or never arrive (web only).
//
// Every page is its own script, downloaded the first time it is opened. On a phone with a weak or
// dropping connection that download sometimes stalls and never finishes: the browser gives up on
// nothing, so the page stayed blank and the learner saw "nothing open" after a tap (owner,
// 2026-12-06: "when I tap Biochemistry on Study nothing opens"). A stalled download was also shared:
// the router remembers a download in progress, so every later tap on that page waited for the same
// stalled one, until the app was closed.
//
// Here every page-script download is watched:
// 1. If it has not arrived after RETRY_AFTER_MS, a second download of the same file starts (with
//    `?retry=1`, so neither the browser nor the app's service worker hands back the stalled one).
//    Whichever finishes first opens the page; running a page script twice is harmless (the second
//    copy defines nothing new).
// 2. A download that started right after a tap is shown: "Opening…" after SHOW_AFTER_MS, and
//    "Still opening… Try again" after SLOW_AFTER_MS (components/page-loading-notice.tsx), so a slow
//    connection never looks like a dead button. Downloads started in the background (getting pages
//    ready, lib/warm-pages.ts) are never shown.
import { Platform } from 'react-native';

export const SHOW_AFTER_MS = 500;
export const SLOW_AFTER_MS = 12_000;
export const RETRY_AFTER_MS = 10_000;
/** A download that starts this long after a tap counts as opened by the tap. */
const TAP_WINDOW_MS = 2000;

type Load = { started: number; shown: boolean };

export type PageLoadState = 'idle' | 'opening' | 'slow';

let pending: Load[] = [];
let state: PageLoadState = 'idle';
let lastTap = 0;
let quiet = 0;
const listeners = new Set<() => void>();

function update() {
  const now = Date.now();
  const shown = pending.filter((load) => load.shown);
  const next: PageLoadState = shown.some((load) => now - load.started >= SLOW_AFTER_MS)
    ? 'slow'
    : shown.some((load) => now - load.started >= SHOW_AFTER_MS)
      ? 'opening'
      : 'idle';
  if (next === state) return;
  state = next;
  listeners.forEach((listener) => listener());
}

export function pageLoadState() {
  return state;
}

export function subscribePageLoads(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

/** Runs `start` without showing the downloads it begins (background warm-up). */
export function loadQuietly<T>(start: () => T): T {
  quiet += 1;
  try {
    return start();
  } finally {
    quiet -= 1;
  }
}

/** A fresh download of the same script, around the stalled one. */
function downloadAgain(path: string): Promise<void> {
  return new Promise((resolve, reject) => {
    const url = new URL(path, window.location.href);
    url.searchParams.set('retry', '1');
    const script = document.createElement('script');
    script.src = url.toString();
    script.onload = () => {
      script.remove();
      resolve();
    };
    script.onerror = () => {
      script.remove();
      reject(new Error(`Loading module ${path} failed.`));
    };
    document.head.appendChild(script);
  });
}

let installed = false;

export function installPageLoadWatch() {
  if (installed || Platform.OS !== 'web' || typeof window === 'undefined' || typeof document === 'undefined') return;
  const g = globalThis as Record<string, unknown> & { __METRO_GLOBAL_PREFIX__?: string };
  const key = `${g.__METRO_GLOBAL_PREFIX__ ?? ''}__loadBundleAsync`;
  const original = g[key];
  if (typeof original !== 'function') return;
  installed = true;

  const markTap = () => {
    lastTap = Date.now();
  };
  document.addEventListener('pointerup', markTap, { capture: true, passive: true });
  document.addEventListener('click', markTap, { capture: true, passive: true });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') markTap();
  }, { capture: true, passive: true });

  const load = original as (path: string) => Promise<void>;
  g[key] = (path: string): Promise<void> => {
    const entry: Load = { started: Date.now(), shown: quiet === 0 && Date.now() - lastTap < TAP_WINDOW_MS };
    pending.push(entry);
    const timers = [
      setTimeout(update, SHOW_AFTER_MS + 20),
      setTimeout(update, SLOW_AFTER_MS + 20),
    ];
    let settled = false;
    // A download that fails outright (a dropped connection, a file a deploy just replaced) is tried once more, like a stalled one.
    const first = Promise.resolve().then(() => load(path)).catch(() => downloadAgain(path));
    const second = new Promise<void>((resolve, reject) => {
      timers.push(setTimeout(() => {
        if (!settled) downloadAgain(path).then(resolve, reject);
      }, RETRY_AFTER_MS));
    });
    const done = () => {
      settled = true;
      timers.forEach(clearTimeout);
      pending = pending.filter((item) => item !== entry);
      update();
    };
    const result = Promise.race([first, second]);
    result.then(done, done);
    return result;
  };
}

/** Starts the page again (the learner's "Try again"). */
export function reloadPage() {
  if (Platform.OS === 'web' && typeof window !== 'undefined') window.location.reload();
}
