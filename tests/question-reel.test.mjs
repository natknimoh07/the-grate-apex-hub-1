// The full-screen questions on the feed and the feed's older pages (owner, 2026-12-28).
import assert from 'node:assert/strict';
import { existsSync, readFileSync, statSync } from 'node:fs';
import test from 'node:test';

import { MIN_ANSWERS, pageInView, pageTops, peopleDue, pickVideo, reelScore, saysSomething, scrollToExplanation, stampQueue, videoDue, withNewestPage, withOlderPage, wrongToReview } from '../src/data/question-reel-rules.ts';
import { contrastRatio, solidApexSurface } from '../src/data/contrast.ts';
import { LEGACY_STYLE_THEMES, legacyThemeColors } from '../src/data/legacy-theme-colors.ts';
import { explainBlocks, isPicked } from '../src/lib/explain-blocks.ts';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8').replace(/\r\n/g, '\n');
const post = (id, author = 'friend', stump = true) => ({ id, author_id: author, stump: stump ? { qid: `q-${id}` } : null });
const ids = (list) => list.map((item) => item.id);

test('the tapped question comes first, then those below it, then those above, without my own', () => {
  const feed = [post('a'), post('text', 'friend', false), post('b'), post('mine', 'me'), post('c')];
  assert.deepEqual(ids(stampQueue(feed, 'b', 'me')), ['b', 'c', 'a']);
  assert.deepEqual(ids(stampQueue(feed, 'a', 'me')), ['a', 'b', 'c']);
});

test('loading the newest page again keeps the older posts, unless there would be a gap', () => {
  const shown = ['d', 'c', 'b', 'a'].map((id) => post(id));
  assert.deepEqual(ids(withNewestPage(shown, [post('e'), post('d')]).posts), ['e', 'd', 'c', 'b', 'a']);
  assert.deepEqual(withNewestPage(shown, [post('g'), post('f')]).kept, false);
  assert.deepEqual(ids(withNewestPage(shown, [post('g'), post('f')]).posts), ['g', 'f']);
  // A post deleted from the newest page goes.
  assert.deepEqual(ids(withNewestPage(shown, [post('d'), post('b')]).posts), ['d', 'b', 'a']);
  assert.deepEqual(ids(withOlderPage(shown, [post('a'), post('z')])), ['d', 'c', 'b', 'a', 'z']);
});

test('after the feed come the questions got wrong and not yet put right, due ones first', () => {
  const record = (questionId, lastCorrect, wrongCount, lastSeenAt) => ({ questionId, lastCorrect, wrongCount, lastSeenAt });
  const records = [record('right', true, 0, 1), record('put-right', true, 4, 1), record('old', false, 1, 1), record('new', false, 1, 9), record('often', false, 3, 9), record('due', false, 1, 5)];
  assert.deepEqual(wrongToReview(records, (id) => id === 'due' || id === 'right'), ['due', 'often', 'old', 'new']);
});

test('the page in view, when an answer has made one taller than the screen', () => {
  const tops = pageTops([900, 600, 0]);
  assert.deepEqual(tops, [0, 900, 1500]);
  assert.equal(pageInView(tops, 300, 600), 0);
  assert.equal(pageInView(tops, 900, 600), 1);
  assert.equal(pageInView(tops, 1500, 600), 2);
});

test('an answer scrolls to the explanation, but never pushes the options off the top', () => {
  assert.equal(scrollToExplanation({ pageTop: 1000, optionsTop: 100, boxBottom: 500, height: 600 }), 1000);
  assert.equal(scrollToExplanation({ pageTop: 1000, optionsTop: 200, boxBottom: 650, height: 600 }), 1062);
  assert.equal(scrollToExplanation({ pageTop: 1000, optionsTop: 100, boxBottom: 1400, height: 600 }), 1088);
});

test('the score: a wrong answer resets the streak and the best one is kept', () => {
  const answers = [true, true, false, true].map((ok, index) => ({ key: String(index), ok, review: index === 3 }));
  assert.deepEqual(reelScore(answers), { done: 4, right: 3, reviews: 1, streak: 1, best: 2 });
  assert.deepEqual(reelScore([]), { done: 0, right: 0, reviews: 0, streak: 0, best: 0 });
});

test('an explanation that only names a slide is not shown', () => {
  for (const empty of ['Slide 24.', 'Slides 3-5', 'slides 3, 4 and 5.', '', null]) assert.equal(saysSomething(empty), false);
  assert.equal(saysSomething('Slide 24. The heart has four chambers.'), true);
});

test('Explain with AI: every option in its own block, even with a colon inside an option', () => {
  const options = ['Ratio 2:1', 'NADPH: an electron donor', 'ATP', 'CoA'];
  const blocks = explainBlocks('✓ NADPH: an electron donor: It gives electrons.\n**✕ ATP:** It gives energy.\n✕ Ratio 2:1: That is a ratio.\nIt is not a molecule.\n✕ CoA: It carries acyl groups.\nMemory tip: P for pay.', options);
  assert.deepEqual(blocks.map((block) => block.kind), ['right', 'wrong', 'wrong', 'wrong', 'tip']);
  assert.equal(blocks[0].option, 'NADPH: an electron donor');
  assert.equal(blocks[0].text, 'It gives electrons.');
  assert.equal(blocks[2].option, 'Ratio 2:1');
  assert.equal(blocks[2].text, 'That is a ratio. It is not a molecule.');
  assert.ok(isPicked(blocks[1].option, 'ATP'));
  assert.equal(isPicked(blocks[1].option, null), false);
  // Anything else is shown as plain text.
  assert.equal(explainBlocks('NADPH is right because it gives electrons.', options), null);
});

test('the AI is asked about every option, by its words and not its letter', () => {
  const server = read('api/ai.mjs');
  assert.match(server, /Write one ✕ line for every option that is not correct/);
  assert.match(server, /Never call an option by a letter or a number/);
  assert.match(server, /item\?\.everyOption === true/);
  assert.match(read('src/components/question-card.tsx'), /everyOption: true/);
});

test('full-screen questions: phones only, no XP, no timed reads, and few answers give no percentages', () => {
  const reel = read('src/components/social/question-reel.tsx');
  assert.doesNotMatch(reel, /submitQuiz|awardXp|addXp|setInterval|onSnapshot/);
  assert.match(reel, /recordAnswer\(item\.question, pick, 'review'\)/);
  assert.equal(MIN_ANSWERS, 5);
  // A tap only picks; the Check answer button marks it.
  assert.match(reel, /<Button label="Check answer" fullWidth onPress=\{onCheck\}/);
  assert.match(reel, /onChoose=\{\(pick\) => setPicked\(/);
  const feed = read('src/components/social/community-posts-feed.tsx');
  assert.match(feed, /!authorId && phone && post\.author_id !==/);
  // Older pages never make "new post" bell entries.
  assert.match(read('src/data/community.ts'), /if \(!after\) noteFeedPosts/);
});

test('suggested friends come after 4 answers, then every 6', () => {
  assert.deepEqual(Array.from({ length: 20 }, (_, answered) => answered).filter(peopleDue), [4, 10, 16]);
});

test('the battle challenge popup is solid in every theme, and the full-screen questions wear the theme', () => {
  for (const theme of LEGACY_STYLE_THEMES) {
    const colors = legacyThemeColors(theme);
    const card = solidApexSurface(colors);
    assert.match(card, /^#[0-9a-f]{6}$/i, theme.id);
    assert.ok(contrastRatio(colors.apexText, card) >= 4.5, `${theme.id}: the words must read on the popup`);
    assert.match(colors.surfaceElevated, /^#[0-9a-f]{6}$/i, theme.id);
    assert.match(colors.apexBackground, /^#[0-9a-f]{6}$/i, theme.id);
  }
  assert.match(read('src/components/social/battle-invite-popup.tsx'), /backgroundColor: solidApexSurface\(colors\)/);
  const reel = read('src/components/social/question-reel.tsx');
  assert.match(reel, /<Atmosphere mood="calm" \/> : <LegacyBackground \/>/);
  assert.doesNotMatch(reel, /'#[0-9A-Fa-f]{6}'|"#[0-9A-Fa-f]{6}"/, 'theme colours only');
});

test('questions that arrive while the last page is showing are not skipped', () => {
  const reel = read('src/components/social/question-reel.tsx');
  // The browser rests on (snaps to) the page it shows, so the last page must be a new one when questions go in above it.
  assert.match(reel, /key=\{`end:\$\{items\.length\}`\}/);
  assert.match(reel, /overflowAnchor: 'none'/);
});

test('a team video comes after 7 answers, then every 6, never at the same time as friends', () => {
  const due = Array.from({ length: 24 }, (_, answered) => answered).filter(videoDue);
  assert.deepEqual(due, [7, 13, 19]);
  assert.ok(due.every((answered) => !peopleDue(answered)));
});

test('videos come at random, each once before any comes again, never the same twice in a row', () => {
  const ids = ['a', 'b', 'c'];
  const orders = new Set();
  for (let run = 0; run < 200; run += 1) {
    let shown = [];
    const seen = [];
    for (let turn = 0; turn < 12; turn += 1) {
      const next = pickVideo(ids, shown);
      shown = next.shown;
      seen.push(next.id);
    }
    for (let at = 0; at < 12; at += 3) assert.deepEqual([...seen.slice(at, at + 3)].sort(), ids);
    seen.forEach((id, at) => assert.notEqual(id, seen[at + 1]));
    orders.add(seen.slice(0, 3).join(''));
  }
  assert.equal(orders.size, 6);
  // A new video comes before the round starts again, and one taken away is forgotten.
  assert.equal(pickVideo(['a', 'b', 'c', 'new'], ['a', 'gone', 'b', 'c']).id, 'new');
  assert.deepEqual(pickVideo(['only'], ['only']), { id: 'only', shown: ['only'] });
  assert.equal(pickVideo([], []), null);
});

test('every team video and its still are in the app, small enough for a phone', async () => {
  const { REEL_VIDEOS, reelVideoStill, reelVideoUrl } = await import('../src/data/reel-videos.ts');
  assert.equal(new Set(REEL_VIDEOS.map((video) => video.id)).size, REEL_VIDEOS.length);
  for (const video of REEL_VIDEOS) {
    const file = new URL(`../public${reelVideoUrl(video)}`, import.meta.url);
    assert.ok(existsSync(file), video.file);
    assert.ok(statSync(file).size < 8e6, `${video.file} is too big: see AGENTS.md`);
    assert.ok(existsSync(new URL(`../public${reelVideoStill(video)}`, import.meta.url)), video.file);
  }
});
