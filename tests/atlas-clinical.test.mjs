import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { describe, it } from 'node:test';

// The atlas info card shows a "Clinical importance" note from public/atlas/clinical.json (see the "clinical importance" block in
// public/atlas/anatomy.html). Each entry is a short plain-text note keyed by structure name.

const ATLAS = new URL('../public/atlas/', import.meta.url);
const data = JSON.parse(readFileSync(new URL('clinical.json', ATLAS), 'utf8'));
const html = readFileSync(new URL('anatomy.html', ATLAS), 'utf8');
const entries = Object.entries(data).filter(([k]) => !k.startsWith('_'));

describe('atlas clinical importance notes', () => {
  it('has a good number of entries', () => assert.ok(entries.length >= 150, `only ${entries.length} entries`));
  it('every note is short plain text', () => {
    for (const [name, text] of entries) {
      assert.equal(typeof text, 'string', name);
      assert.ok(text.length >= 40 && text.length <= 420, `${name}: ${text.length} characters`);
      assert.ok(!/[<>]/.test(text), `${name} has markup`);
      assert.ok(/[.)]$/.test(text), `${name} does not end in a full stop`);
    }
  });
  it('the info card is wired to it', () => {
    for (const word of ['id="clinicalBox"', "'clinical.json'", 'updateClinicalBox()']) assert.ok(html.includes(word), word);
  });
});
