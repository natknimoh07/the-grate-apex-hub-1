// LAMLA mode, the last-minute revision view (data/learning/lamla.ts).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { buildLamla, cover, lamlaSourceOf } = await import('@/data/learning/lamla');

const lessons = builtTopics.flatMap(({ topic }) => topic.lessons);

describe('LAMLA mode', () => {
  it('covers the answer in a line', () => {
    assert.deepEqual(cover('GFR = Kf × NFP').answers, ['NFP']);
    assert.equal(cover('“De-” means removal: **dehydratase** removes water.').front, '“De-” means removal: _____ removes water.');
    const line = cover('The liver stores **glycogen** between meals.');
    assert.deepEqual(line, { front: 'The liver stores _____ between meals.', answers: ['glycogen'] });
    // Counts written with a space are one number.
    assert.deepEqual(cover('The white cell count is normally 4000–11 000 per microlitre of blood.').answers, ['4000–11 000']);
  });

  it('never hides most of a line, and leaves out slide numbers', () => {
    for (const lesson of lessons) {
      for (const section of buildLamla(lamlaSourceOf(lesson)).sections) {
        for (const point of section.points) {
          assert.ok(!/\bslide\b/i.test(point.full), `${lesson.id}: ${point.full}`);
          for (const answer of point.answers) assert.ok(answer.length <= 60, `${lesson.id}: hides "${answer}"`);
        }
      }
    }
  });

  it('every section of every lesson has lines to test, and every line hides something', () => {
    for (const lesson of lessons) {
      const lamla = buildLamla(lamlaSourceOf(lesson));
      assert.equal(lamla.sections.length, lesson.chunks.length, lesson.id);
      for (const section of lamla.sections) {
        assert.ok(section.points.length, `${lesson.id} "${section.title}" has no line`);
        for (const point of section.points) {
          assert.ok(point.front.includes('_____'), `${lesson.id}: ${point.front}`);
          assert.ok(!/\*\*|==/.test(point.front), `${lesson.id} shows marks: ${point.front}`);
        }
      }
    }
  });

  it('gives something to read before anything is covered', () => {
    for (const lesson of lessons) {
      const lamla = buildLamla(lamlaSourceOf(lesson));
      assert.ok(lamla.about, lesson.id);
      for (const section of lamla.sections) {
        const words = section.intro.join(' ').split(/\s+/).length;
        assert.ok(words <= 130, `${lesson.id} "${section.title}": ${words} words before the test`);
      }
      const bare = lamla.sections.filter((section) => !section.intro.length).length;
      assert.ok(bare <= lamla.sections.length / 2, `${lesson.id}: ${bare} parts without an explanation`);
    }
  });

  it('puts the most examined section first', () => {
    const lesson = lessons.find((item) => item.chunks.length > 2);
    const last = lesson.chunks.at(-1);
    const text = [last.title, ...(last.paragraphs ?? [])].join(' ');
    assert.equal(buildLamla(lamlaSourceOf(lesson), [text, text]).sections[0].index, lesson.chunks.length - 1);
  });
});
