// Small picture numbers after words in a lesson ("lacunae²·¹": Figure 2.1 shows them), for the lessons in
// data/micro-figure-refs.ts. Added when a section is drawn (data/hb2-study.ts) as an empty tag,
// <fig d="2.1"></fig>, so the words themselves never change: search, Ask AI, flashcards, Listen and saved
// highlights see the same text as before. Pure, for tests (tests/figure-refs.test.mjs).
import { MICRO_FIGURE_REFS } from '@/data/micro-figure-refs';

/** A phrase still to be found in a section, and the picture that shows it. */
export type FigureRef = { phrase: string; number: string; found?: boolean };

/** "Figure 2.1" → "2.1". */
export const figureNumber = (label: string | undefined) => label?.replace(/^Figure /, '') ?? '';
const fileOf = (src: string) => src.replace(/^.*\//, '').replace(/\.\w+$/, '');

/** The phrases of a section's pictures, in picture order (none for lessons without small numbers). `easy`: as Easy reading words them. */
export function figureRefsFor(lessonId: string, pictures: readonly { src: string; label?: string }[], easy = false): FigureRef[] {
  const wording = (phrase: string) => phrase.split('|')[easy && phrase.includes('|') ? 1 : 0];
  const lesson = MICRO_FIGURE_REFS[lessonId];
  if (!lesson) return [];
  return pictures.flatMap((picture) => (picture.label ? (lesson[fileOf(picture.src)] ?? []).map(wording).filter(Boolean).map((phrase) => ({ phrase, number: figureNumber(picture.label) })) : []));
}

const safe = (text: string) => text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const ENTITY: Record<string, string> = { '&lt;': '<', '&gt;': '>', '&quot;': '"', '&amp;': '&' };

/** The letters of a tagged text, and where each one ends in it. */
function lettersOf(rich: string) {
  let text = '';
  const ends: number[] = [];
  for (const m of rich.matchAll(/<[^>]*>|&(?:lt|gt|quot|amp);|[^]/g)) {
    if (m[0].length > 1 && m[0][0] === '<') continue;
    text += ENTITY[m[0]] ?? m[0];
    ends.push(m.index + m[0].length);
  }
  return { text, ends };
}

/** Puts each phrase's number after its first mention in this tagged text; `refs` remembers which are done. */
export function addFigureRefs(rich: string, refs: readonly FigureRef[]): string {
  if (!refs.some((ref) => !ref.found)) return rich;
  const { text, ends } = lettersOf(rich);
  const marks = new Map<number, string[]>();
  for (const ref of refs) {
    if (ref.found) continue;
    const [words, after = ''] = ref.phrase.split('^');
    // (No look-behind: older iPhones cannot read one.)
    const match = new RegExp(`(?:^|[^\\w-])${safe(words)}(?:e?s)?(?!\\w)${after ? `(?=${after === '$' ? '$' : safe(after)})` : ''}`, 'i').exec(text);
    if (!match) continue;
    ref.found = true;
    let at = ends[match.index + match[0].length - 1];
    // Inside a key word: after the whole of it, so tapping the word still opens its meaning.
    const open = rich.lastIndexOf('<term', at);
    if (open >= 0 && !rich.slice(open, at).includes('</term>')) at = rich.indexOf('</term>', at);
    // After the bold, italics or highlight that end here, so the number has none of them.
    at += /^(?:<\/\w+>)*/.exec(rich.slice(at))![0].length;
    const here = marks.get(at) ?? [];
    if (!here.includes(ref.number)) marks.set(at, [...here, ref.number]);
  }
  let out = rich;
  for (const [at, numbers] of [...marks].sort((a, b) => b[0] - a[0])) {
    out = out.slice(0, at) + numbers.map((number) => `<fig d="${number}"></fig>`).join('') + out.slice(at);
  }
  return out;
}
