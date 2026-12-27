// When grate-apex-live's free daily WRITES are used up, a learner's answers are saved in grate-apex-8
// instead (owner, 2026-12-19: "distribute a fraction of their writes to those projects once writes on
// grateapex live are exhausted"). grate-apex-8 holds only bell notifications and question reports, so it has
// the most writes to spare. Only the answers move over (the same day documents, merged by answer id, so
// reading them from both places is safe): XP, lesson progress and the rest still wait on the device until
// the allowance comes back at 08:00 GMT. Works only while grate-apex-8 is switched on (alerts-home.ts).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { arrayUnion, collection, doc, getDocs, limit, onSnapshot, orderBy, query, serverTimestamp, writeBatch, type Unsubscribe, Timestamp, where } from 'firebase/firestore';

import { alertsDb, alertsReady, ALERTS_ON_GRATE_APEX_8 } from '@/data/alerts-home';
import { ATTEMPT_DAYS, type AttemptRow, nextResetAt, rowsOfDay, storable } from '@/data/question-attempt-days';

const KEY = 'grateapex_live_writes_exhausted_until';
let exhaustedUntil: number | null = null;

/** Can answers be saved somewhere else when grate-apex-live is out of writes? */
export const OVERFLOW_AVAILABLE = ALERTS_ON_GRATE_APEX_8;

async function loadUntil(): Promise<number> {
  if (exhaustedUntil === null) {
    exhaustedUntil = Number(await AsyncStorage.getItem(KEY).catch(() => null)) || 0;
  }
  return exhaustedUntil;
}

/** True from the moment grate-apex-live refused a write for lack of its daily allowance, until it resets. */
export async function liveWritesExhausted(now = Date.now()): Promise<boolean> {
  return (await loadUntil()) > now;
}

export async function markLiveWritesExhausted(now = Date.now()): Promise<void> {
  exhaustedUntil = nextResetAt(now);
  await AsyncStorage.setItem(KEY, String(exhaustedUntil)).catch(() => undefined);
}

const daysCollection = (uid: string) => collection(alertsDb, 'learningOverflow', uid, ATTEMPT_DAYS);

/** Saves the answers (grouped by day) in grate-apex-8. Returns false when that is not possible. */
export async function writeOverflowDays(uid: string, groups: ReadonlyMap<string, readonly AttemptRow[]>): Promise<boolean> {
  if (!OVERFLOW_AVAILABLE) return false;
  try {
    await alertsReady();
    const batch = writeBatch(alertsDb);
    for (const [day, rows] of groups) {
      batch.set(doc(alertsDb, 'learningOverflow', uid, ATTEMPT_DAYS, day), { day, attempts: arrayUnion(...rows.map(storable)), savedAt: serverTimestamp() }, { merge: true });
    }
    await batch.commit();
    return true;
  } catch (error) {
    console.warn('Could not save answers in the overflow project:', error);
    return false;
  }
}

/** Only the days saved after `since`, or the newest days. */
const overflowQuery = (uid: string, days: number, since: number | null) => (since === null
  ? query(daysCollection(uid), orderBy('day', 'desc'), limit(days))
  : query(daysCollection(uid), where('savedAt', '>', Timestamp.fromMillis(since)), orderBy('savedAt', 'asc'), limit(days)));

/** The answers saved there (a few reads: one document per day with answers). Null when it could not be read. */
export async function readOverflowAttempts(uid: string, days: number, since: number | null = null): Promise<AttemptRow[] | null> {
  if (!OVERFLOW_AVAILABLE) return [];
  try {
    await alertsReady();
    const snap = await getDocs(overflowQuery(uid, days, since));
    return snap.docs.flatMap((item) => rowsOfDay(item.data()));
  } catch {
    return null;
  }
}

/** Answers saved there from another device, live. */
export function watchOverflowAttempts(uid: string, onRows: (rows: AttemptRow[]) => void, since: number): Unsubscribe {
  if (!OVERFLOW_AVAILABLE) return () => undefined;
  let stopped = false;
  let stop: Unsubscribe = () => undefined;
  void alertsReady().then(() => {
    if (stopped) return;
    stop = onSnapshot(
      overflowQuery(uid, 30, since),
      (snap) => { if (!snap.metadata.fromCache) onRows(snap.docs.flatMap((item) => rowsOfDay(item.data()))); },
      () => undefined,
    );
  }).catch(() => undefined);
  return () => { stopped = true; stop(); };
}
