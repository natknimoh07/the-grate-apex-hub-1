// The anatomy reading pictures added 2026-12-22 (data/anatomy-openstax.ts, the hand-placed
// atlas plan in data/figures/gross-atlas-plan.ts): every placement names a real lesson and
// section, every OpenStax picture file exists, every picture has its own note (no shared note),
// and every atlas picture in the plan exists in the manifest.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';

const { ANATOMY_OPENSTAX } = await import('@/data/anatomy-openstax');
const { GROSS_ATLAS_PLAN } = await import('@/data/figures/gross-atlas-plan');
const { grossAtlasImages } = await import('@/data/figures/gross-atlas-manifest');
const { illustrationsFor } = await import('@/data/illustrations');
const { builtTopics } = await import('@/data/topics');

const lessons = new Map(builtTopics.flatMap(({ topic }) => topic.lessons.map((lesson) => [lesson.id, lesson])));

function checkSections(map, label) {
  for (const [lessonId, sections] of Object.entries(map)) {
    const lesson = lessons.get(lessonId);
    assert.ok(lesson, `${label}: unknown lesson ${lessonId}`);
    const titles = new Set(lesson.chunks.map((chunk) => chunk.title));
    for (const title of Object.keys(sections)) assert.ok(titles.has(title), `${label} ${lessonId}: no section "${title}"`);
  }
}

describe('anatomy reading pictures', () => {
  it('OpenStax additions point at real sections and files, with credit and their own note', () => {
    checkSections(ANATOMY_OPENSTAX, 'ANATOMY_OPENSTAX');
    const notes = new Set();
    for (const sections of Object.values(ANATOMY_OPENSTAX)) {
      for (const items of Object.values(sections)) {
        for (const item of items) {
          assert.ok(existsSync(new URL(`../public${item.src}`, import.meta.url)), `missing public${item.src}`);
          assert.match(item.credit, /OpenStax.*CC BY 4\.0/);
          assert.ok(item.caption.length > 20, `${item.src}: caption`);
          assert.ok(item.note && item.note.length > 80, `${item.src}: note too short`);
          assert.ok(!notes.has(item.note), `${item.src}: note repeated`);
          notes.add(item.note);
        }
      }
    }
  });

  it('the hand-placed atlas pictures exist, are on real sections and each has its own note', () => {
    checkSections(GROSS_ATLAS_PLAN, 'GROSS_ATLAS_PLAN');
    const byId = new Map(grossAtlasImages.map((image) => [image.id, image]));
    const notes = new Set();
    let placed = 0;
    for (const [lessonId, sections] of Object.entries(GROSS_ATLAS_PLAN)) {
      for (const items of Object.values(sections)) {
        for (const { id, note } of items) {
          placed++;
          const image = byId.get(id);
          assert.ok(image, `${lessonId}: unknown atlas picture ${id}`);
          assert.ok(lessonId.startsWith(image.topicId), `${id} belongs to ${image.topicId}, placed in ${lessonId}`);
          assert.ok(note.length > 100, `${id}: note too short`);
          assert.ok(!/Find each structure this section names/.test(note), `${id}: generic note`);
          assert.ok(!notes.has(note), `${id}: note repeated`);
          notes.add(note);
        }
      }
    }
    assert.ok(placed >= 30, `only ${placed} atlas pictures placed`);
  });

  it('no reading picture of the gross anatomy lessons carries the old shared atlas note', () => {
    for (const { topic } of builtTopics) {
      for (const lesson of topic.lessons) {
        lesson.chunks.forEach((chunk, index) => {
          for (const item of illustrationsFor(lesson.id, chunk.title, index + 1)) {
            assert.ok(item.note, `${lesson.id} §${index + 1}: ${item.src} has no note`);
            assert.ok(!/Find each structure this section names/.test(item.note), `${lesson.id} §${index + 1}: generic note`);
          }
        });
      }
    }
  });
});

describe('HB2 micrographs (data/hb2-micro-pictures.ts)', () => {
  it('sit on real sections, exist, are credited to a lecture and carry a note', async () => {
    const { HB2_MICRO_PICTURES } = await import('@/data/hb2-micro-pictures');
    checkSections(HB2_MICRO_PICTURES, 'HB2_MICRO_PICTURES');
    let count = 0;
    for (const sections of Object.values(HB2_MICRO_PICTURES)) {
      for (const items of Object.values(sections)) {
        for (const item of items) {
          count++;
          assert.ok(existsSync(new URL(`../public${item.src}`, import.meta.url)), `missing public${item.src}`);
          assert.ok(item.slide > 0, `${item.src}: slide`);
          assert.match(item.credit, /Lecture slide|Practical session/, `${item.src}: credit`);
          assert.ok(item.note.startsWith('Shows: ') && item.note.includes('Look for:'), `${item.src}: note`);
        }
      }
    }
    assert.ok(count >= 70, `only ${count} micrographs`);
  });
});

describe('embryology lecture pictures (data/embryology-pictures.ts)', () => {
  it('sit on real sections, exist and have their own note', async () => {
    const { EMBRYOLOGY_PICTURES } = await import('@/data/embryology-pictures');
    checkSections(EMBRYOLOGY_PICTURES, 'EMBRYOLOGY_PICTURES');
    const notes = new Set();
    for (const sections of Object.values(EMBRYOLOGY_PICTURES)) {
      for (const items of Object.values(sections)) {
        for (const item of items) {
          assert.ok(existsSync(new URL(`../public${item.src}`, import.meta.url)), `missing public${item.src}`);
          assert.ok(item.slide > 0 && /Lecture slide/.test(item.credit), `${item.src}: credit`);
          assert.ok(item.note.length > 120 && !notes.has(item.note), `${item.src}: note`);
          notes.add(item.note);
        }
      }
    }
  });
});

describe('lecture-deck pictures (data/hb2-deck-pictures.ts)', () => {
  it('sit on real sections, exist, name their slide and carry their own note', async () => {
    const { HB2_DECK_PICTURES } = await import('@/data/hb2-deck-pictures');
    checkSections(HB2_DECK_PICTURES, 'HB2_DECK_PICTURES');
    const notes = new Set();
    let count = 0;
    for (const sections of Object.values(HB2_DECK_PICTURES)) {
      for (const items of Object.values(sections)) {
        for (const item of items) {
          count++;
          assert.ok(existsSync(new URL(`../public${item.src}`, import.meta.url)), `missing public${item.src}`);
          assert.ok(item.slide > 0 && /^Lecture slide \d+, /.test(item.credit), `${item.src}: credit`);
          assert.ok(item.caption.length > 15, `${item.src}: caption`);
          assert.ok(item.note.length > 150 && item.note.includes('Look for:'), `${item.src}: note`);
          assert.ok(!notes.has(item.note), `${item.src}: note repeated`);
          notes.add(item.note);
        }
      }
    }
    assert.ok(count >= 150, `only ${count} deck pictures`);
  });

  it('reach the reader: the merged slide pictures keep the micrographs and the deck pictures of one section', async () => {
    const { SLIDE_PICTURES } = await import('@/data/slide-pictures');
    const resp = SLIDE_PICTURES['respiratory-system-micro-1']['Respiratory epithelium'];
    assert.ok(resp.some((p) => p.src.startsWith('/figures/hb1-micro/')), 'atlas micrographs kept');
    assert.ok(resp.some((p) => p.src.startsWith('/figures/respiratory-system-micro/')), 'deck pictures added');
  });

  it('every micro and embryology lesson now has pictures in most of its sections', async () => {
    const wanted = { 'cardiovascular-system-micro': 0.7, 'respiratory-system-micro': 0.7, embryology: 0.3 };
    for (const [topicId, share] of Object.entries(wanted)) {
      const { topic } = builtTopics.find((t) => t.topic.id === topicId);
      let withPicture = 0;
      let total = 0;
      for (const lesson of topic.lessons) {
        lesson.chunks.forEach((chunk, index) => {
          total++;
          if (illustrationsFor(lesson.id, chunk.title, index + 1).length) withPicture++;
        });
      }
      assert.ok(withPicture / total >= share, `${topicId}: ${withPicture}/${total} sections have a picture`);
    }
  });
});

describe('gross anatomy: every reading section has a picture', () => {
  it('own drawings exist and are credited', async () => {
    const { ANATOMY_OWN_DRAWINGS } = await import('@/data/anatomy-own-drawings');
    const { EMBRYOLOGY_OWN_DRAWINGS } = await import('@/data/embryology-own-drawings');
    const notes = new Set();
    for (const [label, map] of Object.entries({ ANATOMY_OWN_DRAWINGS, EMBRYOLOGY_OWN_DRAWINGS })) {
      checkSections(map, label);
      for (const sections of Object.values(map)) {
        for (const items of Object.values(sections)) {
          for (const item of items) {
            assert.ok(existsSync(new URL(`../public${item.src}`, import.meta.url)), `missing public${item.src}`);
            assert.match(item.credit, /GrAte Apex drawing/);
            assert.ok(item.note.length > 150 && item.note.includes('Look for:'), `${item.src}: note`);
            assert.ok(!notes.has(item.note), `${item.src}: note repeated`);
            notes.add(item.note);
          }
        }
      }
    }
  });

  it('upper limb, head and neck, neuroanatomy, general anatomy and embryology have a picture in every section', () => {
    const wanted = { 'general-anatomy': 1, 'upper-limb': 1, 'head-and-neck': 1, neuroanatomy: 1, embryology: 1 };
    for (const [topicId, share] of Object.entries(wanted)) {
      const { topic } = builtTopics.find((t) => t.topic.id === topicId);
      const missing = [];
      for (const lesson of topic.lessons) {
        lesson.chunks.forEach((chunk, index) => {
          if (!illustrationsFor(lesson.id, chunk.title, index + 1).length) missing.push(`${lesson.id} §${index + 1} ${chunk.title}`);
        });
      }
      assert.ok(missing.length === 0 || share < 1, `${topicId}: no picture in ${missing.join('; ')}`);
    }
  });
});

describe('pictures one page at a time', () => {
  it('gives every microanatomy, embryology and gross lesson picture its own page with a note', async () => {
    const { picturePagesFor } = await import('@/data/picture-pages');
    const { builtTopics } = await import('@/data/topics');
    const pages = {};
    for (const { topic } of builtTopics) {
      if (topic.subject !== 'anatomy') continue;
      for (const lesson of topic.lessons) {
        const list = picturePagesFor(lesson);
        for (const { item, section } of list) assert.ok(item.note && item.src, `${lesson.id} / ${section}: a page needs a picture and a note`);
        pages[topic.section] = (pages[topic.section] ?? 0) + list.length;
      }
    }
    for (const section of ['Gross Anatomy', 'Microanatomy', 'Embryology']) assert.ok(pages[section] > 20, `${section}: ${pages[section]} pages`);
    console.log(pages);
  });
});
