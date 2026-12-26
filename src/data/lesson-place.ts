// The learner's place in each lesson (rules in lesson-place-rules.ts). Kept on this device only, per account:
// it never reads or writes the database, so it adds nothing to the daily limits.
import { AppState } from 'react-native';

import { type LessonPage, type LessonPlace, placeKey, type Places, withoutLesson, withPlace } from '@/data/lesson-place-rules';
import { getAuthenticatedLearningUserId, readLearningCache, subscribeToLearningAuthChanges, writeLearningCache } from '@/data/learning-sync';

const KEY = 'grateapex_lesson_places';
const SAVE_AFTER_MS = 800;

let places: Places = {};
let loading: Promise<void> | null = null;
/** Whose places these are; undefined before the first load. */
let owner: string | null | undefined;
let timer: ReturnType<typeof setTimeout> | null = null;

async function load() {
  const user = await getAuthenticatedLearningUserId();
  owner = user;
  const saved = await readLearningCache(KEY).catch(() => null);
  if (!saved || (await getAuthenticatedLearningUserId()) !== user) return;
  try {
    const parsed = JSON.parse(saved);
    // Anything saved while this was loading is newer.
    if (parsed && typeof parsed === 'object') places = { ...parsed, ...places };
  } catch {
    // A damaged record: start again.
  }
}

export function loadLessonPlaces(): Promise<void> {
  loading ??= load().catch(() => undefined);
  return loading;
}

function saveNow() {
  if (timer) clearTimeout(timer);
  timer = null;
  void loadLessonPlaces().then(() => writeLearningCache(KEY, JSON.stringify(places))).catch(() => undefined);
}

function saveSoon() {
  timer ??= setTimeout(saveNow, SAVE_AFTER_MS);
}

/** The place last saved (after loadLessonPlaces). */
export const lessonPlace = (page: LessonPage, lessonId: string): LessonPlace | undefined => places[placeKey(page, lessonId)];

export function saveLessonPlace(page: LessonPage, lessonId: string, place: Omit<LessonPlace, 'at'>) {
  places = withPlace(places, placeKey(page, lessonId), { ...place, at: Date.now() });
  saveSoon();
}

export function clearLessonPlace(lessonId: string) {
  places = withoutLesson(places, lessonId);
  saveSoon();
}

export async function resetLessonPlaces() {
  await loadLessonPlaces();
  places = {};
  saveNow();
}

// Closing the app straight after scrolling still keeps the place.
AppState.addEventListener('change', (state) => { if (state !== 'active' && timer) saveNow(); });

subscribeToLearningAuthChanges((user) => {
  if (owner === user) return;
  owner = user;
  if (timer) clearTimeout(timer);
  timer = null;
  places = {};
  loading = null;
  if (user) void loadLessonPlaces();
});
