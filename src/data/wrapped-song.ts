// The song behind Apex Wrapped (owner, 2026-12-12: "can we use an actual song with your
// track playing at the background"). Only music the app may use: a track whose licence
// allows it in an app (royalty-free, credited when the licence asks), never a commercial
// song. The file goes in public/audio/ and is played by lib/wrapped-sound.ts, with the
// app's own beat (made in the browser) quietly underneath, in time with the song.
//
// To use a track: put the file at public/audio/<name>.mp3 and fill in WRAPPED_SONG.
// `bpm` and `firstBeat` keep the beat in time with the song; `transpose` (semitones from
// A minor) lets the bass and chords join in too, otherwise only the drums play under it.

export type WrappedSong = {
  /** Served from public/: e.g. '/audio/wrapped-song.mp3'. */
  src: string;
  title: string;
  artist: string;
  /** The licence's name, e.g. 'CC BY 4.0'. */
  licence: string;
  /** Shown small on the first and last pages when the licence asks for credit. */
  credit: string | null;
  bpm: number;
  /** Seconds from the start of the file to the first downbeat. */
  firstBeat: number;
  /** Semitones from A minor to the song's key, when known: the bass and chords then play too. */
  transpose?: number | null;
};

/**
 * The owner's pick (2026-12-12): "Newer Wave" by Kevin MacLeod, CC BY 4.0, so the credit
 * must show. The file (public/audio/newer-wave.mp3) is the owner's copy, emailed in.
 */
export const NEWER_WAVE: Omit<WrappedSong, 'bpm' | 'firstBeat'> = {
  src: '/audio/newer-wave.mp3',
  title: 'Newer Wave',
  artist: 'Kevin MacLeod',
  licence: 'CC BY 4.0',
  credit: '"Newer Wave" by Kevin MacLeod (incompetech.com), licensed under CC BY 4.0 (creativecommons.org/licenses/by/4.0)',
};

/**
 * The song Wrapped plays (null: the beat alone). Measured from the file: 110 BPM (also its
 * tag), kick drum on a grid starting 0.036 s in. Its key is not known, so only the drums
 * of the beat play under it.
 */
export const WRAPPED_SONG: WrappedSong | null = { ...NEWER_WAVE, bpm: 110, firstBeat: 0.036, transpose: null };

/** The credit line to show, if the song needs one. */
export const songCredit = (song: WrappedSong | null) => (song?.credit ? song.credit : null);
