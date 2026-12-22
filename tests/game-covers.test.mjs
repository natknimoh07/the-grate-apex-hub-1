// Each study game has a cover picture (src/data/games.ts) that exists, is a JPEG of the stated size and stays small.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { STUDY_GAMES } from '../src/data/games.ts';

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

test('every game has a real cover picture of the stated size', () => {
  assert.ok(STUDY_GAMES.length >= 3);
  for (const game of STUDY_GAMES) {
    const file = new URL(`../public${game.cover.src}`, import.meta.url);
    assert.ok(fs.existsSync(file), `${game.cover.src} is missing`);
    const bytes = fs.readFileSync(file);
    assert.ok(bytes.length < 260 * 1024, `${game.cover.src} is over 260 KB`);
    assert.deepEqual(jpegSize(bytes), { width: game.cover.width, height: game.cover.height }, `${game.cover.src} is not ${game.cover.width}x${game.cover.height}`);
    assert.ok(game.cover.alt.length > 10);
  }
});
