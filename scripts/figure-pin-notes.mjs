// One-line notes for the pins of lecture diagrams (owner, 2026-12-22: "finish 100%"; 1,844 of 2,047 pins had no note).
// Each note is a sentence of the lecture itself that names the part: the sentence is copied from the lesson's lecture
// paragraphs, key points, term lists, steps and tables (never from our teaching text or the textbooks), preferring the
// sections that show the diagram. Second pass (owner, 2026-12-23: "finish all these"): where the lecture has no such
// sentence, one from the lesson's own teaching paragraphs (data/teaching/, what the learner reads), and only then.
// A pin neither names keeps no note (nothing is invented).
// Run: node --import ./tests/register.mjs scripts/figure-pin-notes.mjs   → writes src/data/figures/pin-notes.ts
import { writeFileSync } from 'node:fs';

const { builtTopics } = await import('@/data/topics');
const { allFigures } = await import('@/data/figures');
const { chunkFigures } = await import('@/data/lesson-types');
const { stripMarks } = await import('@/data/lesson-marks');
const { PIN_NOTES: previous } = await import('@/data/figures/pin-notes');
const { WRITTEN_PIN_NOTES: written } = await import('@/data/figures/pin-notes-written');

const clean = (s) => stripMarks(String(s ?? '')).replace(/\s+/g, ' ').trim();
const norm = (s) => clean(s).toLowerCase().replace(/[“”"’']/g, '').replace(/\s*\([^)]*\)/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

/** Lecture sentences of a chunk (paragraphs, key points, terms, steps, table rows). */
function lectureTexts(chunk) {
  const out = [];
  for (const p of chunk.paragraphs ?? []) out.push(p);
  for (const p of chunk.keyPoints ?? []) out.push(p);
  for (const t of chunk.terms ?? []) out.push(Array.isArray(t) ? t.join('. ') : `${t.term ?? t.name ?? ''}. ${t.definition ?? t.meaning ?? ''}`);
  for (const s of chunk.steps ?? []) out.push(`${s.label}. ${s.detail ?? ''}`);
  for (const row of chunk.table?.rows ?? []) out.push(row.join('. '));
  return out;
}

function sentences(text) {
  const parts = [];
  for (const line of String(text).split(/\n+/)) {
    for (const piece of line.replace(/^\s*(?:[-•]|\d+\.)\s+/, '').split(/(?<=[.;!?])\s+(?=[A-Z0-9“"(])/)) {
      const s = clean(piece).replace(/\s*\((?:slides?|see slide)s? [0-9–\-, and]+\)/gi, '').replace(/\s+([.;,])/g, '$1');
      if (s) parts.push(s);
    }
  }
  return parts;
}

const topicOf = new Map(builtTopics.map((b) => [b.topic.id, b.topic]));
const notes = {};
let total = 0;
let made = 0;

for (const figure of allFigures) {
  const topicId = figure.id.split(':')[0];
  const topic = topicOf.get(topicId);
  if (!topic) continue;
  const near = [];
  const far = [];
  const nearTeach = [];
  const farTeach = [];
  for (const lesson of topic.lessons) {
    for (const chunk of lesson.chunks) {
      const shows = chunkFigures(chunk).includes(figure.id);
      (shows ? nearTeach : farTeach).push(...(chunk.teach ?? []));
      if (chunk.origin === 'textbook') continue;
      (shows ? near : far).push(...lectureTexts(chunk));
    }
  }
  for (const spot of figure.spots) {
    // a note this script wrote earlier is made again; a note written by hand stays
    // (a note from pin-notes-written.ts is only a fallback: a lecture or lesson sentence replaces it)
    const fallback = written[spot.label.toLowerCase().replace(/\s+/g, ' ').trim()];
    if (spot.note && spot.note !== previous[`${figure.id}#${spot.id}`] && spot.note !== fallback) continue;
    total++;
    const label = norm(spot.label);
    if (label.length < 4) continue;
    const re = new RegExp(`(^| )${label.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}( |$)`);
    let best = null;
    for (const [rank, pool] of [[0, near], [1, far], [2, nearTeach], [3, farTeach]]) {
      for (const text of pool) {
        for (const s of sentences(text)) {
          if (s.length < 30 || s.length > 240 || s.endsWith('?')) continue;
          const n = norm(s);
          if (!re.test(n)) continue;
          if (n === label || n.split(' ').length < 8 || s.includes('→') || (s.match(/,/g) ?? []).length / n.split(' ').length > 0.18) continue;
          // the part should be what the sentence is about: its name early in the sentence (always, outside the sections
          // that show the diagram); then the shorter sentence
          const pos = n.split(' ').findIndex((_, i, a) => re.test(a.slice(i).join(' ').padEnd(1) ) && a.slice(i, i + label.split(' ').length).join(' ') === label);
          if (rank % 2 === 1 && pos > 7) continue;
          const score = rank * 1000 + pos * 12 + s.length / 3;
          if (!best || score < best.score) best = { score, s };
        }
      }
      if (best) break;
    }
    if (best) {
      notes[`${figure.id}#${spot.id}`] = best.s.replace(/[;:]$/, '.').replace(/([^.!?])$/, '$1.');
      made++;
    }
  }
}

const body = Object.entries(notes)
  .map(([k, v]) => `  ${JSON.stringify(k)}: ${JSON.stringify(v)},`)
  .join('\n');
writeFileSync(
  new URL('../src/data/figures/pin-notes.ts', import.meta.url),
  `// GENERATED by scripts/figure-pin-notes.mjs — do not edit by hand.
// One-line notes for lecture-diagram pins that had none: a sentence of the lecture (else of the lesson) that names it
// (figure id # spot id → sentence). Applied by withPinNotes in data/figures/index.ts; a spot's own note wins.
export const PIN_NOTES: Record<string, string> = {
${body}
};
`,
);
console.log(`pins without a note: ${total}; notes written: ${made}`);
