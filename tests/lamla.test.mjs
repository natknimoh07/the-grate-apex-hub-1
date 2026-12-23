// LAMLA mode, the last-minute revision view (data/learning/lamla.ts).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { builtTopics } = await import('@/data/topics');
const { buildLamla, cover } = await import('@/data/learning/lamla');

const lessons = builtTopics.flatMap(({ topic }) => topic.lessons);

describe('LAMLA mode', () => {
  it('covers the answer in a line', () => {
    assert.equal(cover('GFR = Kf × NFP'), 'GFR = _____');
    assert.equal(cover('“De-” means removal: **dehydratase** removes water.'), '“De-” means removal: _____');
    assert.equal(cover('The **liver** stores **glycogen** between meals.'), 'The _____ stores _____ between meals.');
  });

  it('every section of every lesson has lines to test, and every line hides something', () => {
    for (const lesson of lessons) {
      const lamla = buildLamla(lesson);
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

  it('puts the most examined section first', () => {
    const lesson = lessons.find((item) => item.chunks.length > 2);
    const last = lesson.chunks.at(-1);
    const text = [last.title, ...(last.paragraphs ?? [])].join(' ');
    assert.equal(buildLamla(lesson, [text, text]).sections[0].index, lesson.chunks.length - 1);
  });
});
