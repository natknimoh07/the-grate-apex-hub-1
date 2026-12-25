// Plain or Lively themes (owner, 2026-12-25): the same colours either way; Lively adds a moving scene to the Feed.
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { describe, it } from 'node:test';

const { LIVELY_SCENES, livelyArt, livelyFeedPlace, livelyScene } = await import('@/data/lively-themes');
const { THEME_CATALOG } = await import('@/data/theme-catalog');
const { LIVELY_CARD_TIMES, livelyCardWanted } = await import('@/data/feature-card-rules');

const at = (path) => new URL(`../${path}`, import.meta.url);
const read = (path) => readFileSync(at(path), 'utf8');
const scenes = Object.values(LIVELY_SCENES);
const size = (art) => statSync(at(`public${art}`)).size;

describe('lively themes', () => {
  it('every theme has a scene but the plain ones, Christmas (its own) and MSA (on hold)', () => {
    const without = THEME_CATALOG.filter((entry) => !livelyScene(entry.family, entry.id)).map((entry) => entry.key).sort();
    assert.deepEqual(without, ['legacy:brat', 'legacy:christmas', 'legacy:msa', 'newer:dark', 'newer:light', 'newer:system']);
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
