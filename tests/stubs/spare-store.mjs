// The browser's bigger storage, in memory (stands in for src/lib/spare-store.ts).
export const kept = new Map();
export const spareStore = { get: async (key) => kept.get(key) ?? null, set: async (key, value) => void kept.set(key, value) };
export const clearSpareRecords = async (part) => { for (const key of kept.keys()) if (key.includes(part)) kept.delete(key); };
