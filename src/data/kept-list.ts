// The device's copies of lists from the database (rules: kept-list-rules.ts). In the browser's bigger
// storage (IndexedDB) on the web, so they never fill localStorage.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { changeKept, type KeptSource, loadKept } from '@/data/kept-list-rules';
import { spareStore } from '@/lib/spare-store';

const store = spareStore ?? { get: (key: string) => AsyncStorage.getItem(key), set: (key: string, value: string) => AsyncStorage.setItem(key, value) };
const keyOf = (name: string) => `grateapex_list:${name}`;

/** The list, from this device when it is still right. `fresh` always reads it from the database. */
export const keptList = <T,>(name: string, source: KeptSource<T>, fresh = false) => loadKept(store, keyOf(name), source, Date.now(), fresh);

/** Puts a change made here into the copy, so it need not be read again. */
export const changeKeptList = <T,>(name: string, change: (items: T[]) => T[]) => changeKept<T>(store, keyOf(name), change);
