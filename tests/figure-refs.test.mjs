// The small picture numbers after words in the Microanatomy lessons (owner, 2027-01-02).
// Run with: npm test
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { describe, it } from 'node:test';

const { addFigureRefs, figureRefsFor } = await import('@/data/figure-refs');
const { MICRO_FIGURE_REFS } = await import('@/data/micro-figure-refs');
const { illustrationsFor } = await import('@/data/illustrations');
const { lessonBody } = await import('@/data/hb2-study');
const { parseRich, plainText } = await import('@/data/legacy-questions');
const { easyLesson } = await import('@/data/easy-reading/index');
const { publishedTopics } = await import('@/data/curriculum');

const refs = (...pairs) => pairs.map(([phrase, number]) => ({ phrase, number }));
const fig = (number) => `<fig d="${number}"></fig>`;
const microTopics = publishedTopics.filter((topic) => topic.section === 'Microanatomy');
const micro = microTopics.flatMap((topic) => topic.lessons);
const strings = (value) => (typeof value === 'string' ? [value] : Array.isArray(value) ? value.flatMap(strings) : value && typeof value === 'object' ? Object.values(value).flatMap(strings) : []);

// The section's words never mention the tissue in this picture (mucous connective tissue).
const UNMENTIONED = ['ct014'];

describe('small picture numbers', () => {
  it('follow the first mention of the words, plural or not', () => {
    const list = refs(['lacuna', '1.1'], ['osteocyte', '1.2']);
    assert.equal(addFigureRefs('Osteocytes sit in spaces. An osteocyte rests.', list), `Osteocytes${fig('1.2')} sit in spaces. An osteocyte rests.`);
    assert.equal(addFigureRefs('Each osteocyte has a lacuna.', list), `Each osteocyte has a lacuna${fig('1.1')}.`);
  });

  it('never split a word, and come after bold, highlight and key words', () => {
    assert.equal(addFigureRefs('pseudostratified', refs(['stratified', '1.1'])), 'pseudostratified');
    assert.equal(addFigureRefs('a <mark><b>tight junction</b></mark> seals', refs(['tight junction', '2.1'])), `a <mark><b>tight junction</b></mark>${fig('2.1')} seals`);
    assert.equal(addFigureRefs('a <term d="x">tight junction belt</term> seals', refs(['tight junction', '2.1'])), `a <term d="x">tight junction belt</term>${fig('2.1')} seals`);
    assert.equal(addFigureRefs('The gland. The gland is', refs(['The gland^ is', '1.1'])), `The gland. The gland${fig('1.1')} is`);
    assert.equal(addFigureRefs('T &amp; B cells', refs(['T & B cells', '1.1'], ['B cells', '1.2'])), `T &amp; B cells${fig('1.1')}${fig('1.2')}`);
  });

  it('are runs without words', () => {
    assert.deepEqual(parseRich(`<b>a</b>${fig('2.1')} b`), [{ t: 'a', b: true }, { t: '', fig: '2.1' }, { t: ' b' }]);
    assert.equal(plainText(`a${fig('2.1')} b`), 'a b');
  });

  it('stand after words that stand alone ("^$")', () => {
    const list = refs(['Basal^$', '1.1']);
    assert.equal(addFigureRefs('Basal cells', list), 'Basal cells');
    assert.equal(addFigureRefs('<b>Basal</b>', list), `<b>Basal</b>${fig('1.1')}`);
  });

  for (const easy of [false, true]) it(`find every phrase, and cover every Microanatomy picture${easy ? ' (Easy reading)' : ''}`, async () => {
    const lost = [];
    const ids = new Set(micro.map((lesson) => lesson.id));
    for (const id of Object.keys(MICRO_FIGURE_REFS)) assert.ok(ids.has(id), `${id} is a Microanatomy lesson`);
    for (const topic of microTopics) for (const usual of topic.lessons) {
      const lesson = easy ? await easyLesson(topic.id, usual) : usual;
      const files = new Set();
      const { sections } = lessonBody(lesson);
      lesson.chunks.forEach((chunk, index) => {
        const pictures = illustrationsFor(lesson.id, chunk.title, index + 1);
        const texts = strings(sections[index].blocks);
        const drawn = texts.flatMap((text) => [...text.matchAll(/<fig d="([^"]+)"><\/fig>/g)].map((m) => m[1]));
        for (const picture of pictures) {
          assert.ok(!picture.realSpecimen, `${picture.src} can be opened straight from its number`);
          files.add(picture.src.replace(/^.*\//, '').replace(/\.\w+$/, ''));
          const number = picture.label.replace('Figure ', '');
          if (!drawn.includes(number) && !UNMENTIONED.some((file) => picture.src.includes(file))) lost.push(`${lesson.id} ${picture.label} ${picture.src} has no number in the words`);
        }
        const all = figureRefsFor(lesson.id, pictures, easy);
        for (const text of texts) addFigureRefs(text.replace(/<fig d="[^"]+"><\/fig>/g, ''), all);
        for (const ref of all) if (!ref.found) lost.push(`${lesson.id} §${index + 1}: "${ref.phrase}" is not in the section`);
      });
      for (const file of Object.keys(MICRO_FIGURE_REFS[lesson.id] ?? {})) if (!files.has(file)) lost.push(`${lesson.id}: no picture ${file}`);
    }
    assert.deepEqual(lost, []);
  });

  it('appear in no other lesson', () => {
    const ids = new Set(micro.map((lesson) => lesson.id));
    for (const topic of publishedTopics) for (const lesson of topic.lessons) {
      if (!ids.has(lesson.id)) assert.ok(!strings(lessonBody(lesson)).some((text) => text.includes('<fig ')), lesson.id);
    }
  });
});

// Owner, 2027-01-02: more lecture-slide pictures, opened from the numbers, without changing how the lessons look.
describe('lecture pictures added for the small numbers (data/hb2-numbered-pictures.ts)', () => {
  it('sit on real sections, exist, are credited and have their own note', async () => {
    const { HB2_NUMBERED_PICTURES } = await import('@/data/hb2-numbered-pictures');
    const notes = new Set();
    for (const [id, sections] of Object.entries(HB2_NUMBERED_PICTURES)) {
      const lesson = micro.find((item) => item.id === id);
      for (const [title, items] of Object.entries(sections)) {
        assert.ok(lesson?.chunks.some((chunk) => chunk.title === title), `${id}: no section "${title}"`);
        for (const item of items) {
          assert.ok(existsSync(new URL(`../public${item.src}`, import.meta.url)), `missing public${item.src}`);
          assert.match(item.credit, /^Lecture slide \d+, |^OpenStax/);
          assert.ok(item.note.length > 150 && item.note.includes('Look for:') && !notes.has(item.note), `${item.src}: note`);
          notes.add(item.note);
        }
      }
    }
    assert.ok(notes.size >= 110);
  });

  it('a section keeps its layout: it gets a new picture in the page only when it had none', () => {
    for (const lesson of micro) lesson.chunks.forEach((chunk, index) => {
      const pictures = illustrationsFor(lesson.id, chunk.title, index + 1);
      if (pictures.length) assert.ok(pictures.some((picture) => !picture.tapOnly), `${lesson.id} §${index + 1} shows a picture`);
      const numbered = lessonBody(lesson).sections[index].blocks.filter((block) => block.tap);
      assert.equal(numbered.length, pictures.filter((picture) => picture.tapOnly).length);
    });
  });
});
