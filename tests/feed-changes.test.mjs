import assert from 'node:assert/strict';
import { test } from 'node:test';

import { feedAfter, onFeedChange, tellFeeds } from '../src/data/feed-changes.ts';

const post = (id, extra = {}) => ({ id, author_id: 'me', reshared_post_id: null, ...extra });
const made = (value) => ({ kind: 'made', post: value });

test('a new post goes to the top at once, and only once', () => {
  const shown = feedAfter([post('a')], made(post('b')));
  assert.deepEqual(shown.map((item) => item.id), ['b', 'a']);
  assert.equal(feedAfter(shown, made(post('b'))), shown);
});

test('a reshare carries its original, found on the feed or inside another reshare', () => {
  const original = post('o', { author_id: 'friend' });
  const reshare = post('r', { reshared_post_id: 'o' });
  assert.equal(feedAfter([original], made(reshare))[0].reshared_post, original);
  const other = post('x', { author_id: 'friend', reshared_post_id: 'o', reshared_post: original });
  assert.equal(feedAfter([other], made(reshare))[0].reshared_post, original);
  // Without the original it would read "can't be shown": the next load brings it.
  assert.deepEqual(feedAfter([post('a')], made(reshare)).map((item) => item.id), ['a']);
});

test("a profile only takes its owner's posts", () => {
  assert.deepEqual(feedAfter([], made(post('b')), 'friend'), []);
  assert.equal(feedAfter([], made(post('b')), 'me').length, 1);
});

test('a removed post leaves every feed, and closed feeds hear nothing', () => {
  assert.deepEqual(feedAfter([post('a'), post('b')], { kind: 'removed', id: 'a' }).map((item) => item.id), ['b']);
  const heard = [];
  const stop = onFeedChange((change) => heard.push(change.id));
  tellFeeds({ kind: 'removed', id: '1' });
  stop();
  tellFeeds({ kind: 'removed', id: '2' });
  assert.deepEqual(heard, ['1']);
});
