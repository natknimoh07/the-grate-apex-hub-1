// The device's copy of other learners' profiles and scores (rules: people-cache-rules.ts).
// Kept in the browser's bigger storage (IndexedDB) so pictures never fill localStorage.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { doc, getDoc } from 'firebase/firestore';

import { freshPerson, keptFields, type KeptPerson, type PeopleKept, type PeopleKind, PEOPLE_KEEP_MS, prunePeople } from '@/data/people-cache-rules';
import { auth, db } from '@/lib/firebase';
import { spareStore } from '@/lib/spare-store';

const KEY = 'grateapex_people_2'; // _2: copies with the bio and class, which profiles show (left out by mistake from 2026-12-28)
let kept: Promise<PeopleKept> | null = null;
let timer: ReturnType<typeof setTimeout> | null = null;

function load() {
  kept ??= (spareStore ? spareStore.get(KEY) : AsyncStorage.getItem(KEY))
    .then((text) => JSON.parse(text ?? '{}') as PeopleKept)
    .catch(() => ({}) as PeopleKept);
  return kept;
}

function saveSoon(all: PeopleKept) {
  if (timer) return;
  timer = setTimeout(() => {
    timer = null;
    const text = JSON.stringify(prunePeople(all, Date.now()));
    void (spareStore ? spareStore.set(KEY, text) : AsyncStorage.setItem(KEY, text)).catch(() => undefined);
  }, 2000);
}

/** Reads one learner from the database now and remembers the answer. Null when it cannot be read. */
export async function readPersonNow(kind: PeopleKind, uid: string) {
  const all = await load();
  const snap = await getDoc(doc(db, kind, uid)).catch(() => null);
  if (!snap) return null;
  const data = keptFields(kind, snap.data() ?? {}) as Record<string, any>;
  const at = Date.now();
  // The browser's own offline copy is not news, so it is not stamped as just read.
  if (!snap.metadata.fromCache) {
    all[`${kind}:${uid}`] = { at, data };
    saveSoon(all);
  }
  return { data, at };
}

/** What the device remembers about someone, however old, without reading anything. */
export async function rememberedPerson(kind: PeopleKind, uid: string): Promise<KeptPerson | undefined> {
  return (await load())[`${kind}:${uid}`];
}

/** The remembered copy while it is fresh, otherwise the database; an old copy if that fails. */
export async function readPerson(kind: PeopleKind, uid: string, keepMs = PEOPLE_KEEP_MS): Promise<{ data: Record<string, any>; at: number } | null> {
  const entry = (await load())[`${kind}:${uid}`];
  // My own is always read (the live listener on it makes that free): a new picture shows at once.
  if (uid !== auth.currentUser?.uid && freshPerson(entry, Date.now(), keepMs)) return entry;
  return (await readPersonNow(kind, uid)) ?? entry ?? null;
}
