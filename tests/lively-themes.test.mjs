// Plain or Lively themes (owner, 2026-12-25): the same colours either way; Lively adds a moving scene to the Feed.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, it } from 'node:test';

const { isReadingPage, LIVELY_SCENES, livelyArt, livelyFeedPlace, livelyScene } = await import('@/data/lively-themes');
const { THEME_CATALOG } = await import('@/data/theme-catalog');
const { composite, contrastRatio } = await import('@/data/contrast');
const { withAlpha } = await import('@/data/experience-style');
const { pageBackdrops, themeColorsFor } = await import('@/data/theme-colors');
const { LIVELY_CARD_TIMES, livelyCardWanted } = await import('@/data/feature-card-rules');

const at = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(at(path), 'utf8');
const scenes = Object.values(LIVELY_SCENES);
const size = (art) => statSync(at(`public${art}`)).size;

// Measured on the finished page pictures (phone, laptop): the part that is hardest to read over,
// the brightest half in a hundred on dark themes and the darkest on light ones.
const HARDEST = {
  'apex-summit': ['#3941a3', '#3b41a3'],
  'obsidian': ['#323233', '#313233'],
  'rosewood': ['#443434', '#443434'],
  'violet': ['#402f53', '#482361'],
  'emerald': ['#2f3b35', '#2f3b34'],
  'apex-night': ['#283376', '#273377'],
  'daylight': ['#d9e9ff', '#d9e9ff'],
  'blossom': ['#ffdde7', '#ffdcea'],
  'charcoal': ['#2f2d22', '#2f2d21'],
  'blackout': ['#3c2b19', '#0e2258'],
  'matcha': ['#c4e49a', '#bfe596'],
  'gold': ['#2c2a19', '#2c2a19'],
  'cyberpunk': ['#30364b', '#44313d'],
  'desert': ['#fed394', '#ffd1a3'],
  'retro': ['#2b353c', '#3a3322'],
  'lavender': ['#fcd6f1', '#ffd4f6'],
  'rainbow': ['#9075ec', '#9175eb'],
  'parchment': ['#f6ecdc', '#f6ecdc'],
  'aurora': ['#173b3b', '#173a3b'],
  'valentine': ['#5f283a', '#5f283b'],
  'new-year': ['#3a3235', '#293738'],
  'independence': ['#2c4924', '#2c4924'],
  'easter': ['#fde9de', '#ffe9d6'],
  'eid-al-fitr': ['#333c34', '#3a3b28'],
  'eid-al-adha': ['#3d3331', '#42322b'],
};

describe('lively themes', () => {
  it('every theme has a scene but the plain ones, Christmas (its own) and MSA (on hold)', () => {
    const without = THEME_CATALOG.filter((entry) => !livelyScene(entry.family, entry.id)).map((entry) => entry.key).sort();
    assert.deepEqual(without, ['legacy:brat', 'legacy:christmas', 'legacy:msa', 'newer:classicdark', 'newer:dark', 'newer:light', 'newer:system']);
    const keys = new Set(THEME_CATALOG.map((entry) => entry.key));
    for (const key of Object.keys(LIVELY_SCENES)) assert.ok(keys.has(key), key);
    assert.equal(new Set(scenes.map((scene) => scene.art)).size, scenes.length);
  });

  it('has every picture it names, and none left over', () => {
    const files = scenes.flatMap((scene) => Object.values(livelyArt(scene)));
    for (const art of files) assert.ok(existsSync(at(`public${art}`)), `${art} is missing`);
    assert.deepEqual(readdirSync(at('public/images/lively/')).map((name) => `/images/lively/${name}`).sort(), files.sort());
    const rule = JSON.parse(read('vercel.json')).headers.find((item) => item.source === '/images/lively/(.*)');
    assert.match(rule?.headers.find((header) => header.key === 'Cache-Control')?.value ?? '', /max-age=31536000/);
  });

  it('is light on data: under 1.2 MB for a phone, and small previews in Settings', () => {
    for (const scene of scenes) {
      const art = livelyArt(scene);
      assert.ok(size(art.film) + size(art.phone) < 1_200_000, `${scene.art}: ${Math.round((size(art.film) + size(art.phone)) / 1000)} KB`);
      assert.ok(size(art.preview) < 20_000, `${scene.art}: a preview of ${size(art.preview)} bytes`);
      assert.ok(size(art.page) < 40_000 && size(art.pageWide) < 60_000, `${scene.art}: the page pictures`);
    }
  });

  it('keeps the posts on the first screen at every width', () => {
    for (const scene of scenes) {
      for (let width = 320; width <= 3440; width += 20) {
        const place = livelyFeedPlace(width, scene.spareSky);
        assert.ok(place.contentTop <= Math.min(620, Math.max(345, width * 0.71)), `${scene.art} ${width}: the content starts at ${place.contentTop}`);
        assert.ok(place.contentTop < place.height && place.height <= place.pictureHeight - place.above + 1, `${scene.art} ${width}`);
        assert.ok(place.softEnds || place.pictureWidth >= width, `${scene.art} ${width}: a hard edge beside the picture`);
      }
    }
  });

  it('words on every page read well over its faint drawing, in every theme', () => {
    const css = read('src/components/atmosphere/lively-scene.web.tsx');
    const glass = Number(css.match(/\[data-lively-page\]\[data-glass\]\{opacity:([\d.]+)\}/)[1]);
    for (const [key, scene] of Object.entries(LIVELY_SCENES)) {
      const [family, id] = key.split(':');
      const look = [family === 'newer' ? id : 'dark', family === 'legacy' ? id : 'dark', family];
      for (const experience of ['originate', 'originals']) {
        const colors = themeColorsFor(experience, ...look);
        const page = pageBackdrops(experience, ...look);
        if (experience === 'originals' && scene.notOnLegacyPages) continue;
        // The hardest spot was measured for this theme's own kind of words, light or dark: the same in both looks.
        const light = (of) => contrastRatio(of.text, '#000000') > contrastRatio(of.text, '#ffffff');
        assert.equal(light(colors), light(themeColorsFor('originate', ...look)), key);
        for (const spot of HARDEST[scene.art]) for (const [token, least] of [['text', 4.5], ['textSecondary', 4.5], ['textTertiary', 3], ['primaryText', 3]]) {
          for (const back of page) {
            const seen = experience === 'originals' ? composite(withAlpha(spot, glass), back) : spot;
            // Where a theme's own page is already at its limit, the drawing may take at most a twentieth more.
            const need = Math.min(least, contrastRatio(colors[token], back) * 0.95);
            assert.ok(contrastRatio(colors[token], seen) >= need, `${key}, ${experience}: ${token} ${contrastRatio(colors[token], seen).toFixed(2)} of ${need.toFixed(2)}`);
          }
        }
      }
    }
  });

  it('is fainter still where the learner reads or answers, and Plain has none of it', () => {
    for (const path of ['/learn/lesson', '/learn/quiz', '/learn/hb-lesson', '/games/golden-hour', '/live', '/social/message']) assert.equal(isReadingPage(path), true, path);
    for (const path of ['/', '/learn', '/explore', '/social', '/you', '/settings', '/games']) assert.equal(isReadingPage(path), false, path);
    assert.match(read('src/components/atmosphere/atmosphere.tsx'), /lively \? <LivelyPage scene=\{lively\} \/>/);
    assert.match(read('src/components/experience/legacy-background.tsx'), /scene \? <LivelyPage scene=\{scene\} glass \/>/);
    assert.match(read('src/components/atmosphere/use-lively-theme.ts'), /return lively \? livelyScene\(/);
  });

  it('moves on the Feed only, and never when the learner asks for less motion', () => {
    const scene = read('src/components/atmosphere/lively-scene.web.tsx');
    assert.match(scene, /const still = reducedMotion \|\| film\.refused;/);
    assert.match(scene, /@media \(prefers-reduced-motion: reduce\)\{\[data-lively-drift\]\{display:none\}\}/);
    for (const [, body] of scene.matchAll(/@keyframes \w+\{((?:[^{}]*\{[^{}]*\})+)\}/g)) {
      for (const [, property] of body.matchAll(/[{;]([a-z-]+):/g)) assert.ok(['transform', 'opacity'].includes(property), `an endless animation of ${property}`);
    }
    assert.match(read('src/app/index.tsx'), /\{lively \? <LivelyFeedScene scene=\{lively\} \/> : null\}/);
  });

  it('starts on Plain, and the choice follows the account', () => {
    const settings = read('src/data/settings.ts');
    assert.match(settings, /livelyThemes: false,/);
    assert.match(settings, /lively_themes: settings\.livelyThemes,/);
    assert.equal(settings.match(/typeof data\.lively_themes === 'boolean'/g).length, 2);
  });

  it('the invitation card stops once answered, or after a few openings', () => {
    assert.equal(livelyCardWanted(null), true);
    assert.equal(livelyCardWanted('1'), true);
    assert.equal(livelyCardWanted(String(LIVELY_CARD_TIMES)), false);
    assert.equal(livelyCardWanted('answered'), false);
    assert.match(read('src/components/launch-card.tsx'), /freshLink\('\/settings\?section=themes'\)/);
  });
});
