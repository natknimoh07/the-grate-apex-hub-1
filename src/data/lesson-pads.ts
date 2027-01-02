// Where lesson notes are kept: on the device at once, and on the account a few seconds later,
// progress/{uid}/lessonPads/{lesson}, owner only (firestore.grate-apex.rules). Until those rules are
// published the notes stay on the device and are sent the next time. Rules: data/lesson-pads-rules.ts.
import { collection, deleteDoc, doc, getDoc, getDocs, serverTimestamp, setDoc } from 'firebase/firestore';
import { useEffect, useSyncExternalStore } from 'react';

import { inkSize, isEmptyPad, MAX_INK, MAX_TEXT, mergePad, packInk, type Pad, type PadInfo, parseInk, richOf, spansInInk, type Stroke } from '@/data/lesson-pads-rules';
import { slice, type Span } from '@/data/note-format';
import { readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';
import { auth, db } from '@/lib/firebase';

const STORE = 'grateapex_lesson_pads';
type Pads = Record<string, Pad>;
const EMPTY: Pads = {};

let pads: Pads = EMPTY;
let loading: Promise<void> | null = null;
const listeners = new Set<() => void>();
const checked = new Set<string>();
const timers = new Map<string, ReturnType<typeof setTimeout>>();
let deviceTimer: ReturnType<typeof setTimeout> | null = null;

const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
};
const padRef = (uid: string, lessonId: string) => doc(db, 'progress', uid, 'lessonPads', encodeURIComponent(lessonId));

async function loadDevice() {
  const saved = await readLearningCache(STORE).catch(() => null);
  if (!saved) return;
  try { pads = { ...(JSON.parse(saved) as Pads), ...pads }; emit(); } catch { /* damaged: the account's copy is read */ }
}

const ensureDevice = () => (loading ??= loadDevice());

function writeDevice() {
  if (deviceTimer) clearTimeout(deviceTimer);
  deviceTimer = null;
  void writeLearningCache(STORE, JSON.stringify(pads)).catch((problem) => console.warn('Could not save notes on this device:', problem));
}

function put(lessonId: string, pad: Pad | undefined) {
  const next = { ...pads };
  if (pad) next[lessonId] = pad;
  else delete next[lessonId];
  pads = next;
  emit();
  if (deviceTimer) clearTimeout(deviceTimer);
  deviceTimer = setTimeout(writeDevice, 400);
}

function fromAccount(data: Record<string, unknown> | undefined): Pad | null {
  if (!data || typeof data.lessonId !== 'string') return null;
  return {
    lessonId: data.lessonId,
    title: String(data.title ?? ''),
    group: String(data.group ?? ''),
    topic: String(data.topic ?? ''),
    text: String(data.text ?? ''),
    spans: spansInInk(String(data.text ?? ''), data.ink),
    strokes: parseInk(data.ink),
    at: Number(data.at) || 0,
  };
}

async function send(lessonId: string) {
  const timer = timers.get(lessonId);
  if (timer) clearTimeout(timer);
  timers.delete(lessonId);
  const uid = auth.currentUser?.uid;
  const pad = pads[lessonId];
  if (!uid || !pad?.dirty) return;
  try {
    if (isEmptyPad(pad)) await deleteDoc(padRef(uid, lessonId));
    else {
      await setDoc(padRef(uid, lessonId), {
        lessonId, title: pad.title.slice(0, 200), group: pad.group.slice(0, 120), topic: pad.topic.slice(0, 200),
        text: pad.text.slice(0, MAX_TEXT), ink: packInk(pad), at: pad.at, savedAt: serverTimestamp(),
      });
    }
    const now = pads[lessonId];
    // Changed again while sending: it stays waiting for the next save.
    if (now?.at === pad.at) put(lessonId, isEmptyPad(now) ? undefined : { ...now, base: pad.at, dirty: false });
    else if (now) put(lessonId, { ...now, base: pad.at });
  } catch (problem) {
    console.warn('Notes are kept on this device for now:', problem);
  }
}

/** Sends everything waiting now (the learner is leaving). */
export function flushPads() {
  if (deviceTimer) writeDevice();
  for (const lessonId of [...timers.keys()]) void send(lessonId);
}
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushPads(); });
}

function schedule(lessonId: string) {
  const old = timers.get(lessonId);
  if (old) clearTimeout(old);
  timers.set(lessonId, setTimeout(() => void send(lessonId), 5000));
}

/** Changes a lesson's note: typed text (with its formatting), strokes, or both. False when the drawing page is full. */
export function savePad(info: PadInfo, changes: { text?: string; spans?: Span[]; strokes?: Stroke[] }): boolean {
  const before = pads[info.lessonId];
  if (changes.strokes && inkSize(changes.strokes) > MAX_INK && changes.strokes.length >= (before?.strokes.length ?? 0)) return false;
  const words = changes.text === undefined ? richOf(before ?? { text: '' }) : { text: changes.text, spans: changes.spans ?? [] };
  const next: Pad = {
    ...before,
    ...info,
    ...slice(words, 0, MAX_TEXT),
    strokes: changes.strokes ?? before?.strokes ?? [],
    at: Math.max(Date.now(), (before?.at ?? 0) + 1),
    dirty: true,
  };
  // A note never sent and emptied again leaves no trace.
  if (isEmptyPad(next) && next.base === undefined) put(info.lessonId, undefined);
  else put(info.lessonId, next);
  schedule(info.lessonId);
  return true;
}

/** Reads one lesson's note from the account, once per visit (one read). */
export async function loadPad(lessonId: string): Promise<void> {
  // Straight after a refresh the sign-in is still being restored: wait for it.
  await auth.authStateReady();
  await ensureDevice();
  const uid = auth.currentUser?.uid;
  if (!uid || checked.has(lessonId)) return;
  try {
    const snap = await Promise.race([
      getDoc(padRef(uid, lessonId)),
      new Promise<never>((_, reject) => setTimeout(() => reject(new Error('slow')), 5000)),
    ]);
    checked.add(lessonId);
    // An answer from the browser's own copy cannot say that a note was deleted.
    if (!snap.exists() && snap.metadata.fromCache) return;
    const merged = mergePad(pads[lessonId], fromAccount(snap.data()));
    if (merged !== pads[lessonId]) put(lessonId, merged);
    if (merged?.dirty) schedule(lessonId);
  } catch (problem) {
    console.warn('Could not read this lesson’s note from your account:', problem);
  }
}

/** Every note, for the Review notes page. */
export async function loadAllPads(): Promise<void> {
  await auth.authStateReady();
  await ensureDevice();
  const uid = auth.currentUser?.uid;
  if (!uid) return;
  const snap = await getDocs(collection(db, 'progress', uid, 'lessonPads'));
  const remote = new Map(snap.docs.map((item) => [decodeURIComponent(item.id), fromAccount(item.data())]));
  for (const lessonId of new Set([...Object.keys(pads), ...remote.keys()])) {
    const there = remote.get(lessonId) ?? null;
    if (!there && snap.metadata.fromCache) continue;
    const merged = mergePad(pads[lessonId], there);
    checked.add(lessonId);
    if (merged !== pads[lessonId]) put(lessonId, merged);
    if (merged?.dirty) schedule(lessonId);
  }
}

/** My note for a lesson as it stands on this device (after loadPad). */
export const padNow = (lessonId: string): Pad | undefined => pads[lessonId];

export function usePads(): Pads {
  const all = useSyncExternalStore(subscribe, () => pads, () => EMPTY);
  useEffect(() => { void auth.authStateReady().then(ensureDevice); }, []);
  return all;
}

let account: string | null | undefined;
subscribeToLearningAuthChanges((userId) => {
  if (account === userId) return;
  // The first word after opening the app is not a change of account: nothing to forget.
  const first = account === undefined;
  account = userId;
  if (first) return;
  for (const timer of timers.values()) clearTimeout(timer);
  timers.clear();
  if (deviceTimer) clearTimeout(deviceTimer);
  deviceTimer = null;
  checked.clear();
  pads = EMPTY;
  loading = null;
  emit();
});
