// Pin notes made from the lecture (scripts/figure-pin-notes.mjs → data/figures/pin-notes.ts).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { allFigures } = await import('@/data/figures');
const { PIN_NOTES } = await import('@/data/figures/pin-notes');
const { builtTopics } = await import('@/data/topics');
const { stripMarks } = await import('@/data/lesson-marks');

const norm = (s) => stripMarks(String(s)).toLowerCase().replace(/[“”"’']/g, '').replace(/\s*\([^)]*\)/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
const stem = (word) => word.replace(/(?:ies|ied)$/, '').replace(/(?:ations?|ing|ions?|ed|es|ly|s|e)$/, '');

describe('pin notes from the lecture and the lesson', () => {
  it('belong to a real pin, name its part, and give most pins a note', () => {
    const spots = new Map();
    for (const f of allFigures) for (const s of f.spots) spots.set(`${f.id}#${s.id}`, { f, s });
    for (const [key, note] of Object.entries(PIN_NOTES)) {
      const hit = spots.get(key);
      assert.ok(hit, `${key}: no such pin`);
      assert.ok(` ${norm(note)} `.includes(` ${norm(hit.s.label)} `), `${key}: the note does not name the part "${hit.s.label}"`);
      assert.ok(note.length >= 30 && note.length <= 260, `${key}: note length`);
      assert.equal(hit.s.note, note, `${key}: the pin does not carry its note`);
    }
    const withNote = [...spots.values()].filter(({ s }) => s.note).length;
    assert.ok(withNote / spots.size >= 0.4, `only ${withNote} of ${spots.size} pins have a note`);
  });

  it('notes written from standard anatomy are a sensible length, used, and leave few pins bare', async () => {
    const { WRITTEN_PIN_NOTES } = await import('@/data/figures/pin-notes-written');
    const labels = new Set();
    const bare = [];
    for (const f of allFigures) for (const s of f.spots) {
      labels.add(s.label.toLowerCase().replace(/\s+/g, ' ').trim());
      if (!s.note) bare.push(`${f.id}#${s.id} ${s.label}`);
    }
    for (const [label, note] of Object.entries(WRITTEN_PIN_NOTES)) {
      assert.ok(labels.has(label), `"${label}" matches no pin`);
      assert.ok(note.length >= 30 && note.length <= 200 && /[.]$/.test(note), `${label}: note length or full stop`);
    }
    assert.equal(bare.length, 0, `pins without a note: ${bare.join('; ')}`);
  });

  // Owner, 2027-01: the teaching text is set out for easy reading (data/lesson-marks.ts), so a note taken from it may no longer
  // stand there word for word. Then nearly all its words must still be in the topic's text: nothing is invented.
  it('every note says what that topic\u2019s own lecture or lesson text says', () => {
    const texts = new Map();
    for (const { topic } of builtTopics) {
      const parts = [];
      for (const l of topic.lessons) for (const c of l.chunks) {
        parts.push(...(c.paragraphs ?? []), ...(c.keyPoints ?? []), ...(c.teach ?? []));
        for (const t of c.terms ?? []) parts.push(t.term, t.meaning);
        for (const s of c.steps ?? []) parts.push(s.label, s.detail ?? '');
        for (const r of c.table?.rows ?? []) parts.push(...r);
      }
      texts.set(topic.id, norm(parts.join(' . ')));
    }
    for (const [key, note] of Object.entries(PIN_NOTES)) {
      const topic = key.split(':')[0];
      const text = texts.get(topic);
      if (text.replace(/ /g, '').includes(norm(note).replace(/ /g, ''))) continue;
      const words = [...new Set(norm(note).split(' ').filter((word) => word.length > 4).map(stem))];
      const lost = words.filter((word) => !text.includes(word));
      assert.ok(lost.length <= words.length * 0.25, `${key}: not in the lecture or lesson text (${lost.join(', ')})`);
    }
  });
});
