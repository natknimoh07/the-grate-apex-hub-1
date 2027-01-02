import { Platform } from 'react-native';

import type { SpareStore } from '@/data/learning/cache-store';

// The browser's bigger storage (IndexedDB), for saved learning that no longer fits in
// localStorage (about 5 million characters for the whole site). Web only; phones have no such limit.

const NAME = 'grateapex-learning';
const TABLE = 'kept';
const TIMEOUT_MS = 5000; // a browser that never answers must not hold up saving

let opening: Promise<IDBDatabase> | null = null;

const inTime = <T,>(work: Promise<T>) =>
  new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('The browser database did not answer.')), TIMEOUT_MS);
    work.then(resolve, reject).finally(() => clearTimeout(timer));
  });

function open() {
  if (!opening) {
    opening = new Promise<IDBDatabase>((resolve, reject) => {
      const request = indexedDB.open(NAME, 1);
      request.onupgradeneeded = () => request.result.createObjectStore(TABLE);
      request.onsuccess = () => {
        request.result.onclose = () => { opening = null; };
        resolve(request.result);
      };
      request.onerror = () => reject(request.error);
    });
    opening.catch(() => { opening = null; });
  }
  return opening;
}

async function run<T>(mode: IDBTransactionMode, action: (table: IDBObjectStore) => IDBRequest<T>): Promise<T> {
  const database = await open();
  return new Promise<T>((resolve, reject) => {
    const transaction = database.transaction(TABLE, mode);
    const request = action(transaction.objectStore(TABLE));
    // Written only when the whole transaction is done.
    transaction.oncomplete = () => resolve(request.result);
    transaction.onerror = () => reject(transaction.error);
    transaction.onabort = () => reject(transaction.error ?? new Error('Not saved.'));
  });
}

/** Removes every record whose name contains `part` (an account's id, when the account is deleted). */
export async function clearSpareRecords(part: string) {
  if (!spareStore) return;
  const keys = await inTime(run<IDBValidKey[]>('readonly', (table) => table.getAllKeys()));
  for (const key of keys) if (String(key).includes(part)) await inTime(run('readwrite', (table) => table.delete(key)));
}

export const spareStore: SpareStore | null =
  Platform.OS === 'web' && typeof indexedDB !== 'undefined'
    ? {
        get: async (key) => {
          const value = await inTime(run<unknown>('readonly', (table) => table.get(key)));
          return typeof value === 'string' ? value : null;
        },
        set: async (key, value) => void (await inTime(run('readwrite', (table) => table.put(value, key)))),
      }
    : null;
