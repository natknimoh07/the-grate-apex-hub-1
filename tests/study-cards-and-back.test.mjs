// Study's course cards (src/data/course-card-size.ts) and the Back button that returns when the
// learner scrolls up (src/data/floating-back-rules.ts).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { hoverGrowth, restHeight } from '../src/data/course-card-size.ts';
import { nextBackVisible } from '../src/data/floating-back-rules.ts';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');

test('course pictures are 40% shorter than before and open to at most the earlier height', () => {
  assert.equal(restHeight(480, true), 276); // was 460
  assert.equal(restHeight(350, false), 210); // was 350
  assert.equal(276 + hoverGrowth(480, true, { width: 618, height: 1080 }), 460, 'a tall picture opens to the earlier height');
  assert.equal(276 + hoverGrowth(423, true, { width: 1080, height: 1080 }), 423, 'a square picture opens until it shows whole');
  assert.equal(hoverGrowth(480, true, { width: 1470, height: 980 }), 44, 'a picture nearly whole already opens to show the rest');
  assert.equal(hoverGrowth(480, true, { width: 960, height: 480 }), 41, 'a wide picture opens a little');
});

test('the floating Back button shows on scrolling up, and only down the page', () => {
  const run = (ys, max = 5000) => ys.reduce((state, y) => nextBackVisible(state, y, max), { y: 0, visible: false }).visible;
  assert.equal(run([400, 900]), false, 'scrolling down');
  assert.equal(run([900, 860]), true, 'scrolling up');
  assert.equal(run([900, 860, 900]), false, 'down again');
  assert.equal(run([900, 895]), false, 'finger jitter');
  assert.equal(run([900, 860, 90]), false, "at the top, where the page's own button is");
  assert.equal(run([900, 896, 892, 888]), true, 'a slow scroll up counts');
  assert.equal(run([1000, 1060, 1000], 1000), false, 'the bounce at the end of the page');
});

test('Study always has the Apex AI button, and every page with a Back link can float it', () => {
  const study = read('src/app/learn/index.tsx');
  assert.equal(study.split('<ApexAiFab />').length - 1, study.split('<Screen width="wide">').length - 1);
  assert.match(read('src/components/learning/nav-bits.tsx'), /useRegisterBack\(/);
  assert.match(read('src/components/ui/screen.tsx'), /<FloatingBack /);
});
