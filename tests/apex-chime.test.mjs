// The notification chime (owner, 2026-12-29): a small recording from the GrAte Apex song.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const feedback = read('src/lib/feedback.ts');

test('the chime is in the app, small enough for mobile data', () => {
  const file = /CHIME_FILE = '([^']+)'/.exec(feedback)?.[1];
  assert.ok(file, 'feedback.ts names the chime file');
  const { size } = statSync(new URL(`../public${file}`, import.meta.url));
  assert.ok(size > 4_000 && size < 40_000, `${size} bytes`);
});

test('it follows the Sound effects switch and falls back to beeps', () => {
  const chime = feedback.slice(feedback.indexOf('export function apexChime'));
  assert.match(chime, /if \(prefs\.sound\)/);
  assert.match(chime, /if \(played\) return;\s+play\(\[/);
});

test('it is fetched after start-up, before the first alert', () => {
  assert.match(read('src/components/notifications.tsx'), /setTimeout\(\(\) => void loadChime\(\), STARTUP_QUIET_MS\)/);
});
