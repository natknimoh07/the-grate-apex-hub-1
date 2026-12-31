// The people-search list, built once and shared by every server copy (quota work, 2026-12-27).
// api/learners.mjs kept it only in memory, so each new serverless instance read every account in
// the main project again. A copy is now saved in grate-apex-8 (server only: its rules refuse the
// app, so nothing needs publishing) and used for KEEP_MS. If the main project has no reads left,
// an older copy (up to STALE_MS) is better than no search. Files starting with "_" are not routes.
export const KEEP_MS = 12 * 3_600_000; // every account is read twice a day (4 times until 2026-12-31)
export const STALE_MS = 72 * 3_600_000;
const PART_CHARS = 900_000; // under Firestore's 1 MB a document: saved as plain ASCII, one byte a character
const HEAD = 'systemStatus/learnerDirectory';

async function savedCopy(db) {
  try {
    const head = (await db.doc(HEAD).get()).data?.();
    const at = Number(head?.at) || 0;
    if (!at || !(head.parts > 0)) return null;
    const parts = await Promise.all(Array.from({ length: head.parts }, async (_, index) => (await db.doc(`${HEAD}_${index}`).get()).data?.()));
    if (parts.some((part) => part?.at !== at)) return null; // being rewritten just now
    return { at, list: JSON.parse(parts.map((part) => part.json).join('')) };
  } catch (error) {
    console.warn('Could not read the saved learner list:', error?.message ?? error);
    return null;
  }
}

async function saveCopy(db, list, at) {
  try {
    // Plain ASCII, so a part can never end in the middle of an emoji (which would spoil the letter).
    const json = JSON.stringify(list).replace(/[\u007f-\uffff]/g, (c) => `\\u${c.charCodeAt(0).toString(16).padStart(4, '0')}`);
    const parts = Math.max(1, Math.ceil(json.length / PART_CHARS));
    for (let index = 0; index < parts; index += 1) await db.doc(`${HEAD}_${index}`).set({ at, json: json.slice(index * PART_CHARS, (index + 1) * PART_CHARS) });
    await db.doc(HEAD).set({ at, parts });
  } catch (error) {
    console.warn('Could not save the learner list:', error?.message ?? error);
  }
}

/** `{ at, list }`: the saved copy while it is fresh, else read again with `build()`. `db` may be null. */
export async function learnerDirectory({ db, build, now = Date.now }) {
  const saved = db ? await savedCopy(db) : null;
  if (saved && now() - saved.at < KEEP_MS) return saved;
  try {
    const at = now();
    const list = await build();
    if (db) await saveCopy(db, list, at);
    return { at, list };
  } catch (error) {
    if (saved && now() - saved.at < STALE_MS) return saved;
    throw error;
  }
}
