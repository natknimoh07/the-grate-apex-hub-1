import AsyncStorage from '@react-native-async-storage/async-storage';

// The learner's app experience: Legacy (id 'originals', formerly named
// "The Originals") or Originate (Hybrid was removed on 2026-10-18; a learner who
// had it is asked to choose again)
// (docs/experiences-architecture.md). An interface choice only — it never
// changes data, and it is independent of Appearance (themes).
//
// Saved on the account as users/{uid}.experience (allowed by the deployed
// rules). A learner without a saved choice is offered the chooser, or can use
// the default interface on this device and choose later in Settings.
/** On: signed-in learners without a saved choice are offered the chooser. */
export const EXPERIENCES_ENABLED = true;

export const EXPERIENCES = ['originals', 'originate'] as const;
export type ExperienceId = (typeof EXPERIENCES)[number];

export const EXPERIENCE_INFO: Record<ExperienceId, { name: string; summary: string }> = {
  originals: {
    name: 'Legacy',
    summary: 'The original GrAte Apex Hub, as it was: its colours, emoji, fonts, glass panels, gradient background and navigation — with every new feature inside it.',
  },
  originate: { name: 'OrigiNate', summary: 'The new GrAte Apex Hub design: its themes, layouts, icons and sidebar, in a clean, simple style.' },
};

/** The default experience: shown until a learner chooses, and preselected in the chooser (OrigiNate since 2026-11-03, owner). */
export const DEFAULT_EXPERIENCE: ExperienceId = 'originate';

export function isExperience(value: unknown): value is ExperienceId {
  return typeof value === 'string' && (EXPERIENCES as readonly string[]).includes(value);
}

/** True when the learner must choose (switch on, profile read, no valid choice saved). */
export function needsExperience(profile: Record<string, unknown> | undefined, profileLoaded: boolean, enabled = EXPERIENCES_ENABLED) {
  return enabled && profileLoaded && !isExperience(profile?.experience);
}

// A new learner chooses the interface before the username. A new Google account
// has no account record yet (the rules create it together with the username),
// so the choice is held here, the app is drawn in it, and it is saved on the
// account right after the username is chosen (choose-username).
let held: ExperienceId | null = null;
const SKIPPED_EXPERIENCE_KEY = 'grateapex_experience_skipped:';
const skippedOnDevice = new Set<string>();

/** The interface chosen before the account could store it, if any. */
export function heldExperience() {
  return held;
}

export function holdExperience(experience: ExperienceId) {
  held = experience;
}

/** Use the default on this device for now, without saving a choice to the account. */
export async function skipExperienceForNow(uid: string) {
  skippedOnDevice.add(uid);
  await AsyncStorage.setItem(SKIPPED_EXPERIENCE_KEY + uid, '1');
}

/** Synchronous same-session check, used while the route guard refreshes its state. */
export function isExperienceSkippedInMemory(uid: string) {
  return skippedOnDevice.has(uid);
}

/** Read the per-device skip before the route guard decides whether to show the chooser. */
export async function loadExperienceSkipped(uid: string) {
  if (skippedOnDevice.has(uid)) return true;
  try {
    const skipped = (await AsyncStorage.getItem(SKIPPED_EXPERIENCE_KEY + uid)) === '1';
    if (skipped) skippedOnDevice.add(uid);
    return skipped;
  } catch {
    return false;
  }
}

/** Saves a held choice on the account (after the username exists). Kept held until the profile reloads with it. */
export async function saveHeldExperience() {
  if (held) await saveExperience(held);
}

/** Saves the choice on the account. Throws when it can't be saved. */
export async function saveExperience(experience: ExperienceId) {
  if (!isExperience(experience)) throw new Error('Choose one of the two interfaces.');
  // Loaded on use: keeps this module testable.
  const [{ auth, db }, { doc, setDoc }] = await Promise.all([import('@/lib/firebase'), import('firebase/firestore')]);
  await auth.authStateReady();
  const uid = auth.currentUser?.uid;
  if (!uid) throw new Error('Sign in to choose your interface.');
  // Only the write: re-reading the whole profile afterwards failed whenever the day's free
  // reads were used up, and the choice then never showed. A write that can't reach Firebase
  // yet is kept on the device and sent when it answers, so after a while we carry on.
  const write = setDoc(doc(db, 'users', uid), { experience }, { merge: true });
  const outcome = await Promise.race([write.then(() => 'saved' as const), new Promise<'queued'>((resolve) => setTimeout(() => resolve('queued'), 8_000))]).catch((error: unknown) => {
    console.warn('Could not save the experience:', error instanceof Error ? `${error.name}: ${error.message}` : String(error));
    // Keep Firebase's error code so the screen can distinguish a rules rejection
    // from a network problem instead of showing the same generic message for both.
    throw error;
  });
  if (outcome === 'queued') write.catch((error: unknown) => console.warn('Could not save the experience:', error));
}
