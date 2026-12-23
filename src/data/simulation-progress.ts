// The learner's simulation progress: on this device and on their own account
// (account-sync `synced.simulations`, one small record; no rules change).
// Rules: data/simulations/progress-rules.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { cleanRecords, mergeRecords, type SimulationRecord, type SimulationRecords, withChallenge, withPredictions } from '@/data/simulations/progress-rules';
import { auth } from '@/lib/firebase';

const KEY = 'grateapex_simulations';
let records: SimulationRecords = {};
let owner: string | null = null;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();

const uidNow = () => auth.currentUser?.uid ?? 'guest';

function load(): Promise<void> {
  const uid = uidNow();
  if (owner === uid && loading) return loading;
  owner = uid;
  records = {};
  loading = (async () => {
    const saved = await AsyncStorage.getItem(`${KEY}:${uid}`).catch(() => null);
    let local: SimulationRecords = {};
    try {
      local = cleanRecords(JSON.parse(saved ?? 'null'));
    } catch {
      // A damaged copy: start from the account's.
    }
    if (owner !== uid) return;
    set(mergeRecords(local, records));
    const remote = cleanRecords(await syncedValue<unknown>('simulations').catch(() => undefined));
    if (owner !== uid || !Object.keys(remote).length) return;
    set(mergeRecords(records, remote));
  })();
  return loading;
}

function set(next: SimulationRecords) {
  records = next;
  listeners.forEach((listener) => listener());
}

async function change(lessonId: string, update: (record: SimulationRecord | undefined) => SimulationRecord) {
  await load();
  const next = update(records[lessonId]);
  if (next === records[lessonId]) return;
  set({ ...records, [lessonId]: next });
  void AsyncStorage.setItem(`${KEY}:${uidNow()}`, JSON.stringify(records)).catch(() => {});
  if (auth.currentUser) saveSynced('simulations', records);
}

export function savePredictions(lessonId: string, missed: string[], challenges: string[]) {
  return change(lessonId, (record) => withPredictions(record, missed, challenges, Date.now()));
}

export function saveChallenge(lessonId: string, id: string, challenges: string[]) {
  return change(lessonId, (record) => withChallenge(record, id, challenges, Date.now()));
}

function subscribe(listener: () => void) {
  void load();
  listeners.add(listener);
  // The bell listens from the start, before the account is known: load again once it is.
  const unsubscribe = auth.onAuthStateChanged(() => void load());
  return () => {
    listeners.delete(listener);
    unsubscribe();
  };
}

export function useSimulationRecords(): SimulationRecords {
  return useSyncExternalStore(subscribe, () => records, () => records);
}
