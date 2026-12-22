// Pin notes made from the lecture (scripts/figure-pin-notes.mjs → data/figures/pin-notes.ts).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { allFigures } = await import('@/data/figures');
const { PIN_NOTES } = await import('@/data/figures/pin-notes');
const { builtTopics } = await import('@/data/topics');
const { stripMarks } = await import('@/data/lesson-marks');

const norm = (s) => stripMarks(String(s)).toLowerCase().replace(/[“”"’']/g, '').replace(/\s*\([^)]*\)/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();

describe('pin notes from the lecture', () => {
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

  it('every note is a sentence of that topic\u2019s own lecture text', () => {
    const texts = new Map();
    for (const { topic } of builtTopics) {
      const parts = [];
      for (const l of topic.lessons) for (const c of l.chunks) {
        parts.push(...(c.paragraphs ?? []), ...(c.keyPoints ?? []));
        for (const t of c.terms ?? []) parts.push(t.term, t.meaning);
        for (const s of c.steps ?? []) parts.push(s.label, s.detail ?? '');
        for (const r of c.table?.rows ?? []) parts.push(...r);
      }
      texts.set(topic.id, norm(parts.join(' . ')));
    }
    for (const [key, note] of Object.entries(PIN_NOTES)) {
      const topic = key.split(':')[0];
      assert.ok(texts.get(topic).replace(/ /g, '').includes(norm(note).replace(/ /g, '')), `${key}: not in the lecture text`);
    }
  });
});
