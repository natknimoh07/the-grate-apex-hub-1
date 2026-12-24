// The Android app (docs/android-app.md): a Trusted Web Activity that opens the
// live site full screen. Its APK is served from public/downloads.
import { Platform } from 'react-native';

import { LIVE_SITE } from '@/lib/live-site';

export const ANDROID_PACKAGE = 'com.grateapex.app';
export const ANDROID_APK_URL = `${LIVE_SITE}/downloads/grateapex.apk`;
export const ANDROID_APK_SIZE = '1.4 MB';

const KEY = 'grateapex_in_android_app';

/**
 * True when this page is running inside the Android app. The app opens the
 * site with an android-app:// referrer on its first page only, so it is
 * remembered for the session (not longer: the app shares storage with Chrome).
 */
export function inAndroidApp(): boolean {
  if (Platform.OS !== 'web' || typeof document === 'undefined') return false;
  try {
    if (document.referrer.startsWith(`android-app://${ANDROID_PACKAGE}`)) {
      window.sessionStorage.setItem(KEY, '1');
      return true;
    }
    return window.sessionStorage.getItem(KEY) === '1';
  } catch {
    return document.referrer.startsWith(`android-app://${ANDROID_PACKAGE}`);
  }
}

/** The link that opens the Android app's widget set-up screen with the learner's widget secret. */
export const widgetLinkFor = (secret: string) =>
  `intent://widget/${encodeURIComponent(secret)}#Intent;scheme=grateapex;package=${ANDROID_PACKAGE};end`;

/**
 * Connects the Android home-screen widget (owner, 2026-12-23): asks the server for a secret for this
 * learner (api/learners.mjs, signed-in learners only) and hands it to the installed app, which keeps
 * it and starts showing the widget's numbers. Returns a sentence to show the learner.
 */
export async function connectAndroidWidget(): Promise<string> {
  const { auth } = await import('@/lib/firebase');
  const { API_BASE } = await import('@/lib/live-site');
  const token = await auth.currentUser?.getIdToken();
  if (!token) return 'Please sign in first.';
  let secret = '';
  try {
    const response = await fetch(`${API_BASE}/api/learners`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${token}`, 'content-type': 'application/json' },
      body: JSON.stringify({ action: 'widget-token' }),
    });
    secret = ((await response.json()) as { token?: string }).token ?? '';
  } catch {
    secret = '';
  }
  if (!secret) return 'Could not connect the widget. Check your internet and try again.';
  window.location.href = widgetLinkFor(secret);
  return 'Opening the widget set-up. Follow the message from the app to put the widget on your home screen.';
}
