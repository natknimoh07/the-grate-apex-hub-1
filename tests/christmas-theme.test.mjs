// The redrawn Christmas theme (owner, 2026-12-25: a lively, realistic scene with Santa moving in the
// background, a little red and green, and nothing that makes lessons harder to read).
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, it } from 'node:test';

const { CHRISTMAS_ART, CHRISTMAS_THEME, christmasFeedScene } = await import('@/data/christmas-theme');
const { LEGACY_STYLE_THEMES, legacyThemeById } = await import('@/data/legacy-theme-colors');
const { LEGACY_THEMES } = await import('@/data/legacy-themes');
const { contrastRatio } = await import('@/data/contrast');
const { themeColorsFor } = await import('@/data/theme-colors');

const at = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(at(path), 'utf8');
const files = Object.values(CHRISTMAS_ART).flatMap((art) => (typeof art === 'string' ? [art] : Object.values(art)));
const size = (art) => statSync(at(`public${art}`)).size;

describe('the Christmas theme', () => {
  it('takes the place of the original, with the same id, name and unlock', () => {
    const original = LEGACY_THEMES.find((theme) => theme.id === 'christmas');
    assert.equal(legacyThemeById('christmas'), CHRISTMAS_THEME);
    assert.equal(LEGACY_STYLE_THEMES.filter((theme) => theme.id === 'christmas').length, 1);
    for (const key of ['id', 'name', 'icon', 'ach', 'unlock', 'light']) assert.equal(CHRISTMAS_THEME[key], original[key], key);
  });

  it('has every picture it names, none left over, and each name carries a version', () => {
    for (const art of files) {
      assert.ok(existsSync(at(`public${art}`)), `${art} is missing`);
      assert.match(art, /-v\d+\.(webp|mp4)$/, `${art}: browsers keep it for a year, so its name needs a version`);
    }
    const kept = readdirSync(at('public/images/christmas/')).map((name) => `/images/christmas/${name}`);
    assert.deepEqual(kept.sort(), [...files].sort());
    const rule = JSON.parse(read('vercel.json')).headers.find((item) => item.source === '/images/christmas/(.*)');
    assert.match(rule?.headers.find((header) => header.key === 'Cache-Control')?.value ?? '', /max-age=31536000/);
  });

  it('is light on data: under 1 MB the first time on a phone', () => {
    const { ride, valley, sky, foot, lights, snow } = CHRISTMAS_ART;
    const phone = [ride, valley.phone, sky.phone, foot.phone, lights.phone, snow.far, snow.near].reduce((sum, art) => sum + size(art), 0);
    assert.ok(phone < 1_000_000, `a phone downloads ${Math.round(phone / 1000)} KB`);
  });

  it('keeps Santa in view at every width, and the posts on the first screen', () => {
    for (let width = 320; width <= 3440; width += 20) {
      const scene = christmasFeedScene(width);
      const sledge = scene.pictureHeight * (262 / 290) - scene.above; // where the sledge ends
      assert.ok(scene.contentTop >= sledge, `${width}: the content covers the sledge`);
      assert.ok(scene.contentTop <= Math.min(540, Math.max(345, width * 0.71)), `${width}: the content starts at ${scene.contentTop}`);
      assert.ok(scene.height <= scene.pictureHeight - scene.above + 1, `${width}: nothing to show under the picture`);
      assert.ok(scene.softEnds || scene.valleyWidth >= width, `${width}: a hard edge beside the picture`);
    }
    assert.equal(christmasFeedScene(390).contentTop, 276);
  });

  it('moves on the Feed only, without JavaScript, and never when the learner asks for less motion', () => {
    const scene = read('src/components/atmosphere/christmas-scene.web.tsx');
    assert.match(scene, /const lively = usePathname\(\) === '\/';/);
    assert.match(scene, /\{lively && !glass \? <div data-xmas="lights" \/> : null\}\s*\{lively \? <Snow \/> : null\}/);
    assert.match(scene, /@media \(prefers-reduced-motion: reduce\)\{\[data-xmas="snow"\],\[data-xmas="lights"\]\{display:none\}\}/);
    assert.match(scene, /const still = reducedMotion \|\| refused;/);
    for (const [, body] of scene.matchAll(/@keyframes \w+\{((?:[^{}]*\{[^{}]*(?:\$\{[^}]*\}[^{}]*)*\})+)\}/g)) {
      for (const [, property] of body.matchAll(/[{;]([a-z-]+):/g)) assert.ok(['transform', 'opacity'].includes(property), `an endless animation of ${property}`);
    }
    // Only the Feed asks for the film.
    assert.match(read('src/app/index.tsx'), /\{christmas \? <ChristmasFeedScene \/> : null\}/);
  });

  it('words on a lesson page read well over the brightest parts of its scenery', () => {
    // Measured on the finished pictures, as a lesson page shows them: 99 parts in 100 are darker than these.
    const brightest = { 'the sky, phone': '#495882', 'the sky, laptop': '#1f698d', 'the firs, phone': '#43598e', 'the firs, laptop': '#264896' };
    for (const experience of ['originate', 'originals']) {
      const colors = themeColorsFor(experience, 'dark', 'christmas', 'legacy');
      for (const [part, color] of Object.entries(brightest)) {
        assert.ok(contrastRatio(colors.text, color) >= 4.5, `${experience}: text over ${part}`);
        assert.ok(contrastRatio(colors.textSecondary, color) >= 4.5, `${experience}: small text over ${part}`);
        assert.ok(contrastRatio(colors.textTertiary, color) >= 3, `${experience}: faint text over ${part}`);
      }
    }
  });

  it('highlighted cards are a clear blue, not gold mixed into grey, and their words read well', () => {
    const colors = themeColorsFor('originate', 'dark', 'christmas', 'legacy');
    for (const token of ['primarySubtle', 'accentSubtle', 'infoSubtle', 'warningSubtle', 'navActiveSubtle']) assert.equal(colors[token], CHRISTMAS_THEME.highlight, token);
    for (const token of ['text', 'textSecondary', 'primaryText', 'accentText']) assert.ok(contrastRatio(colors[token], CHRISTMAS_THEME.highlight) >= 4.5, token);
    // Every other theme keeps the tint of its own accent.
    for (const theme of LEGACY_STYLE_THEMES) if (theme.id !== 'christmas') assert.equal(theme.highlight, undefined, theme.id);
  });
});
