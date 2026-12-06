// Updates download only what changed (owner, 2026-12-06: "after an update the whole app
// should not download again"). See scripts/split-common-chunk.cjs.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';

const require = createRequire(import.meta.url);
const { bucketOf, createStablePathIdFactory } = require('../scripts/split-common-chunk.cjs');

test('libraries and each topic go to their own scripts; app code stays shared', () => {
  assert.equal(bucketOf('node_modules/react-dom/cjs/react-dom.production.js'), 'vendor-react');
  assert.equal(bucketOf('node_modules/@firebase/firestore/dist/index.esm.js'), 'vendor-firebase');
  assert.equal(bucketOf('node_modules/expo/node_modules/expo-router/build/index.js'), 'vendor');
  assert.equal(bucketOf('src/data/topics/renal-physiology/lessons.ts'), 'c-renal-physiology');
  assert.equal(bucketOf('src/data/teaching/renal-physiology.ts'), 'c-renal-physiology');
  assert.equal(bucketOf('src/data/figures/pictures/upper-limb.ts'), 'c-upper-limb');
  assert.equal(bucketOf('src/data/figures/gross-atlas-manifest.ts'), 'c-gross-atlas-manifest');
  assert.equal(bucketOf('src/data/curriculum.ts'), null);
  assert.equal(bucketOf('src/components/ui/button.tsx'), null);
});

test('module ids come from the file path, so they are the same in every build', () => {
  const root = '/project';
  const first = createStablePathIdFactory(root)();
  const second = createStablePathIdFactory(root)();
  const a = first('/project/src/data/curriculum.ts');
  first('/project/src/new-file.ts');
  assert.equal(second('/project/src/data/curriculum.ts'), a, 'adding a file does not change other ids');
  assert.equal(first('/project/src/data/curriculum.ts'), a, 'the same path always gets the same id');
  assert.ok(Number.isInteger(a) && a >= 0 && a < 2 ** 31);
});

test('the build uses the stable ids and splits the shared script', () => {
  assert.match(fs.readFileSync(new URL('../metro.config.js', import.meta.url), 'utf8'), /createStablePathIdFactory/);
  assert.match(fs.readFileSync(new URL('../package.json', import.meta.url), 'utf8'), /"postinstall": "node scripts\/patch-expo-chunks\.mjs"/);
  const expo = fs.readFileSync(require.resolve('@expo/metro-config/build/serializer/serializeChunks.js'), 'utf8');
  assert.match(expo, /GRATEAPEX_SPLIT_COMMON v2/, 'run `node scripts/patch-expo-chunks.mjs`; if it warns, Expo changed and ANCHOR needs updating');
});

test('an update is noticed when any start-up script changes, not only the entry script', () => {
  const watcher = fs.readFileSync(new URL('../src/components/app-update-watcher.tsx', import.meta.url), 'utf8');
  assert.match(watcher, /\(\?:entry\|__\[a-z0-9-\]\+\)/);
});
