// The battle arena and "set up a battle" (owner, 2026-12-30): the steps, the music, and the files they need.
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { test } from 'node:test';

import { ARENA_COLORS, PANEL_SOLID } from '@/data/battle-arena-colors';
import { comboCall, comboPitch, comboSound, heat, LAYER_LEVELS, raceMusic } from '@/data/battle-mood';
import { MODE_OPTIONS } from '@/data/battle-race-rules';
import { battleAgain, nextStep, parseLastSetup, placePerson, placesFor, PLACES, toggleTopic } from '@/data/battle-setup-rules';
import { BATTLE_LAYERS, BATTLE_LOOP, BATTLE_SOUNDS, BATTLE_SOUNDS_FILE } from '@/data/battle-sound-map';

const read = (file) => readFileSync(new URL(`../${file}`, import.meta.url), 'utf8');
const kb = (file) => statSync(new URL(`../public${file}`, import.meta.url)).size / 1024;
const [ama, kofi, esi] = ['ama', 'kofi', 'esi'].map((userId) => ({ userId, name: userId, avatarUrl: null }));

test('choosing people: a place each, a second tap takes them out, a new match type keeps them', () => {
  for (const { value } of MODE_OPTIONS) assert.ok(PLACES[value].length >= 1);
  assert.deepEqual(placePerson([null], ama), [ama]);
  assert.deepEqual(placePerson([ama], kofi), [kofi], 'one on one: another tap changes the opponent');
  assert.deepEqual(placePerson([ama], ama), [null]);
  assert.deepEqual(placePerson([ama, null, null], kofi), [ama, kofi, null]);
  assert.deepEqual(placePerson([ama, kofi, null], ama), [null, kofi, null]);
  assert.deepEqual(placesFor('triple', [ama]), [ama, null]);
  assert.deepEqual(placesFor('tag', [ama]), [null, ama, null], 'an opponent does not turn into a teammate');
  assert.deepEqual(placesFor('duel', [null, kofi, esi]), [kofi]);
  assert.deepEqual([nextStep(false, true), nextStep(true, false), nextStep(true, true)], [1, 2, 3]);
});

test('topics: all of them until one is tapped, and never none', () => {
  assert.deepEqual(toggleTopic(null, 'a', 3), ['a']);
  assert.deepEqual(toggleTopic(['a'], 'b', 3), ['a', 'b']);
  assert.equal(toggleTopic(['a', 'b'], 'c', 3), null, 'every one of them is all topics');
  assert.equal(toggleTopic(['a'], 'a', 3), null);
});

test('same as last time: only a course the learner still has, and only sound settings', () => {
  const last = { courseId: 'hb2-anatomy', courseName: 'Anatomy', topics: ['x'], count: 20, difficulty: 'hard' };
  assert.deepEqual(parseLastSetup(JSON.stringify(last), ['hb2-anatomy']), last);
  assert.equal(parseLastSetup(JSON.stringify(last), ['algebra']), null);
  for (const wrong of [null, '', '{', '[]', JSON.stringify({ ...last, count: 11 }), JSON.stringify({ ...last, difficulty: 'x' }), JSON.stringify({ ...last, topics: [] }), JSON.stringify({ ...last, topics: 'x' })]) assert.equal(parseLastSetup(wrong, ['hb2-anatomy']), null, String(wrong));
});

test('battle again: revenge still open, then the rival, then the latest, each person once', () => {
  const stats = {
    recent: [{ with: 'ama', withName: 'ama' }, { with: 'x', withName: null, against: [{ uid: 'esi', name: 'esi' }, { uid: 'kofi', name: 'kofi' }] }],
    revenge: { kofi: { name: 'kofi', until: 200 }, old: { name: 'old', until: 50 } },
  };
  assert.deepEqual(battleAgain(stats, { uid: 'ama', name: 'ama' }, 100).map((person) => `${person.uid} ${person.why}`), ['kofi revenge', 'ama rival', 'esi again']);
  assert.deepEqual(battleAgain(null, null, 100), []);
});

test('the music builds with the battle, and a combo climbs in tune', () => {
  assert.equal(raceMusic(0, 0, 10), 'race');
  assert.equal(raceMusic(3, 2, 10), 'blaze');
  assert.equal(raceMusic(0, 7, 10), 'blaze', 'the last three questions');
  assert.ok(Object.values(LAYER_LEVELS.off).every((level) => level === 0));
  assert.deepEqual([1, 2, 3, 5, 6, 10].map(comboSound), [null, null, 'combo3', 'combo5', null, 'combo5']);
  const pitches = [0, 1, 2, 3, 4, 5, 6, 20].map(comboPitch);
  assert.ok(pitches.every((pitch, i) => i === 0 || pitch >= pitches[i - 1]) && pitches.at(-1) === 2);
  assert.deepEqual([2, 3, 5, 10, 15].map(comboCall), [null, 'COMBO', 'ON FIRE', 'UNSTOPPABLE', 'LEGENDARY']);
  assert.deepEqual([2, 3, 5].map(heat), [0, 1, 2]);
});

test('every sound, picture and the lettering is there, and light enough for a phone', () => {
  for (const file of Object.values(BATTLE_LAYERS)) assert.ok(kb(file) > 100 && kb(file) < 450, file);
  assert.ok(BATTLE_LOOP.to - BATTLE_LOOP.from > 20);
  assert.ok(kb(BATTLE_SOUNDS_FILE) < 350);
  for (const name of ['right', 'wrong', 'skip', 'combo3', 'combo5', 'tick', 'go', 'ready', 'sudden', 'win', 'lose']) assert.ok(BATTLE_SOUNDS[name], name);
  for (const name of ['arena-tall', 'arena-wide', 'vs', 'cup', ...['bronze', 'silver', 'gold', 'platinum', 'diamond', 'apex'].map((tier) => `tier-${tier}`)]) assert.ok(kb(`/images/battles/${name}-v1.webp`) < 130, name);
  assert.ok(kb('/fonts/arena-display-v1.woff2') < 20);
  assert.match(read('public/fonts/arena-display-LICENSE.txt'), /SIL OPEN FONT LICENSE/i);
  for (const source of ['/images/battles/(.*)', '/audio/battle-(.*)', '/fonts/arena-(.*)']) assert.ok(read('vercel.json').includes(source), source);
});

test('words on the arena are easy to read whatever theme the learner wears', () => {
  const light = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4)).reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);
  const contrast = (a, b) => { const [x, y] = [light(a), light(b)].sort((m, n) => n - m); return (x + 0.05) / (y + 0.05); };
  for (const key of ['text', 'textSecondary', 'textTertiary', 'apexText', 'apexMuted', 'error', 'success']) assert.ok(contrast(ARENA_COLORS[key], PANEL_SOLID) >= 4.5, key);
});

test('the page is reached from everywhere, and hidden from the menus', () => {
  for (const file of ['src/components/app-tabs.web.tsx', 'src/components/app-tabs.tsx']) assert.match(read(file), /name="social\/new-battle" options=\{\{ href: null \}\}/);
  assert.match(read('src/data/battle-start.ts'), /\/social\/new-battle\?t=/);
  assert.match(read('src/components/social/battles-card.tsx'), /router\.replace\(`\/social\/new-battle\?t=/, 'older links to ?battle= still work');
});

test('the Apex Challenge arena keeps its own dark colours in every theme too', () => {
  assert.match(read('src/components/learning/apex-arena.tsx'), /<FixedPalette value=\{ARENA_COLORS\}>/);
  for (const file of ['src/app/learn/apex.tsx', 'src/app/learn/hb-practice.tsx', 'src/components/learning/apex-run.tsx']) assert.match(read(file), /ARENA_COLORS/, file);
});
