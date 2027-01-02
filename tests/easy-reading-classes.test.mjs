// Easy reading for the HB1 and HB3 lessons (owner, 2027-01-02: "start HB1 and HB3"). Same rules as HB2: on unless turned off,
// nothing left out, no semicolons, every picture kept. Only paragraphs are set out again (data/easy-reading/class-lessons.ts).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { HB1_LOCAL_LESSONS, hb1EasyBody, hb1LessonBody } = await import('@/data/hb1-lessons');
const { EASY_COURSES, loadEasyParagraphs } = await import('@/data/easy-reading');
const { easyBlocks, paragraphKey, plainMarkup, sentencesOf } = await import('@/data/easy-reading/class-lessons');
const { markSegments, marksProblems } = await import('@/data/lesson-marks');

const bare = (text) => text.replace(/<[^>]+>/g, '');
const courseOf = (lesson) => lesson.id.split('-')[0];

/** Every block of a page, those inside boxes and cards included, in order. */
const all = (blocks) => blocks.flatMap((block) => [block, ...all(block.blocks ?? []), ...(block.k === 'cards' ? block.items.flatMap((item) => all(item.blocks)) : [])]);
const lessonBlocks = (lesson) => lesson.sections.flatMap((section) => all(section.blocks));

const written = new Map();
for (const lesson of HB1_LOCAL_LESSONS) written.set(lesson.id, await loadEasyParagraphs(lesson.id));
const texts = [...written].flatMap(([id, byKey]) => Object.entries(byKey).map(([key, text]) => ({ where: `${id} ${key}`, id, key, text })));

describe('easy reading in HB1 and HB3 lessons', () => {
  it('has every course, and every long paragraph', () => {
    assert.deepEqual([...new Set(HB1_LOCAL_LESSONS.map(courseOf))].sort(), [...EASY_COURSES].sort());
    for (const lesson of HB1_LOCAL_LESSONS) {
      for (const block of lessonBlocks(lesson)) {
        if (block.k !== 'p') continue;
        const size = bare(block.x).length;
        if (size > 220 || (size > 170 && sentencesOf(block.x).length < 2)) assert.ok(written.get(lesson.id)[paragraphKey(block.x)], `${lesson.id}: no easy-reading text for "${bare(block.x).slice(0, 80)}" (scripts/reading/class-paragraphs.mjs)`);
      }
    }
  });

  it('has no text left over from an old paragraph', () => {
    const keys = new Map(HB1_LOCAL_LESSONS.map((lesson) => [lesson.id, new Set(lessonBlocks(lesson).filter((block) => block.k === 'p').map((block) => paragraphKey(block.x)))]));
    for (const { where, id, key } of texts) assert.ok(keys.get(id).has(key), `${where}: its paragraph is gone`);
  });

  it('is written well: good marks, even tables, no semicolons, no flow chart of one step', () => {
    for (const { where, text } of texts) {
      assert.deepEqual(marksProblems(text), [], where);
      if (!/^commskills/.test(where)) assert.ok(!/;/.test(text.replace(/&[a-z]+;/g, '')), `${where}: a semicolon`);
      for (const segment of markSegments(text)) {
        if (segment.kind === 'table') {
          assert.ok(segment.rows.length > 0, `${where}: a table with only its head`);
          for (const row of segment.rows) assert.equal(row.length, segment.head.length, `${where}: a row of "${segment.head.join(' | ')}" has ${row.length} cells`);
          assert.ok(segment.head.slice(1).every((cell) => cell.trim()), `${where}: an empty column name`);
        }
        if (segment.kind === 'flow') assert.ok(segment.steps.length > 1, `${where}: a flow chart of one step`);
      }
    }
  });

  it('says every number of the paragraph', () => {
    const numbers = (text) => new Set((bare(text).replace(/&#?\w+;/g, ' ').match(/\d+(?:[.,]\d+)*/g) ?? []).filter((n) => n.length > 1));
    const lost = [];
    for (const lesson of HB1_LOCAL_LESSONS) {
      for (const block of lessonBlocks(lesson)) {
        const text = block.k === 'p' ? written.get(lesson.id)[paragraphKey(block.x)] : undefined;
        if (!text) continue;
        const has = numbers(text);
        for (const n of numbers(block.x)) if (!has.has(n)) lost.push(`${lesson.id} ${paragraphKey(block.x)}: ${n}`);
      }
    }
    assert.deepEqual(lost, []);
  });

  it('keeps every picture, table, box and page, and never touches the usual notes', async () => {
    const before = JSON.stringify(HB1_LOCAL_LESSONS);
    const kept = (body) => body.sections.map((section) => [section.h ?? section.title, all(section.blocks).filter((block) => block.k === 'illus' || block.k === 'lfig').map((block) => block.src ?? block.id)]);
    for (const lesson of HB1_LOCAL_LESSONS) {
      const usual = hb1LessonBody(lesson);
      const easy = hb1EasyBody(lesson, written.get(lesson.id));
      assert.equal(easy.sections.length, usual.sections.length, lesson.id);
      assert.deepEqual(kept(easy).map(([, pictures]) => pictures), kept(usual).map(([, pictures]) => pictures), lesson.id);
      for (const kind of ['box', 'reveal', 'quiz', 'table']) {
        const count = (body) => body.sections.flatMap((section) => all(section.blocks)).filter((block) => block.k === kind).length;
        assert.ok(count(easy) >= count(usual), `${lesson.id}: a ${kind} is gone`);
      }
      const shown = JSON.stringify(easy.sections.map((section) => all(section.blocks).filter((block) => block.k === 'p' || block.k === 'ul' || block.k === 'table').map((block) => ({ ...block, blocks: undefined })))).replace(/&(?:[a-z]+|#\d+);/gi, '');
      if (courseOf(lesson) !== 'commskills') assert.ok(!/;\s/.test(shown.replace(/“[^”]*”|\\"[^"]*\\"/g, '')), `${lesson.id}: a semicolon at "${/.{60};\s.{20}/.exec(shown)?.[0]}"`);
      assert.deepEqual(hb1LessonBody(lesson), usual, `${lesson.id}: the usual notes changed`);
    }
    assert.equal(JSON.stringify(HB1_LOCAL_LESSONS), before);
  });

  it('sets out a short paragraph by itself', () => {
    assert.equal(plainMarkup('One is red; the other (big; old) is blue &amp; cold.'), 'One is red. The other (big, old) is blue &amp; cold.');
    assert.deepEqual(sentencesOf('It costs 3.5 units. Dr. A says no (see Fig. 2). Yes.'), ['It costs 3.5 units.', 'Dr. A says no (see Fig. 2).', 'Yes.']);
    const long = 'The first thing to know is this one here, which is long enough. The second thing to know comes straight after it. The third thing ends it.';
    assert.deepEqual(easyBlocks([{ k: 'p', x: long }], {}), [{ k: 'ul', items: sentencesOf(long) }]);
    assert.deepEqual(easyBlocks([{ k: 'p', x: 'Short. Line.' }], {}), [{ k: 'p', x: 'Short. Line.' }]);
  });
});
