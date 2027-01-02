// Reads selected words aloud (owner, 2027-01-02: "the ai pronounces the word or reads that sentence for
// you"), with the browser's own voices, like the voice tutor: free, and nothing is sent to our server.
import { useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { spokenText } from '@/data/spoken-text';
import { rankVoices, speechChunks } from '@/lib/voice-speech';

export const VOICE_KEY = 'grateapex_tutor_voice';

const synth = () => (Platform.OS === 'web' && typeof window !== 'undefined' ? window.speechSynthesis : undefined);
export const canReadAloud = () => Boolean(synth());

/** The learner's chosen voice, else the best sounding English one the browser has. */
export function pickVoice(): SpeechSynthesisVoice | null {
  const ranked = rankVoices(window.speechSynthesis.getVoices());
  let chosen = '';
  try { chosen = window.localStorage.getItem(VOICE_KEY) ?? ''; } catch { /* storage is off */ }
  return ranked.find((voice) => voice.name === chosen) ?? ranked[0] ?? null;
}

export type Pace = 'normal' | 'slow';
let speaking: Pace | null = null;
let turn = 0;
const listeners = new Set<() => void>();
const set = (next: Pace | null) => {
  if (speaking === next) return;
  speaking = next;
  listeners.forEach((listener) => listener());
};

export function stopReading() {
  turn += 1;
  if (speaking) synth()?.cancel();
  set(null);
}

/** Starts reading, in place of whatever was being read. */
export function readAloud(text: string, pace: Pace = 'normal') {
  const voices = synth();
  const chunks = speechChunks(spokenText(text));
  if (!voices || !chunks.length) return;
  voices.cancel();
  turn += 1;
  const mine = turn;
  const voice = pickVoice();
  set(pace);
  const over = () => { if (mine === turn) set(null); };
  chunks.forEach((chunk, i) => {
    const words = new SpeechSynthesisUtterance(chunk);
    if (voice) { words.voice = voice; words.lang = voice.lang; } else words.lang = 'en-GB';
    words.rate = pace === 'slow' ? 0.55 : 0.95;
    if (i === chunks.length - 1) words.onend = over;
    words.onerror = over;
    voices.speak(words);
  });
}

/** What is being read now, for a button that says Stop. */
export const useReading = (): Pace | null =>
  useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => speaking, () => null);

// A few browsers fill their list of voices only after it is first asked for.
synth()?.getVoices();
