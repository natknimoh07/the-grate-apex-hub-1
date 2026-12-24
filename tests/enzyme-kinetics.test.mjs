// The kinetics graphs must agree with the table in the enzyme lessons.
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { effectOf, INHIBITORS, NORMAL, rate, withInhibitor } = await import('@/data/enzyme-kinetics');

describe('enzyme kinetics', () => {
  it('is half of Vmax at Km', () => {
    assert.equal(rate(NORMAL, NORMAL.km), NORMAL.vmax / 2);
    for (const kind of INHIBITORS) {
      const now = withInhibitor(kind, 2);
      assert.ok(Math.abs(rate(now, now.km) - now.vmax / 2) < 1e-9);
    }
  });
  it('moves Km and Vmax as the lesson says', () => {
    assert.deepEqual(effectOf('competitive'), { km: 'up', vmax: 'same' });
    assert.deepEqual(effectOf('noncompetitive'), { km: 'same', vmax: 'down' });
    assert.deepEqual(effectOf('uncompetitive'), { km: 'down', vmax: 'down' });
  });
  it('only a competitive inhibitor is overcome by substrate', () => {
    const lots = 1e6;
    assert.ok(rate(withInhibitor('competitive', 2), lots) > 0.99 * NORMAL.vmax);
    assert.ok(rate(withInhibitor('noncompetitive', 2), lots) < 0.4 * NORMAL.vmax);
    assert.ok(rate(withInhibitor('uncompetitive', 2), lots) < 0.4 * NORMAL.vmax);
  });
});
