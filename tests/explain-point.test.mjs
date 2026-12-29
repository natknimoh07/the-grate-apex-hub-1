import assert from 'node:assert/strict';
import { test } from 'node:test';

import { explainPointQuestion, plainPoint } from '../src/data/explain-point.ts';

test('a past-paper point is asked about as plain words', () => {
  assert.equal(plainPoint('<b>pH</b> &lt; 7 is acid &amp; more'), 'pH < 7 is acid & more');
  assert.match(explainPointQuestion('Urea is made in the liver.'), /simply and fully.*“Urea is made in the liver\.”/);
});
