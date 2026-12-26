// The focus timer is in lessons (owner, 2026-12-19): a small clock at the top right of both lesson pages,
// and still a tile on Study (under "Plan and tools"). The course pages do not have it.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

const read = (path) => fs.readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

test('both lesson pages show the focus timer beside the Back link', () => {
  for (const page of ['src/app/learn/lesson.tsx', 'src/app/learn/hb-lesson.tsx']) {
    const source = read(page);
    assert.match(source, /<BackLinkWithTimer /, `${page} lost the focus timer`);
    assert.match(source, /from '@\/components\/learning\/focus-timer-chip'/);
  }
});

test('course pages do not have the chip', () => {
  assert.doesNotMatch(read('src/app/learn/hb-course.tsx'), /focus-timer-chip/);
});

test('the Study page keeps its Focus timer tile, in Plan and tools', () => {
  const source = read('src/app/learn/index.tsx');
  assert.match(source, /id: 'focus'/);
  assert.match(source, /label: 'Plan and tools', ids: \[[^\]]*'focus'/);
});

test('every Study tile is in exactly one group', () => {
  const source = read('src/app/learn/index.tsx');
  const tiles = [...source.matchAll(/^\s{4}\{?\s*(?:\n\s+)?id: '([a-z-]+)'/gm)].map((match) => match[1]);
  const grouped = [...source.matchAll(/ids: \[([^\]]*)\]/g)].flatMap((match) => [...match[1].matchAll(/'([a-z-]+)'/g)].map((id) => id[1]));
  assert.equal(new Set(grouped).size, grouped.length, 'a tile is in two groups');
  for (const id of tiles.filter((id) => id !== 'dailyQuest')) {
    if (['past', 'daily', 'sprint', 'pairs', 'label', 'review', 'custom', 'starred', 'scheduled-mocks', 'planner', 'mock', 'spotter', 'weakest', 'focus', 'readiness', 'notes'].includes(id)) {
      assert.ok(grouped.includes(id), `tile ${id} is in no group, so it would not show`);
    }
  }
  // 16: Review notes joined Start here (owner, 2026-12-26). The Apex AI tile was removed (2026-12-23); its button stays.
  assert.equal(grouped.length, 16);
});
