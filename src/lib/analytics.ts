import { Platform } from 'react-native';

import { app } from '@/lib/firebase';

// Usage numbers (owner, 2026-10-20): Google Analytics for Firebase, web only.
//
// The Firebase project already has Google Analytics linked (measurementId in
// lib/firebase.ts). Page views are counted automatically; the events below are
// the few that show whether the app is working for learners:
//   sign_up, login, lesson_complete (+ first_lesson_complete), quiz_complete,
//   apex_challenge_complete, battle_start, battle_finish, stamp_sent, and (2026-12-30, data/usage.ts)
//   feature_open, quiz_step, ai_request. The learner's class (HB1…) is a property of the visit.
// Read them in the Firebase console → Analytics (or Google Analytics → Reports).
//
// Nothing personal is sent: no names, emails or answers, only the event, a few
// counts and Firebase's own anonymous user id. Analytics never blocks the app:
// every call is fire-and-forget and errors are ignored. On phones (native) it
// does nothing; the Android app is the website, so it is counted as web.

type Params = Record<string, string | number | boolean>;
type AnalyticsModule = typeof import('firebase/analytics');

let ready: Promise<{ mod: AnalyticsModule; analytics: import('firebase/analytics').Analytics } | null> | null = null;

// Analytics downloads its own settings and the Google tag script (about 100 KB) as soon as it
// starts, on the same connection and processor the app is using to open its first screen
// (measured 2026-12-18: two downloads of 1.6 s and 4 s during start-up). It waits a few seconds
// and then for an idle moment. Every event, and the signed-in learner's id, queues behind this
// one promise, so nothing is lost: only counted a few seconds later.
const START_AFTER_MS = 3000;

function whenQuiet(): Promise<void> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const idle = (globalThis as typeof globalThis & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
      if (typeof idle === 'function') idle(() => resolve(), { timeout: 2000 });
      else resolve();
    }, START_AFTER_MS);
  });
}

function load() {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return Promise.resolve(null);
  // Local checks with the Firebase emulators should not count as real use.
  if (process.env.EXPO_PUBLIC_FIREBASE_EMULATOR === '1') return Promise.resolve(null);
  if (!ready) {
    ready = whenQuiet()
      .then(() => import('firebase/analytics'))
      .then(async (mod) => ((await mod.isSupported()) ? { mod, analytics: mod.getAnalytics(app) } : null))
      .catch(() => null);
  }
  return ready;
}

/** Start Analytics early (page views are counted from here). Safe to call more than once. */
export function initAnalytics() {
  void load();
}

/** Record one event, e.g. track('lesson_complete', { lesson_id: 'fab-1' }). */
export function track(name: string, params?: Params) {
  void load().then((a) => {
    if (a) a.mod.logEvent(a.analytics, name, params);
  }).catch(() => undefined);
}

/** The learner's class and semester (e.g. 'HB2', '1'), so use can be compared between classes. */
export function setAnalyticsClass(classId: string | null, semester: number | null) {
  void load().then((a) => {
    if (a) a.mod.setUserProperties(a.analytics, { class_id: classId, semester: semester ? String(semester) : null });
  }).catch(() => undefined);
}

/** Link events to the signed-in account (Firebase's anonymous id, never an email), or clear it on sign-out. */
export function setAnalyticsUser(uid: string | null) {
  void load().then((a) => {
    if (a) a.mod.setUserId(a.analytics, uid);
  }).catch(() => undefined);
}
