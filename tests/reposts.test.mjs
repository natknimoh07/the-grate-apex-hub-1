// Reposts answered from where they are, and the tick on what I reshared (owner, 2027-01-02).
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';

import { changed, myRepostsOf, originalId } from '../src/data/repost-rules.ts';

const original = { id: 'a', author_id: 'ama', reshared_post_id: null, comments: 1 };
const repost = { id: 'r', author_id: 'me', reshared_post_id: 'a', comments: 0, reshared_post: original };

test('a repost of a repost shares the original', () => {
  assert.equal(originalId(original), 'a');
  assert.equal(originalId(repost), 'a');
});

test('my repost is found on the feed or on this device, never someone else’s', () => {
  assert.deepEqual(myRepostsOf('a', [original, repost], 'me', { a: 'r' }), ['r']);
  assert.deepEqual(myRepostsOf('a', [original, repost], 'kofi', {}), []);
  assert.deepEqual(myRepostsOf('a', [original, repost], 'me', { a: 'old' }), ['r', 'old']);
  assert.deepEqual(myRepostsOf('a', [repost], null, { a: 'old' }), []);
  // Never the original itself, even my own: undoing a reshare must not delete it.
  assert.deepEqual(myRepostsOf('a', [{ ...original, author_id: 'me' }], 'me', {}), []);
});

test('a comment on the original counts on it and inside its reposts, not on the repost', () => {
  const add = changed('a', (post) => ({ ...post, comments: post.comments + 1 }));
  assert.equal(add(original).comments, 2);
  assert.equal(add(repost).comments, 0);
  assert.equal(add(repost).reshared_post.comments, 2);
  assert.equal(add({ id: 'b', author_id: 'x' }).comments, undefined);
});

test('answers and votes given on a repost are saved on the original', () => {
  const card = readFileSync(new URL('../src/components/social/reshared-post.tsx', import.meta.url), 'utf8');
  assert.match(card, /<PostPoll postId=\{original\.id\}/);
  assert.match(card, /<StumpById postId=\{original\.id\}[^>]*authorId=\{original\.author_id\}/);
});
