import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

// The atlas info card shows "Lymph drainage" for lymph nodes from public/atlas/drainage.json (f = receives lymph from, t = drains to).

const ATLAS = new URL('../public/atlas/', import.meta.url);
const data = JSON.parse(readFileSync(new URL('drainage.json', ATLAS), 'utf8'));
const entries = Object.entries(data).filter(([k]) => !k.startsWith('_'));

describe('atlas lymph drainage', () => {
  it('has plenty of entries, each with short plain text', () => {
    assert.ok(entries.length >= 80);
    for (const [name, e] of entries) {
      for (const f of ['f', 't']) {
        assert.equal(typeof e[f], 'string', `${name}.${f}`);
        assert.ok(e[f].length >= 5 && e[f].length <= 200, `${name}.${f} length`);
        assert.doesNotMatch(e[f], /[<>]/, `${name}.${f} markup`);
      }
    }
  });

  it('names real structures of the lymphoid model', () => {
    const glb = readFileSync(new URL('LymphoidOrgans100.glb', ATLAS));
    const names = new Set();
    const length = glb.readUInt32LE(12);
    for (const n of JSON.parse(glb.subarray(20, 20 + length).toString('utf8')).nodes) if (n.name) names.add(n.name.replace(/-mesh$/i, '').replace(/\.[a-z]{1,2}$/i, '').trim());
    for (const [name] of entries) assert.ok(names.has(name), `${name} is not in the lymphoid model`);
  });

  it('is wired into the atlas page', () => {
    const html = readFileSync(new URL('anatomy.html', ATLAS), 'utf8');
    assert.match(html, /id="drainBox"/);
    assert.match(html, /drainage\.json/);
  });
});
