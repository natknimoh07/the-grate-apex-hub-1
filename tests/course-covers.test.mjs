// The HB2 course cover pictures (src/data/course-covers.ts): each file exists at the size the
// card is told, and every cover belongs to a real HB2 course.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { ANATOMY_DRILLS_COVER, COURSE_COVERS } from '../src/data/course-covers.ts';
import { HB2_COURSES } from '../src/data/hb2-study.ts';
import { LEGACY_COURSES } from '../src/data/legacy-study.ts';
import { SIGN_LANGUAGE_COURSES } from '../src/data/sign-language.ts';

function jpegSize(buffer) {
  let i = 2;
  while (i < buffer.length) {
    assert.equal(buffer[i], 0xff, 'not a JPEG marker');
    const marker = buffer[i + 1];
    const length = buffer.readUInt16BE(i + 2);
    if (marker >= 0xc0 && marker <= 0xc3) return { height: buffer.readUInt16BE(i + 5), width: buffer.readUInt16BE(i + 7) };
    i += 2 + length;
  }
  throw new Error('no size in JPEG');
}

test('every cover belongs to a real course and has a real picture of the stated size', () => {
  const ids = new Set([...HB2_COURSES, ...LEGACY_COURSES, ...SIGN_LANGUAGE_COURSES].map((course) => course.id));
  for (const [id, cover] of [...Object.entries(COURSE_COVERS), ['anatomy-drills', ANATOMY_DRILLS_COVER]]) {
    if (id !== 'anatomy-drills') assert.ok(ids.has(id), `${id} is not a course`);
    const file = new URL(`../public${cover.src}`, import.meta.url);
    assert.ok(fs.existsSync(file), `${cover.src} is missing`);
    const bytes = fs.readFileSync(file);
    assert.ok(bytes.length < 340 * 1024, `${cover.src} is over 340 KB`);
    assert.deepEqual(jpegSize(bytes), { width: cover.width, height: cover.height }, `${cover.src} is not ${cover.width}x${cover.height}`);
    assert.ok(cover.alt.length > 10);
  }
});

test('the HB2 courses, all eight HB1 Semester 1 courses and all five HB1 Semester 2 courses each have a cover', () => {
  for (const id of ['hb2-anatomy', 'hb2-physiology', 'hb2-biochemistry', 'anatomy', 'physiology', 'biochemistry', 'behavioural', 'entomology', 'algebra', 'bmc', 'biolchem', 'cellstruct', 'compapp', 'commskills', 'medgen', 'stats', 'gsl1', 'gsl2', 'hb3micro', 'hb3path1', 'hb3comm1', 'hb3beh1', 'hb3pharm1', 'hb3path2', 'hb3haem', 'hb3comm2', 'hb3beh2', 'hb3paravir', 'hb3pharm2']) assert.ok(COURSE_COVERS[id], `${id} has no cover`);
});
