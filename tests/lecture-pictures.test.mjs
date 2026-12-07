// The lectures' own pictures in the lessons (data/lecture-pictures/<topic>.ts). Run with: npm test
// - every picture sits in a real lesson section
// - its file exists, is a JPEG of the stated size and is not huge
// - it has a caption, a credit, a slide number and a note short enough to read
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import { describe, it } from 'node:test';

const { LECTURE_PICTURES } = await import('@/data/lecture-pictures');
const { builtTopics } = await import('@/data/topics');

/** Width and height from a JPEG's start-of-frame marker. */
function jpegSize(file) {
  const buf = readFileSync(file);
  assert.ok(buf[0] === 0xff && buf[1] === 0xd8, `${file}: not a JPEG`);
  let i = 2;
  while (i < buf.length) {
    if (buf[i] !== 0xff) { i += 1; continue; }
    const marker = buf[i + 1];
    if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) return { height: buf.readUInt16BE(i + 5), width: buf.readUInt16BE(i + 7) };
    i += 2 + buf.readUInt16BE(i + 2);
  }
  throw new Error(`${file}: no size found`);
}

describe('lecture pictures', () => {
  const lessons = new Map(builtTopics.flatMap(({ topic }) => topic.lessons.map((lesson) => [lesson.id, lesson])));

  it('sit in real lessons and sections', () => {
    for (const [lessonId, sections] of Object.entries(LECTURE_PICTURES)) {
      const lesson = lessons.get(lessonId);
      assert.ok(lesson, `unknown lesson ${lessonId}`);
      const titles = new Set(lesson.chunks.map((chunk) => chunk.title));
      for (const title of Object.keys(sections)) assert.ok(titles.has(title), `${lessonId}: no section "${title}"`);
    }
  });

  it('have their file, size, caption, credit and a short note', () => {
    let count = 0;
    for (const sections of Object.values(LECTURE_PICTURES)) {
      for (const pictures of Object.values(sections)) {
        for (const picture of pictures) {
          count += 1;
          const file = `public${picture.src}`;
          assert.ok(existsSync(file), `missing ${file}`);
          assert.ok(statSync(file).size < 400_000, `${file} is large`);
          const real = jpegSize(file);
          assert.deepEqual({ width: picture.width, height: picture.height }, real, `${file}: size differs from the file`);
          assert.ok(picture.caption && picture.credit && picture.slide, `${picture.src}: caption, credit or slide missing`);
          assert.ok(picture.note && picture.note.length <= 620, `${picture.src}: note missing or too long (${picture.note?.length})`);
        }
      }
    }
    assert.ok(count > 0);
  });
});
