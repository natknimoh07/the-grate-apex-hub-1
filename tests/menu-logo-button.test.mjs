// The logo is the button that keeps the side menu open or slims it. The mark was a button of its own
// and took the tap, so nothing happened (owner, 2027-01-02).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';

const read = (path) => readFileSync(new URL('../src/components/' + path, import.meta.url), 'utf8');

test('the logo inside the menu button does not take its tap', () => {
  for (const menu of ['desktop-sidebar.tsx', 'experience/legacy-navigation.tsx']) {
    const marks = read(menu).match(/<LogoMark[^>]*>/g) ?? [];
    assert.ok(marks.length, menu);
    for (const mark of marks) assert.match(mark, /inButton/, menu);
  }
  assert.match(read('logo-mark.tsx'), /if \(inButton\)/);
});
