// "Find anything" (data/find-rules.ts), the parts of Study and Explore, the Settings groups, the time
// picker (data/time-picks.ts) and the topic filter (data/topic-filter.ts).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import test from 'node:test';

import { FIXED_ITEMS, findItems, nearlySame, SUGGESTED_IDS } from '../src/data/find-rules.ts';
import { SETTINGS_GROUPS, SETTINGS_SECTIONS } from '../src/data/settings-sections.ts';
import { TIME_CHOICES, timePicks } from '../src/data/time-picks.ts';
import { countByStatus, filterTopics } from '../src/data/topic-filter.ts';

const read = (path) => fs.readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const lesson = (id, title, detail = 'Anatomy') => ({ id, kind: 'lesson', title, detail, href: `/learn/hb-lesson?lesson=${id}`, icon: 'lesson' });
const LIST = [lesson('a', 'Brachial plexus'), lesson('b', 'The heart', 'Anatomy · Thorax'), lesson('c', 'Heart sounds', 'Physiology'), ...FIXED_ITEMS];
const first = (query) => findItems(LIST, query)[0]?.title;

test('search finds by the start of a word, by other words, and past a small spelling slip', () => {
  assert.equal(first('brach'), 'Brachial plexus');
  assert.equal(first('plexsu'), 'Brachial plexus');
  assert.equal(first('dark mode'), 'Themes');
  assert.equal(first('past papers'), 'Apex High Yield');
  assert.equal(first('whatsapp'), 'Team and contact');
  assert.deepEqual(findItems(LIST, 'heart sou').map((item) => item.id), ['c']);
  assert.deepEqual(findItems(LIST, '   '), []);
  assert.deepEqual(findItems(LIST, 'zzzz'), []);
  assert.ok(findItems(LIST, 'a', 5).length <= 5);
});

test('a slip is one letter, never more', () => {
  assert.ok(nearlySame('anatomy', 'anatmy') && nearlySame('anatomy', 'anatoym') && nearlySame('anatomy', 'anatony'));
  assert.ok(!nearlySame('anatomy', 'anemia') && !nearlySame('renal', 'rectum'));
});

test('every fixed result is unique and opens a page that exists', () => {
  assert.equal(new Set(FIXED_ITEMS.map((item) => item.id)).size, FIXED_ITEMS.length);
  for (const id of SUGGESTED_IDS) assert.ok(FIXED_ITEMS.some((item) => item.id === id), id);
  for (const item of FIXED_ITEMS) {
    const path = item.href.split('?')[0].replace(/^\//, '') || 'index';
    assert.ok(fs.existsSync(new URL(`../src/app/${path}.tsx`, import.meta.url)) || fs.existsSync(new URL(`../src/app/${path}/index.tsx`, import.meta.url)), item.href);
  }
});

test('links to a part of a page name a part that page has', () => {
  const parts = {
    '/learn': [...read('src/app/learn/index.tsx').match(/STUDY_PARTS = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]),
    '/explore': [...read('src/app/explore.tsx').match(/EXPLORE_PARTS = \[([^\]]+)\]/)[1].matchAll(/'([^']+)'/g)].map((m) => m[1]),
  };
  for (const item of FIXED_ITEMS) {
    const [path, query] = item.href.split('?');
    const part = new URLSearchParams(query).get('part');
    if (part) assert.ok(parts[path].includes(part), item.href);
  }
});

test('every Settings section is drawn once, in its own group', () => {
  const page = read('src/app/settings.tsx');
  const drawn = [...page.matchAll(/<SettingsSection id="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(drawn, SETTINGS_SECTIONS.map((section) => section.id));
  assert.deepEqual([...page.matchAll(/<SettingsGroup title="([^"]+)"/g)].map((match) => match[1]), SETTINGS_GROUPS.map((group) => group.title));
});

test('Study keeps every section, courses first and then the Question of the Day', () => {
  const page = read('src/app/learn/index.tsx');
  const hub = page.slice(page.indexOf('const studyHub'), page.indexOf('const browsePanel'));
  const order = ['<LegacyCourseList', '{qotd}', '<ExamCountdownCard', '<DailyQuestCard', '{tileGroups.map', '<LearningWeekCard', '<RankProgressCard', '<PersonalGoalsCard', '{reviewCalendar}'].map((piece) => hub.indexOf(piece));
  assert.ok(order.every((at, index) => at > 0 && (index === 0 || at > order[index - 1])), String(order));
});

test('the time picker always has something to start, and never a tile that cannot be used', () => {
  const ids = [...read('src/app/learn/index.tsx').matchAll(/ids: \[([^\]]*)\]/g)].flatMap((match) => [...match[1].matchAll(/'([a-z-]+)'/g)].map((id) => id[1]));
  const newLearner = ids.map((id) => ({ id, disabled: ['daily', 'review', 'weakest', 'sprint', 'pairs'].includes(id) }));
  for (const { value } of TIME_CHOICES) {
    const picks = timePicks(value, newLearner);
    assert.equal(picks.length, 2, value);
    assert.ok(picks.every((tile) => !tile.disabled));
  }
});

test('topics are counted and narrowed by status and name, started ones first', () => {
  const rows = [['Skull', 'not-started'], ['Thorax', 'completed'], ['Upper limb', 'in-progress'], ['Lower limb', 'mastered']].map(([title, status]) => ({ status, topic: { title } }));
  assert.deepEqual(countByStatus(rows), { all: 4, 'in-progress': 1, done: 2, 'not-started': 1 });
  assert.deepEqual(filterTopics(rows, 'all', '').map((row) => row.topic.title), ['Upper limb', 'Thorax', 'Lower limb', 'Skull']);
  assert.deepEqual(filterTopics(rows, 'done', 'limb').map((row) => row.topic.title), ['Lower limb']);
});

test('the search is in the app shell and stays out of quizzes and exams', () => {
  assert.match(read('src/app/_layout.tsx'), /<QuickFind \/>/);
  assert.match(read('src/components/quick-find.tsx'), /!hidesBottomBar\(segments\)/);
});
