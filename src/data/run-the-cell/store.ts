// Stars and missed items of the games built in the app (Run the Cell, Med Term Builder), on this device and
// on the learner's own account (account-sync, one small record per game; no rules change). Rules: records.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { saveSynced, syncedValue } from '@/data/account-sync';
import { auth } from '@/lib/firebase';

import { type CellRecords, cleanRecords, EMPTY, mergeRecords } from './records';

const uidNow = () => auth.currentUser?.uid ?? 'guest';

function gameStore(name: string) {
  const key = `grateapex_game_${name}`;
  let records: CellRecords = EMPTY;
  let owner: string | null = null;
  let loading: Promise<void> | null = null;
  const listeners = new Set<() => void>();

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
      const saved = await AsyncStorage.getItem(`${key}:${uid}`).catch(() => null);
      let local = EMPTY;
      try {
        local = cleanRecords(JSON.parse(saved ?? 'null'));
      } catch {
        // A damaged copy: start from the account's.
      }
      if (owner !== uid) return;
      set(mergeRecords(local, records));
      const remote = cleanRecords(await syncedValue<unknown>(name).catch(() => undefined));
      if (owner === uid) set(mergeRecords(records, remote));
    })();
    return loading;
  }

  async function change(update: (records: CellRecords) => CellRecords) {
    await load();
    const next = update(records);
    if (next === records) return;
    set(next);
    void AsyncStorage.setItem(`${key}:${uidNow()}`, JSON.stringify(records)).catch(() => undefined);
    if (auth.currentUser) saveSynced(name, records);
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

  return { change, useRecords: () => useSyncExternalStore(subscribe, () => records, () => records) };
}

const cell = gameStore('runTheCell');
export const changeCellRecords = cell.change;
export const useCellRecords = cell.useRecords;

const terms = gameStore('medTerms');
export const changeTermRecords = terms.change;
export const useTermRecords = terms.useRecords;
