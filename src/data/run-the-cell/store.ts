// Run the Cell: stars and repairs, on this device and on the learner's own account
// (account-sync `synced.runTheCell`, one small record; no rules change). Rules: records.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { auth } from '@/lib/firebase';

import { type CellRecords, cleanRecords, EMPTY, mergeRecords } from './records';

const KEY = 'grateapex_run_the_cell';
let records: CellRecords = EMPTY;
let owner: string | null = null;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const uidNow = () => auth.currentUser?.uid ?? 'guest';

function set(next: CellRecords) {
  records = next;
  listeners.forEach((listener) => listener());
}

function load(): Promise<void> {
  const uid = uidNow();
  if (owner === uid && loading) return loading;
  owner = uid;
  records = EMPTY;
  loading = (async () => {
    const saved = await AsyncStorage.getItem(`${KEY}:${uid}`).catch(() => null);
    let local = EMPTY;
    try {
      local = cleanRecords(JSON.parse(saved ?? 'null'));
    } catch {
      // A damaged copy: start from the account's.
    }
    if (owner !== uid) return;
    set(mergeRecords(local, records));
    const remote = cleanRecords(await syncedValue<unknown>('runTheCell').catch(() => undefined));
    if (owner === uid) set(mergeRecords(records, remote));
  })();
  return loading;
}

export async function changeCellRecords(update: (records: CellRecords) => CellRecords) {
  await load();
  const next = update(records);
  if (next === records) return;
  set(next);
  void AsyncStorage.setItem(`${KEY}:${uidNow()}`, JSON.stringify(records)).catch(() => undefined);
  if (auth.currentUser) saveSynced('runTheCell', records);
}

function subscribe(listener: () => void) {
  void load();
  listeners.add(listener);
  const unsubscribe = auth.onAuthStateChanged(() => void load());
  return () => {
    listeners.delete(listener);
    unsubscribe();
  };
}

export const useCellRecords = () => useSyncExternalStore(subscribe, () => records, () => records);
