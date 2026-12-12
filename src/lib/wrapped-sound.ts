import { Platform } from 'react-native';
import { useSyncExternalStore } from 'react';

import { WRAPPED_SONG, type WrappedSong } from '@/data/wrapped-song';

// Apex Wrapped's music and sound effects (owner, 2026-12-12: "could you add music").
// Made in the browser with the Web Audio API, so there is no audio file to download
// or license: an original synthwave loop (A minor, F, C, G) with bass, drums and an
// arpeggio, plus short effects for a guess, the glass breaking and a page turning.
// Browsers only allow sound after a tap, so it starts from the learner's first tap.
// The phone app stays silent (no audio library there). The choice to keep sound on
// or off is remembered on the device.
//
// With a song chosen (data/wrapped-song.ts; owner, 2026-12-12: "an actual song with your
// track playing at the background"), the song plays and this beat runs quietly under it
// on the same clock, at the song's tempo and from its first beat, so the two stay in
// time. Until the song has loaded (or if it cannot), the beat plays on its own.

const PREF_KEY = 'grateapex_wrapped_sound';
const BPM = 112;
const LOOKAHEAD = 0.12;
/** How loud the beat is on its own, and under a song. */
const BEAT_ALONE = 0.7;
const BEAT_UNDER_SONG = 0.22;
const SONG_GAIN = 0.85;

// A minor, F, C, G: one bar each, as MIDI notes.
const CHORDS = [
  [57, 60, 64, 69],
  [53, 57, 60, 65],
  [48, 52, 55, 60],
  [55, 59, 62, 67],
];
const BASS = [45, 41, 36, 43];
// The arpeggio's order through each chord over 16 steps.
const ARP = [0, 1, 2, 3, 2, 1, 2, 3, 0, 2, 1, 3, 2, 3, 1, 2];

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12);

type Ctx = AudioContext;
let ctx: Ctx | null = null;
let master: GainNode | null = null;
let musicBus: GainNode | null = null;
let noise: AudioBuffer | null = null;
let timer: ReturnType<typeof setInterval> | null = null;
let nextTime = 0;
let step = 0;
let playing = false;
// One 16th note, in seconds (the song's tempo once it plays), and the semitones to move
// the bass and chords by (null: drums only, as the song's key is not known).
let stepLength = 60 / BPM / 4;
let transpose: number | null = 0;

const song: WrappedSong | null = WRAPPED_SONG;
let songBus: GainNode | null = null;
let songBuffer: AudioBuffer | null = null;
let songLoad: Promise<AudioBuffer | null> | null = null;
let songSource: AudioBufferSourceNode | null = null;

let enabled = readPref();
const listeners = new Set<() => void>();

function readPref(): boolean {
  if (Platform.OS !== 'web' || typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(PREF_KEY) !== 'off';
  } catch {
    return true;
  }
}

export const soundAvailable = () =>
  Platform.OS === 'web' && typeof window !== 'undefined' && Boolean((window as unknown as { AudioContext?: unknown }).AudioContext ?? (window as unknown as { webkitAudioContext?: unknown }).webkitAudioContext);

function ensureContext(): Ctx | null {
  if (!soundAvailable()) return null;
  if (!ctx) {
    const Ctor = ((window as unknown as { AudioContext?: typeof AudioContext }).AudioContext
      ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext)!;
    ctx = new Ctor();
    master = ctx.createGain();
    master.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    master.connect(comp).connect(ctx.destination);
    musicBus = ctx.createGain();
    musicBus.gain.value = 0;
    musicBus.connect(master);
    songBus = ctx.createGain();
    songBus.gain.value = 0;
    songBus.connect(master);
    noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noise.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  if (ctx.state === 'suspended') void ctx.resume().catch(() => undefined);
  return ctx;
}

function tone(at: number, freq: number, length: number, opts: { type?: OscillatorType; gain?: number; cutoff?: number; bus?: AudioNode; detune?: number; slideTo?: number }) {
  if (!ctx || !master) return;
  const osc = ctx.createOscillator();
  osc.type = opts.type ?? 'sine';
  osc.frequency.setValueAtTime(freq, at);
  if (opts.slideTo) osc.frequency.exponentialRampToValueAtTime(opts.slideTo, at + length);
  if (opts.detune) osc.detune.value = opts.detune;
  const amp = ctx.createGain();
  const peak = opts.gain ?? 0.2;
  amp.gain.setValueAtTime(0.0001, at);
  amp.gain.exponentialRampToValueAtTime(peak, at + 0.008);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + length);
  let node: AudioNode = osc;
  if (opts.cutoff) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = opts.cutoff;
    node = node.connect(filter);
  }
  node.connect(amp).connect(opts.bus ?? master);
  osc.start(at);
  osc.stop(at + length + 0.05);
}

function hiss(at: number, length: number, opts: { gain?: number; type?: BiquadFilterType; freq?: number; sweepTo?: number; bus?: AudioNode }) {
  if (!ctx || !master || !noise) return;
  const src = ctx.createBufferSource();
  src.buffer = noise;
  const filter = ctx.createBiquadFilter();
  filter.type = opts.type ?? 'highpass';
  filter.frequency.setValueAtTime(opts.freq ?? 6000, at);
  if (opts.sweepTo) filter.frequency.exponentialRampToValueAtTime(opts.sweepTo, at + length);
  const amp = ctx.createGain();
  amp.gain.setValueAtTime(opts.gain ?? 0.1, at);
  amp.gain.exponentialRampToValueAtTime(0.0001, at + length);
  src.connect(filter).connect(amp).connect(opts.bus ?? master);
  src.start(at, Math.random() * 0.5);
  src.stop(at + length + 0.05);
}

function scheduleStep(at: number, n: number) {
  const bar = Math.floor(n / 16) % CHORDS.length;
  const s = n % 16;
  const bus = musicBus!;
  const STEP = stepLength;
  // Drums: kick on the beat, snare-ish noise on 2 and 4, hats on the off-beats.
  if (s % 4 === 0) tone(at, 140, 0.32, { gain: 0.55, slideTo: 42, bus });
  if (s === 4 || s === 12) hiss(at, 0.18, { gain: 0.16, type: 'bandpass', freq: 1800, bus });
  if (s % 2 === 1) hiss(at, 0.05, { gain: 0.05, freq: 8000, bus });
  // Under a song in an unknown key, only the drums play (notes could clash with it).
  const shift = transpose;
  if (shift === null) return;
  const chord = CHORDS[bar].map((note) => note + shift);
  const bass = BASS[bar] + shift;
  // Bass on every 8th, an octave jump on the off-beat.
  if (s % 2 === 0) tone(at, hz(bass + (s % 4 === 2 ? 12 : 0)), STEP * 1.8, { type: 'sawtooth', gain: 0.13, cutoff: 520, bus });
  // The arpeggio, an octave up, a little brighter on the last bar.
  tone(at, hz(chord[ARP[s]] + 12), STEP * 0.9, { type: 'square', gain: 0.045, cutoff: bar === 3 ? 3200 : 2200, bus });
  // A soft pad at the start of each bar.
  if (s === 0) {
    for (const note of chord.slice(0, 3)) {
      tone(at, hz(note), STEP * 15, { type: 'sawtooth', gain: 0.025, cutoff: 1200, bus, detune: 7 });
      tone(at, hz(note), STEP * 15, { type: 'sawtooth', gain: 0.025, cutoff: 1200, bus, detune: -7 });
    }
  }
}

function tick() {
  if (!ctx) return;
  while (nextTime < ctx.currentTime + LOOKAHEAD) {
    scheduleStep(nextTime, step);
    nextTime += stepLength;
    step += 1;
  }
}

function fadeTo(bus: GainNode | null, value: number, seconds: number) {
  if (!ctx || !bus) return;
  bus.gain.cancelScheduledValues(ctx.currentTime);
  bus.gain.setValueAtTime(Math.max(0.0001, bus.gain.value), ctx.currentTime);
  if (value <= 0) bus.gain.linearRampToValueAtTime(0, ctx.currentTime + seconds);
  else bus.gain.exponentialRampToValueAtTime(value, ctx.currentTime + seconds);
}

/** The beat from `at`: step 0 is a downbeat. */
function beatFrom(at: number, bpm: number, shift: number | null) {
  stepLength = 60 / bpm / 4;
  transpose = shift;
  step = 0;
  nextTime = at;
  if (timer) clearInterval(timer);
  timer = setInterval(tick, 25);
  tick();
}

function loadSong(): Promise<AudioBuffer | null> {
  if (!song || !ctx) return Promise.resolve(null);
  if (!songLoad) {
    const c = ctx;
    songLoad = fetch(song.src)
      .then((response) => (response.ok ? response.arrayBuffer() : Promise.reject(new Error(String(response.status)))))
      .then((data) => c.decodeAudioData(data))
      .then((buffer) => { songBuffer = buffer; return buffer; })
      .catch(() => null); // No song: the beat plays on its own.
  }
  return songLoad;
}

/** The song from the start, looping on whole bars, with the beat under it in time. */
function playSong(buffer: AudioBuffer) {
  if (!ctx || !songBus || !song || !playing) return;
  const at = ctx.currentTime + 0.08;
  const source = ctx.createBufferSource();
  source.buffer = buffer;
  const bar = (60 / song.bpm) * 4;
  const first = Math.max(0, Math.min(song.firstBeat, buffer.duration));
  const bars = Math.floor((buffer.duration - first) / bar);
  if (bars >= 1) {
    source.loop = true;
    source.loopStart = first;
    source.loopEnd = first + bars * bar;
  }
  source.connect(songBus);
  source.start(at);
  songSource = source;
  fadeTo(songBus, SONG_GAIN, 0.6);
  fadeTo(musicBus, BEAT_UNDER_SONG, 0.6);
  // A loop that repeats from the first beat keeps the beat's bars lined up with it.
  beatFrom(at + first, song.bpm, song.transpose ?? null);
}

function startLoop() {
  const c = ensureContext();
  if (!c || !musicBus || playing) return;
  playing = true;
  if (song && songBuffer) {
    playSong(songBuffer);
    return;
  }
  beatFrom(c.currentTime + 0.05, BPM, 0);
  fadeTo(musicBus, BEAT_ALONE, 1.5);
  if (song) void loadSong().then((buffer) => { if (buffer && playing && !songSource) playSong(buffer); });
}

function stopLoop() {
  if (!playing) return;
  playing = false;
  if (timer) clearInterval(timer);
  timer = null;
  fadeTo(musicBus, 0, 0.4);
  fadeTo(songBus, 0, 0.4);
  if (songSource && ctx) {
    const source = songSource;
    songSource = null;
    try { source.stop(ctx.currentTime + 0.45); } catch { /* already stopped */ }
  }
}

/** Starts the music if sound is on. Call from a tap (browsers need one). */
export function startWrappedMusic() {
  if (enabled) startLoop();
}

/** Stops the music (leaving Wrapped, or the tab hidden). */
export function stopWrappedMusic() {
  stopLoop();
}

export function setWrappedSound(on: boolean) {
  enabled = on;
  try {
    window.localStorage.setItem(PREF_KEY, on ? 'on' : 'off');
  } catch {
    // Private mode: the choice lasts until the page closes.
  }
  if (on) startLoop();
  else stopLoop();
  listeners.forEach((listener) => listener());
}

export function useWrappedSoundOn(): boolean {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => enabled,
    () => false,
  );
}

export type WrappedEffect = 'turn' | 'pick' | 'shatter' | 'right' | 'wrong' | 'zap';

/** A short sound effect, when sound is on. */
export function playWrappedEffect(effect: WrappedEffect) {
  if (!enabled) return;
  const c = ensureContext();
  if (!c) return;
  const at = c.currentTime + 0.01;
  switch (effect) {
    case 'turn':
      hiss(at, 0.35, { gain: 0.12, type: 'bandpass', freq: 400, sweepTo: 5000 });
      break;
    case 'pick':
      tone(at, 880, 0.08, { type: 'triangle', gain: 0.18 });
      break;
    case 'shatter':
      // The crack, then glass bits ringing as they fall.
      hiss(at, 0.5, { gain: 0.5, freq: 2500 });
      hiss(at, 0.12, { gain: 0.4, type: 'bandpass', freq: 900 });
      for (let i = 0; i < 9; i++) {
        tone(at + 0.03 + Math.random() * 0.45, 2600 + Math.random() * 3800, 0.18 + Math.random() * 0.2, { type: 'sine', gain: 0.05 + Math.random() * 0.05 });
      }
      break;
    case 'right':
      [72, 76, 79, 84].forEach((note, i) => tone(at + 0.12 + i * 0.07, hz(note), 0.3, { type: 'triangle', gain: 0.16 }));
      break;
    case 'wrong':
      [64, 60].forEach((note, i) => tone(at + 0.12 + i * 0.12, hz(note), 0.28, { type: 'triangle', gain: 0.14 }));
      break;
    case 'zap':
      tone(at, 1400, 0.25, { type: 'sawtooth', gain: 0.06, cutoff: 4000, slideTo: 90 });
      hiss(at, 0.2, { gain: 0.08, freq: 5000 });
      break;
  }
}
