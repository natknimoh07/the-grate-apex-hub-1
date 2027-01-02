// Sounds and vibration when the learner taps and answers (owner's request,
// 2026-10-19: tapping felt "a little too boring").
//
// - tap: a tiny buzz on phones for every button and card (no sound: clicking on
//   every tap was too much, owner 2026-10-19),
// - correct / wrong: a short, quiet chime or a low soft note when an answer is
//   checked (QuestionCard) — the only sounds, where they mean something.
//
// Sounds are made by the browser (Web Audio), so there are no files to load, except the
// notification chime, a small recording (apexChime below).
// Vibration uses the phone's motor where the browser allows it (Android; Apple
// does not let websites vibrate) and React Native's Vibration in the apps.
// Both can be switched off in Settings → Sounds and vibration, on each device.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { Platform, Vibration } from 'react-native';

type Prefs = { sound: boolean; vibration: boolean };
const KEY = 'grateapex_feedback';
let prefs: Prefs = { sound: true, vibration: true };
const listeners = new Set<() => void>();

void AsyncStorage.getItem(KEY)
  .then((saved) => {
    if (!saved) return;
    const parsed = JSON.parse(saved) as Partial<Prefs>;
    prefs = { sound: parsed.sound !== false, vibration: parsed.vibration !== false };
    listeners.forEach((listener) => listener());
  })
  .catch(() => {});

export function useFeedbackPrefs(): Prefs {
  return useSyncExternalStore(
    (listener) => {
      listeners.add(listener);
      return () => listeners.delete(listener);
    },
    () => prefs,
    () => prefs
  );
}

/** Are sound effects on? (For sounds made elsewhere: lib/battle-sound.ts.) */
export const soundOn = () => prefs.sound;

export function setFeedbackPref(name: keyof Prefs, on: boolean) {
  prefs = { ...prefs, [name]: on };
  listeners.forEach((listener) => listener());
  void AsyncStorage.setItem(KEY, JSON.stringify(prefs)).catch(() => {});
  // A sample of what was just switched on.
  if (on && name === 'sound') correctFeedback();
  if (on && name === 'vibration') vibrate([20]);
}

// ── Sound (web) ──────────────────────────────────────────────────────────
type Tone = { from: number; to?: number; at: number; length: number; volume: number; wave: OscillatorType };

let audio: AudioContext | null = null;
function context(): AudioContext | null {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  try {
    audio ??= new Ctor();
    // iPhones can refuse to start sound ("InvalidStateError: Failed to start the audio
    // device", crash report 2026-11-12): the sound is skipped, nothing else.
    if (audio.state === 'suspended') void audio.resume().catch(() => undefined);
    return audio;
  } catch {
    return null;
  }
}

function play(tones: readonly Tone[], always = false) {
  if (!prefs.sound && !always) return;
  const ctx = context();
  if (!ctx) return;
  const now = ctx.currentTime;
  for (const tone of tones) {
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    const start = now + tone.at;
    osc.type = tone.wave;
    osc.frequency.setValueAtTime(tone.from, start);
    if (tone.to) osc.frequency.exponentialRampToValueAtTime(tone.to, start + tone.length);
    // A quick rise and a soft fade, so nothing clicks harshly.
    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(tone.volume, start + 0.006);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + tone.length);
    osc.connect(gain).connect(ctx.destination);
    osc.start(start);
    osc.stop(start + tone.length + 0.02);
  }
}

// ── Vibration ────────────────────────────────────────────────────────────
function vibrate(pattern: number[]) {
  if (!prefs.vibration) return;
  try {
    if (Platform.OS === 'web') {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') navigator.vibrate(pattern);
    } else {
      Vibration.vibrate(pattern.length === 1 ? pattern[0] : [0, ...pattern]);
    }
  } catch {
    // vibration is optional
  }
}

// ── The three feedbacks ──────────────────────────────────────────────────
let lastTap = 0;

/** A tiny buzz for a tap, on phones (at most one every 40 ms). Taps make no sound. */
export function tapFeedback() {
  const now = Date.now();
  if (now - lastTap < 40) return;
  lastTap = now;
  vibrate([8]);
}

/** Only the buzz of a right or wrong answer, where the page plays its own sound (XP battles). */
export const answerBuzz = (right: boolean) => vibrate(right ? [15] : [20, 40, 20]);

/** A right answer: two bright rising notes. */
export function correctFeedback() {
  play([
    { from: 784, at: 0, length: 0.08, volume: 0.035, wave: 'sine' },
    { from: 1175, at: 0.07, length: 0.12, volume: 0.035, wave: 'sine' },
  ]);
  vibrate([15]);
}

/** A milestone in a run of right answers: the phone beats twice, like a heart (no extra sound). */
export function heartbeatFeedback() {
  vibrate([25, 90, 45]);
}

/** A wrong answer: a low, soft "bonk" (gentle, not a buzzer). */
export function wrongFeedback() {
  play([{ from: 260, to: 190, at: 0, length: 0.14, volume: 0.04, wave: 'sine' }]);
  vibrate([20, 40, 20]);
}

// ── The notification chime ───────────────────────────────────────────────
// The opening notes of the GrAte Apex song, on its own marimba and bell (owner, 2026-12-29).
const CHIME_FILE = '/audio/apex-chime-v1.mp3';
const CHIME_VOLUME = 0.45;
let chimeFile: Promise<ArrayBuffer | null> | null = null;
let chimeSound: AudioBuffer | null = null;

/** Fetches the chime (16 KB) once, so the first alert already has it. Never throws. */
export function loadChime(): Promise<ArrayBuffer | null> {
  if (Platform.OS !== 'web' || typeof fetch !== 'function') return Promise.resolve(null);
  chimeFile ??= fetch(CHIME_FILE)
    .then((response) => (response.ok ? response.arrayBuffer() : null))
    .catch(() => null)
    .then((file) => {
      if (!file) chimeFile = null; // offline or failed: tried again at the next alert
      return file;
    });
  return chimeFile;
}

function playChimeSound(ctx: AudioContext, sound: AudioBuffer) {
  const source = ctx.createBufferSource();
  const gain = ctx.createGain();
  source.buffer = sound;
  gain.gain.value = CHIME_VOLUME;
  source.connect(gain).connect(ctx.destination);
  source.start();
}

/** Plays the recording; false when it can't be (no file yet, or a browser that can't read it). */
async function playChime(): Promise<boolean> {
  const ctx = context();
  if (!ctx) return true; // no sound at all on this device: the beeps can't play either
  try {
    if (!chimeSound) {
      const file = await loadChime();
      if (!file) return false;
      chimeSound = await ctx.decodeAudioData(file.slice(0)); // a copy: decoding empties what it is given
    }
    playChimeSound(ctx, chimeSound);
    return true;
  } catch {
    return false;
  }
}

/**
 * GrAte Apex's own notification sound (owner, 2026-12-22; from the GrAte Apex song since 2026-12-29).
 * The three beeps it had before are kept for when the recording can't be played. Played when a new alert arrives while the app is open (the sound of
 * an alert that arrives with the app closed belongs to the phone: a web app cannot choose it, so those
 * carry GrAte Apex's vibration pattern instead, APEX_VIBRATION in public/sw.js).
 */
export function apexChime() {
  if (prefs.sound) {
    void playChime().then((played) => {
      if (played) return;
      play([
        { from: 659, at: 0, length: 0.1, volume: 0.05, wave: 'sine' },
        { from: 880, at: 0.1, length: 0.1, volume: 0.05, wave: 'sine' },
        { from: 1319, at: 0.2, length: 0.3, volume: 0.06, wave: 'triangle' },
      ]);
    });
  }
  vibrate([60, 40, 60, 40, 160]);
}

/**
 * Gets the sound ready while the learner is tapping (browsers only allow sound
 * that a tap started), so the focus timer's alarm can ring later, even in a
 * background tab.
 */
export function primeAlarm() {
  context();
}

/** The focus timer's alarm: three rounds of three clear beeps and a long buzz. It rings even when answer sounds are off. */
export function alarmFeedback() {
  const tones: Tone[] = [];
  for (let round = 0; round < 3; round++) {
    for (let beep = 0; beep < 3; beep++) {
      tones.push({ from: 988, at: round * 1.1 + beep * 0.2, length: 0.13, volume: 0.2, wave: 'triangle' });
    }
  }
  play(tones, true);
  try {
    if (Platform.OS === 'web') {
      if (typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function') navigator.vibrate([400, 200, 400, 200, 400]);
    } else {
      Vibration.vibrate([0, 400, 200, 400, 200, 400]);
    }
  } catch {
    // vibration is optional
  }
}
