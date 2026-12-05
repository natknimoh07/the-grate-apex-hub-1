import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

// The atlas info card shows "Embryological origin" from public/atlas/embryology.json (structure name -> one plain sentence).

const ATLAS = new URL('../public/atlas/', import.meta.url);
const read = file => JSON.parse(readFileSync(new URL(file, ATLAS), 'utf8'));
const entries = Object.entries(read('embryology.json')).filter(([k]) => !k.startsWith('_'));

describe('atlas embryological origin', () => {
  it('has plenty of entries, each a short plain sentence', () => {
    assert.ok(entries.length >= 300);
    for (const [name, text] of entries) {
      assert.equal(typeof text, 'string', name);
      assert.ok(text.length >= 25 && text.length <= 260, `${name} length`);
      assert.match(text, /[.)]$/, `${name} should end with a full stop`);
      assert.doesNotMatch(text, /[<>]/, `${name} markup`);
    }
  });

  it('covers every muscle that has origin and insertion text', () => {
    const att = read('attachments.json');
    const emb = read('embryology.json');
    for (const k of Object.keys(att).filter(k => !k.startsWith('_'))) assert.ok(emb[k], `${k} has no embryology entry`);
  });

  it('covers every structure with a clinical note, except lymph and area names', () => {
    const emb = read('embryology.json');
    for (const k of Object.keys(read('clinical.json')).filter(k => !k.startsWith('_'))) assert.ok(emb[k], `${k} has no embryology entry`);
  });

  it('is wired into the atlas page', () => {
    const html = readFileSync(new URL('anatomy.html', ATLAS), 'utf8');
    assert.match(html, /id="embryoBox"/);
    assert.match(html, /embryology\.json/);
  });
});
