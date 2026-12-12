// League badges drawn as real stones and metals (data/league-gem-rules.ts).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const { leagueGem, leagueGemSvg, GEM_NAMES } = await import('../src/data/league-gem-rules.ts');
// leagues.ts loads Firebase, so its tier list is read from the source.
const leaguesSource = readFileSync(new URL('../src/data/leagues.ts', import.meta.url), 'utf8');
const LEAGUE_TIERS = [...leaguesSource.match(/export const LEAGUE_TIERS = \[([\s\S]*?)\] as const;/)[1].matchAll(/name: '(\w+)', emoji: '([^']+)'/g)].map(([, name, emoji]) => ({ name, emoji }));

test('every league has a drawn badge that stays inside its square', () => {
  assert.equal(GEM_NAMES.length, LEAGUE_TIERS.length);
  for (let tier = 0; tier < LEAGUE_TIERS.length; tier += 1) {
    const shapes = leagueGem(tier);
    assert.ok(shapes.length >= 5, `tier ${tier} has detail`);
    for (const shape of shapes) {
      assert.match(shape.fill, /^#[0-9A-Fa-f]{6}$/);
      if (shape.kind === 'poly') {
        assert.equal(shape.points.length % 2, 0);
        for (const n of shape.points) assert.ok(Number.isFinite(n) && n >= -2 && n <= 102, `tier ${tier}: ${n}`);
      } else {
        assert.ok(shape.cx - shape.r >= -2 && shape.cx + shape.r <= 102);
      }
    }
  }
});

test('out-of-range leagues are clamped, and the gems look like their stones', () => {
  assert.deepEqual(leagueGem(-3), leagueGem(0));
  assert.deepEqual(leagueGem(42), leagueGem(9));
  assert.deepEqual(leagueGem(Number.NaN), leagueGem(0));
  const green = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return g > r && g > b; };
  const emerald = leagueGem(5).filter((s) => s.fill !== '#FFFFFF');
  assert.ok(emerald.filter((s) => green(s.fill)).length / emerald.length > 0.8, 'emerald is green');
  const red = (hex) => { const [r, g, b] = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16)); return r > g && r > b; };
  const ruby = leagueGem(4).filter((s) => s.fill !== '#FFFFFF');
  assert.ok(ruby.filter((s) => red(s.fill)).length / ruby.length > 0.8, 'ruby is red');
});

test('the SVG text is self-contained, with unique gradient names', () => {
  const svg = leagueGemSvg(7, 120, 'a:b');
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg" width="120" height="120" viewBox="0 0 100 100">/);
  assert.match(svg, /<radialGradient id="abg\d+"/);
  assert.doesNotMatch(svg, /url\(#gem/);
  assert.ok(!/href|script|<image/i.test(svg));
});

test('no league uses a heart any more, and the app draws the gems', () => {
  for (const tier of LEAGUE_TIERS) assert.doesNotMatch(tier.emoji, /[💙❤💚💜🤍🖤]/u, tier.name);
  const card = readFileSync(new URL('../src/components/social/league-card.tsx', import.meta.url), 'utf8');
  const promo = readFileSync(new URL('../src/components/league-promotion.tsx', import.meta.url), 'utf8');
  const wrapped = readFileSync(new URL('../src/app/wrapped.tsx', import.meta.url), 'utf8');
  for (const source of [card, promo, wrapped]) assert.match(source, /<LeagueGem /);
  assert.doesNotMatch(card, /tier\?\.emoji/);
  assert.doesNotMatch(promo, /\{tier\.emoji\}/);
});

test('the gems go live with Apex Wrapped on Dec 16 (previews show them now)', async () => {
  const { gemsLive, GEMS_LIVE_FROM, OLD_LEAGUE_EMOJI } = await import('../src/data/league-gem-rules.ts');
  assert.equal(GEMS_LIVE_FROM, new Date(2026, 11, 16).getTime());
  assert.equal(gemsLive(new Date(2026, 11, 15, 23, 59).getTime()), false);
  assert.equal(gemsLive(new Date(2026, 11, 15).getTime(), true), true);
  assert.equal(gemsLive(new Date(2026, 11, 16).getTime()), true);
  assert.equal(gemsLive(new Date(2027, 5, 1).getTime()), true);
  assert.equal(OLD_LEAGUE_EMOJI.length, 10);
  const component = readFileSync(new URL('../src/components/league-gem.tsx', import.meta.url), 'utf8');
  assert.match(component, /gemsLive\(Date\.now\(\), preview\(\)\)/);
});
