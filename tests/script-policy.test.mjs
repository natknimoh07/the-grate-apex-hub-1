// Script protection added to every page at the end of the build (scripts/add-script-policy.mjs, 2026-12-24).
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

import { SCRIPT_HOSTS, withScriptPolicy } from '../scripts/add-script-policy.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');

describe('script policy', () => {
  const html = '<html><head><meta charset="utf-8"/><script>one()</script></head><body><script type="module">two()</script><script src="/a.js" defer></script></body></html>';

  it('allows our files and exactly the scripts written in the page', () => {
    const out = withScriptPolicy(html);
    const print = (text) => `'sha256-${createHash('sha256').update(text).digest('base64')}'`;
    assert.ok(out.startsWith('<html><head><meta http-equiv="Content-Security-Policy"'));
    assert.ok(out.includes(print('one()')) && out.includes(print('two()')));
    assert.equal(out.match(/sha256-/g).length, 2);
    assert.doesNotMatch(out, /unsafe-inline|unsafe-eval/);
    assert.equal(withScriptPolicy(out), out);
  });

  it('covers every outside script in the page shell, and runs last in the build', () => {
    for (const [, host] of read('src/app/+html.tsx').matchAll(/src="(https:\/\/[^/"]+)/g)) assert.ok(SCRIPT_HOSTS.includes(host), host);
    assert.match(JSON.parse(read('vercel.json')).buildCommand, /&& node scripts\/add-script-policy\.mjs$/);
  });
});
