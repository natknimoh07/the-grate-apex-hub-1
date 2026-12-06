// The pages got ready in idle time (src/lib/warm-pages.ts) must still exist: a renamed page would
// silently stop being warmed and its first tap would be slow again.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { WARM_PAGES } from '../src/lib/warm-pages.ts';

test('every warmed page is a real page file', () => {
  assert.ok(WARM_PAGES.length >= 5);
  for (const key of WARM_PAGES) {
    assert.ok(fs.existsSync(new URL(`../src/app/${key.replace(/^\.\//, '')}`, import.meta.url)), `${key} is not in src/app`);
  }
});

test('the app starts the warm-up once it is running', () => {
  const layout = fs.readFileSync(new URL('../src/app/_layout.tsx', import.meta.url), 'utf8');
  assert.match(layout, /warmPagesSoon\(\)/);
});
