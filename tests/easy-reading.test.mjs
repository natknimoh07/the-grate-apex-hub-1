// Easy reading (owner, 2027-01-02): the notes set out with headings, tables and flow charts, on unless the learner turns it off in
// Settings. "dont remove any information … simpler words and no semi colons … dont remove the pictures".
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { EASY_TOPICS, easyLesson, loadEasyTeaching } = await import('@/data/easy-reading');
const { lessonBody } = await import('@/data/hb2-study');
const { isEasyReading, markSegments, marksProblems } = await import('@/data/lesson-marks');

const sections = [];
for (const { topic } of builtTopics) {
  const teaching = await loadEasyTeaching(topic.id);
  for (const lesson of topic.lessons) sections.push(...lesson.chunks.map((chunk, index) => ({ lesson, chunk, index, where: `${lesson.id} §${index}`, easy: teaching[lesson.id]?.[index] })));
}

describe('easy reading', () => {
  it('is on unless the learner turned it off, and that is kept on the account', () => {
    const settings = readFileSync(new URL('../src/data/settings.ts', import.meta.url), 'utf8');
    assert.match(settings, /easyReading: true,\n\s*easyReadingV2: true,/);
    // An "off" saved while it was off for everyone was nobody's choice.
    assert.match(settings, /easyReading: data\?\.easyReadingV2 === true \? data\.easyReading !== false : true,/);
    assert.match(settings, /easy_reading_v2: settings\.easyReading,/);
    assert.equal(settings.match(/typeof data\.easy_reading_v2 === 'boolean'/g).length, 2);
    assert.ok(!/easy_reading\b(?!_v2)/.test(settings));
  });

  it('leaves the usual notes as they are', () => {
    for (const { chunk, where } of sections) assert.ok(!isEasyReading(chunk.teach), `${where}: the easy-reading text is in the usual notes`);
  });

  it('has a text for every section, and none left over', async () => {
    assert.deepEqual([...EASY_TOPICS].sort(), builtTopics.map(({ topic }) => topic.id).sort());
    for (const { easy, where } of sections) assert.ok(easy?.length >= 2, `${where}: no easy-reading text`);
    let written = 0;
    for (const id of EASY_TOPICS) for (const lesson of Object.values(await loadEasyTeaching(id))) written += Object.keys(lesson).length;
    assert.equal(written, sections.length);
  });

  it('is set out: a small heading, a highlighted line, short paragraphs, good marks, no semicolons', () => {
    for (const { easy, where } of sections) {
      const text = easy.join('\n');
      assert.ok(isEasyReading(easy), `${where}: no small heading`);
      assert.match(text, /==.+?==/, `${where}: no highlighted line`);
      assert.match(text, /\*\*[^*]+\*\*/, `${where}: no bold key word`);
      assert.ok(!text.includes(';'), `${where}: a semicolon`);
      assert.ok(!/\bslides? \d/i.test(text), `${where}: slide numbers belong in the key points`);
      for (const paragraph of easy) {
        assert.deepEqual(marksProblems(paragraph), [], `${where}: marks`);
        assert.ok(!/[<>`]/.test(paragraph.replace(/^(?:>>|=>) /gm, '')), `${where}: HTML or code`);
        if (markSegments(paragraph).at(-1).kind === 'text') assert.match(paragraph.replace(/\*\*|==|\*/g, '').trim(), /[.!?:)”’]$/, `${where}: a paragraph without its full stop`);
      }
    }
  });

  it('keeps every picture and figure of the lesson, and shows no semicolons', async () => {
    const pictures = (body) => body.sections.map((section) => section.blocks.filter((block) => block.k === 'illus' || block.k === 'lfig').map((block) => block.src ?? block.id));
    for (const { topic } of builtTopics) {
      for (const lesson of topic.lessons) {
        const easy = lessonBody(await easyLesson(topic.id, lesson));
        assert.deepEqual(pictures(easy), pictures(lessonBody(lesson)), lesson.id);
        assert.ok(!/;\s/.test(JSON.stringify(easy.sections.map((section) => section.blocks.filter((block) => block.k !== 'illus'))).replace(/&(?:amp|lt|gt|quot);/g, '')), `${lesson.id}: a semicolon`);
      }
    }
  });
});
