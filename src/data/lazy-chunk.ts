// A reading section whose text is finished only when it is first read.
//
// Several topics polish their lessons when they are built (data/lesson-polish.ts: bold key words,
// one highlight, short forms spelled out). Doing that for every section of every topic made the app
// do ~0.4 s of text work (about 1.5 s on a phone) before the first screen, although a learner opens
// only a few sections in a visit. Here the work moves to the first time a section's text is read:
// the section has the same fields and the same values, only the text fields are worked out on demand
// (once, then kept). Anything that reads or spreads a section sees exactly what it saw before.
import type { LessonChunk } from '@/data/lesson-types';

/** The fields a polish or spell-out step can change. Every other field is copied as it is. */
const TEXT_FIELDS = ['teach', 'paragraphs', 'steps', 'table', 'terms', 'keyPoints', 'notes'] as const;

/** How each lazy section is finished, so the same section can be made again with other text. */
const makers = new WeakMap<LessonChunk, { from: LessonChunk; transform: (chunk: LessonChunk) => LessonChunk }>();

/** The section with some of its text replaced (data/easy-reading/), polished in the same way. */
export function rechunk(chunk: LessonChunk, change: Partial<LessonChunk>): LessonChunk {
  const maker = makers.get(chunk);
  return maker ? maker.transform({ ...maker.from, ...change }) : { ...chunk, ...change };
}

export function lazyChunk(chunk: LessonChunk, transform: (chunk: LessonChunk) => LessonChunk): LessonChunk {
  let done: LessonChunk | null = null;
  const finished = () => (done ??= transform(chunk));
  const lazy = new Set<string>(TEXT_FIELDS.filter((key) => chunk[key] !== undefined));
  // Same keys, in the same order, as the section the eager step would have produced.
  const out = {} as LessonChunk;
  for (const key of Object.keys(chunk) as (keyof LessonChunk)[]) {
    if (!lazy.has(key)) {
      (out as Record<string, unknown>)[key] = chunk[key];
      continue;
    }
    Object.defineProperty(out, key, {
      enumerable: true,
      configurable: true,
      get: () => finished()[key],
      // A section is never edited after it is built; if something does, the new value simply wins.
      set(value: unknown) {
        Object.defineProperty(out, key, { value, enumerable: true, configurable: true, writable: true });
      },
    });
  }
  makers.set(out, { from: chunk, transform });
  return out;
}
