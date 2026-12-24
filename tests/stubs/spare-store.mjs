// The browser's bigger storage, in memory (stands in for src/lib/spare-store.ts).
export const kept = new Map();
export const spareStore = { get: async (key) => kept.get(key) ?? null, set: async (key, value) => void kept.set(key, value) };
