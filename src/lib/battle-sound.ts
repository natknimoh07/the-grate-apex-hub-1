// The XP battle's music and sounds (owner, 2026-12-30). Our own score, written and recorded by
// scripts/battle-art/battle_music.py: three layers of one piece that always play together on the same
// clock, so the music grows with the battle without a jump. `pulse` is the strings (lobby and quiet
// moments), `drums` join when the race is live, `glory` (horns and violins) on a combo, near the end and in
// sudden death. Web only; it starts after a tap (browsers allow nothing else) and stops when the learner
// leaves the battle or the app. The music has its own switch (kept on the device); every sound follows
// Settings → Sounds and vibration.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from 'expo-router';
import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react';
import { Platform } from 'react-native';

import { BATTLE_LAYERS, BATTLE_LOOP, BATTLE_SOUNDS, BATTLE_SOUNDS_FILE } from '@/data/battle-sound-map';
import { type BattleMusic, comboPitch, LAYER_LEVELS } from '@/data/battle-mood';
import { soundOn, useFeedbackPrefs } from '@/lib/feedback';

type Layer = keyof typeof BATTLE_LAYERS;
export type BattleSound = keyof typeof BATTLE_SOUNDS;
const LAYERS = Object.keys(BATTLE_LAYERS) as Layer[];
const MUSIC_VOLUME = 0.34;
const SOUND_VOLUME = 0.6;

// ── The music switch ─────────────────────────────────────────────────────
const KEY = 'grateapex_battle_music';
let wanted = true;
const listeners = new Set<() => void>();
void AsyncStorage.getItem(KEY).then((saved) => { if (saved === 'off') { wanted = false; listeners.forEach((listener) => listener()); } }).catch(() => undefined);

export function useBattleMusicSwitch(): [on: boolean, available: boolean, toggle: () => void] {
  const { sound } = useFeedbackPrefs();
  const on = useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => wanted, () => true);
  return [on, Platform.OS === 'web' && sound, () => {
    wanted = !wanted;
    listeners.forEach((listener) => listener());
    void AsyncStorage.setItem(KEY, wanted ? 'on' : 'off').catch(() => undefined);
    context(); // the tap also lets the browser start sound
    settle();
  }];
}

// ── The player ───────────────────────────────────────────────────────────
let audio: AudioContext | null = null;
let master: GainNode | null = null;
let mood: BattleMusic = 'off';
let playing: { startedAt: number; gains: Partial<Record<Layer, GainNode>>; sources: AudioBufferSourceNode[] } | null = null;
const files = new Map<string, Promise<AudioBuffer | null>>();

function context(): AudioContext | null {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return null;
  try {
    if (!audio) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!Ctor) return null;
      audio = new Ctor();
      // Music and effects together never clip on a small speaker.
      const limiter = audio.createDynamicsCompressor();
      limiter.threshold.value = -8;
      limiter.ratio.value = 8;
      master = audio.createGain();
      master.connect(limiter).connect(audio.destination);
    }
    // iPhones can refuse to start sound: it is skipped, nothing else.
    if (audio.state === 'suspended' && !document.hidden) void audio.resume().then(settle).catch(() => undefined);
    return audio;
  } catch {
    return null;
  }
}

function fetchSound(path: string): Promise<AudioBuffer | null> {
  let file = files.get(path);
  if (!file) {
    file = fetch(path)
      .then((response) => (response.ok ? response.arrayBuffer() : null))
      .then((data) => (data && audio ? audio.decodeAudioData(data) : null))
      .catch(() => null)
      .then((buffer) => { if (!buffer) files.delete(path); return buffer; }); // tried again next time
    files.set(path, file);
  }
  return file;
}

/** Music is about 1 MB: not on data saver or a very slow connection (the sounds, 270 KB, still load). */
function thrifty() {
  const link = (navigator as unknown as { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  return Boolean(link?.saveData || /2g/.test(link?.effectiveType ?? ''));
}

function addLayer(name: Layer) {
  const ctx = audio;
  if (!ctx || !playing || playing.gains[name]) return;
  const gain = ctx.createGain();
  gain.gain.value = 0;
  gain.connect(master!);
  playing.gains[name] = gain;
  const run = playing;
  void fetchSound(BATTLE_LAYERS[name]).then((buffer) => {
    if (!buffer || run !== playing) return;
    const source = ctx.createBufferSource();
    source.buffer = buffer;
    source.loop = true;
    source.loopStart = BATTLE_LOOP.from;
    source.loopEnd = BATTLE_LOOP.to;
    source.connect(gain);
    // A layer that finished loading later joins at the bar the others are playing.
    if (!run.startedAt) run.startedAt = ctx.currentTime + 0.05;
    const at = Math.max(ctx.currentTime + 0.02, run.startedAt);
    source.start(at, BATTLE_LOOP.from + ((at - run.startedAt) % (BATTLE_LOOP.to - BATTLE_LOOP.from)));
    run.sources.push(source);
    level(name);
  });
}

function level(name: Layer) {
  const gain = playing?.gains[name];
  if (!gain || !audio) return;
  gain.gain.setTargetAtTime(LAYER_LEVELS[mood][name] * MUSIC_VOLUME, audio.currentTime, 0.35);
}

/** Makes what is playing match the mood, the switches and whether the app is in front. */
function settle() {
  if (!audio) return;
  const on = mood !== 'off' && wanted && soundOn() && !document.hidden && !thrifty();
  if (!on) {
    const old = playing;
    playing = null;
    if (!old) return;
    for (const gain of Object.values(old.gains)) gain.gain.setTargetAtTime(0, audio.currentTime, 0.3);
    setTimeout(() => old.sources.forEach((source) => { try { source.stop(); } catch { /* already stopped */ } }), 1_800);
    return;
  }
  if (audio.state !== 'running') return;
  playing ??= { startedAt: 0, gains: {}, sources: [] };
  LAYERS.forEach((name) => { addLayer(name); level(name); });
}

let holders = 0;
function onTap() {
  if (holders) { context(); settle(); }
}
function onShow() {
  if (holders) { if (!document.hidden) context(); settle(); }
}
if (Platform.OS === 'web' && typeof window !== 'undefined') {
  window.addEventListener('pointerdown', onTap, { capture: true, passive: true });
  window.addEventListener('keydown', onTap, { capture: true, passive: true });
  document.addEventListener('visibilitychange', onShow);
}

/** Plays the battle music at this mood while the page is on screen; leaving the page fades it out. */
export function useBattleMusic(next: BattleMusic) {
  const { sound } = useFeedbackPrefs();
  const here = useRef(false);
  const latest = useRef(next);
  useEffect(() => {
    latest.current = next;
    if (here.current) { mood = next; settle(); }
  }, [next, sound]);
  useFocusEffect(useCallback(() => {
    here.current = true;
    holders += 1;
    mood = latest.current;
    // The page before this one has usually been tapped: then the sound can start at once.
    if (Platform.OS === 'web' && (navigator as unknown as { userActivation?: { hasBeenActive: boolean } }).userActivation?.hasBeenActive && context()) {
      void fetchSound(BATTLE_SOUNDS_FILE);
      settle();
    }
    return () => {
      here.current = false;
      holders -= 1;
      if (!holders) { mood = 'off'; settle(); }
    };
  }, []));
}

/** One battle sound. `combo` lifts the right-answer sound a note for each right answer in a row. */
export function battleSound(name: BattleSound, { combo = 0, volume = 1 }: { combo?: number; volume?: number } = {}) {
  if (!soundOn()) return;
  const ctx = context();
  if (!ctx) return;
  void fetchSound(BATTLE_SOUNDS_FILE).then((buffer) => {
    if (!buffer || ctx.state !== 'running') return;
    const [at, length] = BATTLE_SOUNDS[name];
    const source = ctx.createBufferSource();
    const gain = ctx.createGain();
    const rate = name === 'right' ? comboPitch(combo) : 1;
    source.buffer = buffer;
    source.playbackRate.value = rate;
    gain.gain.value = SOUND_VOLUME * volume;
    source.connect(gain).connect(master!);
    source.start(0, at, length);
  });
}
