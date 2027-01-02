// The pictures drawn for the HB1 lessons (scripts/hb1-figures/) and "Name the arthropod".
import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { DRAWN_PICTURES } = await import('@/data/hb1-lessons/drawn-pictures');
const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');
const { SPECIMENS, specimen, station } = await import('@/data/arthropod-id');

const dir = new URL('../public/images/hb1/', import.meta.url);
const drawn = Object.values(DRAWN_PICTURES).flat();

function wellFormed(id, svg) {
  assert.doesNotMatch(svg, /="[^"]*(NaN|undefined|Infinity)/, `${id}: a bad number in the drawing`);
  for (const tag of svg.match(/<[a-z][^>]*>/g)) {
    const names = [...tag.matchAll(/\s([a-z-]+)=/g)].map((m) => m[1]);
    assert.equal(new Set(names).size, names.length, `${id}: repeated attribute in ${tag.slice(0, 60)}`);
  }
}

describe('drawn HB1 pictures', () => {
  it('stand after a real block and show in the lesson, numbered', () => {
    for (const [lessonId, places] of Object.entries(DRAWN_PICTURES)) {
      const lesson = HB1_LOCAL_LESSONS.find((item) => item.id === lessonId);
      assert.ok(lesson, `no lesson ${lessonId}`);
      for (const place of places) {
        const index = lesson.sections.findIndex((item) => item.id === place.section);
        assert.ok(index >= 0, `${lessonId}: no section ${place.section}`);
        const { blocks } = lesson.sections[index];
        assert.ok(place.after >= 0 && place.after < blocks.filter((block) => block.k !== 'illus').length, `${place.id}: no block ${place.after} in ${place.section}`);
        const pictures = blocks.filter((block) => block.k === 'illus');
        const n = pictures.findIndex((block) => block.src === `/images/hb1/${place.id}.svg`);
        assert.ok(n >= 0, `${place.id} is not in its lesson`);
        assert.equal(pictures[n].num, `Figure ${index + 1}.${n + 1}`);
        assert.ok(place.cap.length > 20 && place.note.length > 60, `${place.id}: caption or note too short`);
        assert.doesNotMatch(place.cap + place.note, /<|_\{|\^/, `${place.id}: markup in the caption or note`);
      }
    }
  });

  it('are all on disk, with the listed size, and nothing else is', () => {
    assert.deepEqual(readdirSync(dir).sort(), drawn.map((place) => `${place.id}.svg`).sort(), 'run node scripts/hb1-figures/build.mjs');
    for (const { id, w, h } of drawn) {
      const svg = readFileSync(new URL(`${id}.svg`, dir), 'utf8');
      assert.match(svg, new RegExp(`^<svg [^>]*width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"`), `${id}: size`);
      wellFormed(id, svg);
    }
  });

  // HB3 lessons (ids starting with "hb3") have no pictures yet (2026-12-28).
  it('leave no HB1 lesson without a picture', () => {
    const none = HB1_LOCAL_LESSONS.filter((lesson) => !lesson.id.startsWith('hb3')).filter((lesson) => !lesson.sections.some((section) => section.blocks.some((block) => block.k === 'illus' || block.k === 'fig'))).map((lesson) => lesson.id);
    assert.deepEqual(none, []);
  });
});

describe('Name the arthropod', () => {
  it('has a drawing, a lesson and look-alikes for every specimen', () => {
    const files = readdirSync(new URL('../public/images/arthropods/', import.meta.url)).map((name) => name.slice(0, -4));
    assert.deepEqual(SPECIMENS.map((item) => item.id).sort(), files.sort());
    for (const item of SPECIMENS) {
      assert.ok(HB1_LOCAL_LESSONS.some((lesson) => lesson.id === item.lesson), `${item.id}: no lesson ${item.lesson}`);
      assert.ok(item.like.length >= 3 && !item.like.includes(item.id), item.id);
      for (const other of [...item.like, ...(item.sameHarm ?? [])]) assert.ok(specimen(other), `${item.id}: no ${other}`);
      wellFormed(item.id, readFileSync(new URL(`../public/images/arthropods/${item.id}.svg`, import.meta.url), 'utf8'));
    }
  });

  it('asks three questions with four different options and one right answer', () => {
    for (const item of SPECIMENS)
      for (let seed = 1; seed <= 20; seed += 1) {
        const { steps } = station(item.id, seed);
        assert.deepEqual(steps.map((step) => step.options[step.answer]), [item.name, item.decides, item.harm]);
        for (const step of steps) assert.equal(new Set(step.options).size, step.options.length === 4 ? 4 : 0, `${item.id}: ${step.question}`);
      }
  });
});
