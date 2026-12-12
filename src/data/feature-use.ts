// Which features this learner uses (data/feature-use-rules.ts), kept on the device and
// on the account (`synced.featureUse`, data/account-sync.ts). No extra Firebase reads:
// the account copy comes from the progress document already read at sign-in, and the
// account is written at most once every 10 minutes (and when the app is put away).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState } from 'react';
import { Platform } from 'react-native';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { addUse, emptyTally, type FeatureId, type FeatureTally, mergeTallies, tallyTotals } from '@/data/feature-use-rules';
import { auth } from '@/lib/firebase';

export * from '@/data/feature-use-rules';

const DEVICE_KEY = 'grateapex_device_id';
const keyFor = (uid: string) => `grateapex_feature_use:${uid}`;
/** The account copy is written at most this often. */
export const FEATURE_USE_SAVE_EVERY_MS = 10 * 60_000;

let device: Promise<string> | null = null;
function deviceId(): Promise<string> {
  if (!device) {
    device = (async () => {
      const saved = await AsyncStorage.getItem(DEVICE_KEY).catch(() => null);
      if (saved) return saved;
      const made = `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 10)}`;
      await AsyncStorage.setItem(DEVICE_KEY, made).catch(() => undefined);
      return made;
    })();
  }
  return device;
}

type State = { uid: string | null; tally: FeatureTally; ready: boolean };
let state: State = { uid: null, tally: emptyTally(), ready: false };
let loading: { uid: string; promise: Promise<State> } | null = null;
const listeners = new Set<(value: State) => void>();

function publish(next: State) {
  state = next;
  listeners.forEach((listener) => listener(next));
}

async function currentUid() {
  await auth.authStateReady();
  return auth.currentUser?.uid ?? null;
}

/** This account's tally: the device copy and the account copy together. */
export async function loadFeatureUse(): Promise<State> {
  const uid = await currentUid();
  if (!uid) {
    if (state.uid || !state.ready) publish({ uid: null, tally: emptyTally(), ready: true });
    return state;
  }
  if (loading && loading.uid === uid) return loading.promise;
  const promise = (async () => {
    const local = await AsyncStorage.getItem(keyFor(uid))
      .then((raw) => (raw ? (JSON.parse(raw) as FeatureTally) : undefined))
      .catch(() => undefined);
    const remote = await syncedValue<FeatureTally>('featureUse').catch(() => undefined);
    const merged = mergeTallies(mergeTallies(local, remote), state.uid === uid ? state.tally : undefined);
    const next = { uid, tally: merged, ready: true };
    publish(next);
    return next;
  })();
  loading = { uid, promise };
  promise.catch(() => { if (loading?.promise === promise) loading = null; });
  return promise;
}

let dirty = false;
let lastSaved = 0;
let timer: ReturnType<typeof setTimeout> | null = null;

/** Sends the tally to the account now, if it changed since the last time. */
export function flushFeatureUse() {
  if (timer) { clearTimeout(timer); timer = null; }
  if (!dirty || !state.uid) return;
  dirty = false;
  lastSaved = Date.now();
  saveSynced('featureUse', state.tally);
}

function scheduleSave() {
  dirty = true;
  const wait = lastSaved + FEATURE_USE_SAVE_EVERY_MS - Date.now();
  if (wait <= 0) { flushFeatureUse(); return; }
  if (!timer) timer = setTimeout(flushFeatureUse, wait);
}

if (Platform.OS === 'web' && typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') flushFeatureUse();
  });
}

/** One use of a feature (a page opened, a stump sent, a story posted). Signed out: nothing. */
export async function recordFeatureUse(feature: FeatureId) {
  try {
    const loaded = await loadFeatureUse();
    if (!loaded.uid) return;
    const { tally, changed } = addUse(state.tally, await deviceId(), feature, Date.now());
    if (!changed || state.uid !== loaded.uid) return;
    publish({ ...state, tally });
    await AsyncStorage.setItem(keyFor(loaded.uid), JSON.stringify(tally)).catch(() => undefined);
    scheduleSave();
  } catch {
    // Counting is a nice-to-have: never break the page that was opened.
  }
}

/** Uses of each feature on all this account's devices, and whether they have loaded. */
export function useFeatureUseTotals() {
  const [value, setValue] = useState(state);
  useEffect(() => {
    listeners.add(setValue);
    void loadFeatureUse().then(setValue).catch(() => undefined);
    return () => {
      listeners.delete(setValue);
    };
  }, []);
  return { totals: tallyTotals(value.tally), ready: value.ready, since: value.tally.since ?? null };
}
