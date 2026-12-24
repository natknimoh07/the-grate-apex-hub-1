// Punnett squares and pedigrees: the answers come from the genetics.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { CROSSES, MODES, SHARES, couples, fits, makePedigree, punnett, ruledOut, share, whyNot } = await import('@/data/genetics-tools');
const { makeRng } = await import('@/data/worked-problems/types');

describe('Punnett squares', () => {
  it('gives the textbook ratios', () => {
    const kind = (id) => CROSSES.find((item) => item.id === id);
    assert.equal(share(kind('recessive'), 'Aa', 'Aa'), 0.25);
    assert.equal(share(kind('sickle'), 'AS', 'AS'), 0.25);
    assert.equal(share(kind('sickle'), 'AS', 'SS'), 0.5);
    assert.equal(share(kind('xlinked'), 'X^A X^a', 'X^A Y'), 0.25);
    assert.equal(share(kind('xlinked'), 'X^A X^A', 'X^a Y'), 0);
    assert.equal(share(kind('abo'), 'Iᴬ i', 'Iᴮ i'), 0.25);
    assert.equal(share(kind('incomplete'), 'RW', 'RW'), 0.5);
    assert.deepEqual(punnett('Aa', 'aa'), [['Aa', 'Aa'], ['aa', 'aa']]);
  });

  it('every cross on offer has a share that can be picked', () => {
    for (const kind of CROSSES) for (const mother of kind.mothers) for (const father of kind.fathers) assert.ok(SHARES.includes(share(kind, mother, father)), `${kind.id} ${mother} × ${father}`);
  });
});

describe('pedigrees', () => {
  it('fit their own kind of inheritance, and every other kind is answered', () => {
    for (const mode of MODES) {
      const seen = new Set();
      for (let seed = 1; seed <= 60; seed += 1) {
        const family = makePedigree(mode, makeRng(seed * 104729));
        assert.ok(fits(family.top, mode), `${mode} ${seed}`);
        assert.equal(ruledOut(family.top, mode), null, `${mode} ${seed}`);
        for (const other of MODES) {
          if (other === mode) continue;
          assert.ok(whyNot(family, other).length > 40, `${mode} not ${other}`);
          // "Cannot be" is only said when it truly cannot.
          if (ruledOut(family.top, other)) assert.equal(fits(family.top, other), false, `${mode} ${seed}: ${other}`);
        }
        seen.add(JSON.stringify(family.top));
        const labels = couples(family.top).flatMap((item) => [item.father.label, item.mother.label, ...item.children.map((child) => child.label)]);
        assert.equal(new Set(labels).size, 16, labels.join());
      }
      assert.ok(seen.size > 30, `${mode}: ${seen.size} different families`);
    }
  });
});
