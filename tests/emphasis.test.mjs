// Bold words must stand out in every dark theme (owner, 2027-01-01).
import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

const { emphasisColor, readingColor } = await import('@/data/emphasis');
const { pageBackdrops, surfacesFor, themeColorsFor } = await import('@/data/theme-colors');
const { luminance, worstContrast } = await import('@/data/contrast');
const { THEME_CATALOG } = await import('@/data/theme-catalog');

describe('bold words', () => {
  for (const experience of ['originals', 'originate']) {
    for (const entry of THEME_CATALOG) {
      const scheme = entry.family === 'newer' ? (entry.id === 'system' ? 'dark' : entry.id) : 'dark';
      const legacy = entry.family === 'legacy' ? entry.id : 'dark';
      it(`${experience} · ${entry.name}`, () => {
        const colors = themeColorsFor(experience, scheme, legacy, entry.family);
        const emphasis = emphasisColor(colors);
        if (luminance(colors.text) < 0.4) return assert.equal(emphasis, undefined);
        assert.ok(emphasis, `no bold colour (text ${colors.text}, primaryText ${colors.primaryText}, accentText ${colors.accentText})`);
        const { content } = surfacesFor(colors, pageBackdrops(experience, scheme, legacy, entry.family));
        assert.ok(worstContrast(emphasis, content) >= 3, `${emphasis} is hard to read: ${worstContrast(emphasis, content).toFixed(2)}`);
      });
    }
  }
});

describe('lesson text in Read (owner, 2027-01-02)', () => {
  it('is the main text colour in dark themes and stays softer in light ones', () => {
    const dark = themeColorsFor('originate', 'dark', 'dark', 'newer');
    const light = themeColorsFor('originate', 'light', 'dark', 'newer');
    assert.equal(readingColor(dark), dark.text);
    assert.equal(readingColor(light), light.textSecondary);
  });
});
