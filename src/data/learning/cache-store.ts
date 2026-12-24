// Saved learning on this device (owner, 2026-12-24: "some stuff are not saving, for example the
// lessons I have done and my streak"). A browser gives the whole site about 5 million characters of
// localStorage. Once it was full every save failed quietly, and the lesson and streak were gone the
// next time the app opened. Now a save that does not fit goes to the browser's bigger storage:
//   1. the largest record (the answer history) moves there first, which frees room for the rest;
//   2. if that is not enough, the record being saved goes there too.
// A record is moved only after its copy there is written. Pure: tests/saving-progress.test.mjs.

export type MainStore = {
  getItem: (key: string) => Promise<string | null>;
  setItem: (key: string, value: string) => Promise<void>;
  removeItem: (key: string) => Promise<void>;
};
export type SpareStore = {
  get: (key: string) => Promise<string | null>;
  set: (key: string, value: string) => Promise<void>;
};

export function createCacheStore(main: MainStore, spare: SpareStore | null) {
  const moved = new Set<string>(); // records that now live in the bigger storage
  const queues = new Map<string, Promise<unknown>>();

  /** One thing at a time per record, so an older save never lands after a newer one. */
  function inTurn<T>(key: string, work: () => Promise<T>): Promise<T> {
    const next = (queues.get(key) ?? Promise.resolve()).then(work, work);
    queues.set(key, next.catch(() => undefined));
    return next;
  }

  async function toSpare(key: string, value: string) {
    if (!spare) throw new Error('No other storage on this device.');
    await spare.set(key, value);
    moved.add(key);
    await main.removeItem(key); // the older copy: reading prefers the main store
  }

  return {
    read: (key: string) =>
      inTurn(key, async () => {
        const value = await main.getItem(key);
        if (value !== null || !spare) return value;
        const kept = await spare.get(key).catch(() => null);
        if (kept !== null) moved.add(key);
        return kept;
      }),

    /** `large`: records to move out first when the main store is full. */
    write: (key: string, value: string, large: readonly string[] = []) =>
      inTurn(key, async () => {
        if (moved.has(key)) {
          try {
            return await toSpare(key, value);
          } catch {
            moved.delete(key); // that storage stopped working: try the main one again
          }
        }
        try {
          return await main.setItem(key, value);
        } catch (full) {
          if (!spare) throw full;
          for (const other of large) {
            if (other === key) continue;
            try {
              await inTurn(other, async () => {
                const kept = await main.getItem(other);
                if (kept !== null) await toSpare(other, kept);
              });
            } catch {
              // It stays where it is.
            }
          }
          if (!large.includes(key)) {
            try {
              return await main.setItem(key, value);
            } catch {
              // Still no room.
            }
          }
          await toSpare(key, value);
        }
      }),
  };
}
