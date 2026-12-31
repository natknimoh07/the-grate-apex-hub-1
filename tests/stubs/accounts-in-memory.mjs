// Stand-in for firebase/firestore as data/account-sync.ts uses it: progress/{uid}, kept in memory.
export const accounts = new Map(); // uid → the document
/** `offline` refuses everything; `gate` holds reads back until it resolves. */
export const network = { offline: false, gate: null };

export const doc = (_db, _collection, uid) => ({ uid });
export const deleteField = () => undefined;
export async function getDoc({ uid }) {
  if (network.gate) await network.gate;
  if (network.offline) throw new Error('offline');
  return { data: () => structuredClone(accounts.get(uid)) };
}
export async function setDoc({ uid }, value) {
  if (network.offline) throw new Error('offline');
  const before = accounts.get(uid) ?? {};
  accounts.set(uid, { ...before, ...value, synced: { ...before.synced, ...value.synced } });
}
