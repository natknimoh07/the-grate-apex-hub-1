// Gets the most-used pages ready while the app is idle, so tapping a card or a tab opens the page
// straight away (owner, 2026-12-06: "after tapping there is a big delay before the screen opens").
//
// Every page is its own script that is only downloaded and started the first time the learner opens
// it. Starting it means running the code of everything the page uses, which on a phone took about a
// second before anything changed on screen (measured with a phone-speed processor: Study's first
// visit ~0.9–1.3 s, a course page ~0.4 s). Here those pages are downloaded and started a few seconds
// after the app opens, one at a time and only while the phone has nothing else to do. Opening the
// page later then only has to draw it. Nothing is drawn here and nothing is shown to the learner.
//
// Uses expo-router's own route list and its own loader (the same one opening a page uses), so a page
// is never loaded twice. If expo-router changes how that works, this does nothing.
import { Platform } from 'react-native';

import { loadQuietly } from '@/lib/page-loads';

/** Page files to get ready, most likely first (paths as in src/app). */
export const WARM_PAGES = [
  './learn/index.tsx',
  './index.tsx',
  './learn/hb-course.tsx',
  './learn/hb-lesson.tsx',
  './learn/lesson.tsx',
  './learn/topic.tsx',
  './learn/quiz.tsx',
  './learn/hb-practice.tsx',
  './profile.tsx',
  './social/index.tsx',
  './explore.tsx',
  './learn/results.tsx',
];

const START_AFTER_MS = 5000;

type RouteNode = { contextKey?: string; loadRoute?: () => unknown; children?: RouteNode[] };

function findRoutes(root: RouteNode | null | undefined) {
  const byKey = new Map<string, RouteNode>();
  const walk = (node: RouteNode | null | undefined) => {
    if (!node) return;
    if (node.contextKey && typeof node.loadRoute === 'function') byKey.set(node.contextKey, node);
    node.children?.forEach(walk);
  };
  walk(root);
  return byKey;
}

const whenIdle = (run: () => void) => {
  const w = globalThis as typeof globalThis & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number };
  if (typeof w.requestIdleCallback === 'function') w.requestIdleCallback(run, { timeout: 4000 });
  else setTimeout(run, 200);
};

let started = false;

function slowConnection() {
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (!connection) return false;
  return connection.saveData === true || ['slow-2g', '2g', '3g'].includes(connection.effectiveType ?? '');
}

/** Called once the app has started (app/_layout.tsx). Web only. */
export function warmPagesSoon() {
  if (started || Platform.OS !== 'web' || typeof window === 'undefined') return;
  started = true;
  // On a slow connection or with data saver on, every byte is the learner's: download pages only
  // when they are opened, so a page they tap never waits behind one they did not.
  if (slowConnection()) return;
  setTimeout(() => {
    let routes: Map<string, RouteNode>;
    try {
      // eslint-disable-next-line @typescript-eslint/no-require-imports
      const { store } = require('expo-router/build/global-state/store') as { store: { routeNode: RouteNode | null } };
      routes = findRoutes(store.routeNode);
    } catch {
      return;
    }
    const queue = WARM_PAGES.map((key) => routes.get(key)).filter((node): node is RouteNode => Boolean(node));
    const next = () => {
      const node = queue.shift();
      if (!node) return;
      // Hidden tab or a page busy with the learner: try again a little later.
      if (document.visibilityState !== 'visible') {
        queue.unshift(node);
        setTimeout(() => whenIdle(next), 3000);
        return;
      }
      let result: unknown;
      try {
        // Not shown as "Opening…" (lib/page-loads.ts): the learner did not ask for it.
        result = loadQuietly(() => node.loadRoute?.());
      } catch {
        result = null;
      }
      const after = () => setTimeout(() => whenIdle(next), 300);
      if (result && typeof (result as PromiseLike<unknown>).then === 'function') {
        Promise.resolve(result as PromiseLike<unknown>).then(after, after);
      } else {
        after();
      }
    };
    whenIdle(next);
  }, START_AFTER_MS);
}
