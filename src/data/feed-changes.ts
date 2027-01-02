// A post made or removed anywhere in the app, told to every feed that is open, so it shows at once
// (owner, 2027-01-02: a reshare or new post only appeared after closing the app and opening it again).
// Pages stay open behind one another, so the Feed never loaded again after a post made from a profile,
// a battle win or a saved memory hook. Pure: tests/feed-changes.test.mjs.
import type { CommunityPost } from '@/data/community';

export type FeedChange = { kind: 'made'; post: CommunityPost } | { kind: 'removed'; id: string };

const listeners = new Set<(change: FeedChange) => void>();

export function onFeedChange(listener: (change: FeedChange) => void) {
  listeners.add(listener);
  return () => { listeners.delete(listener); };
}

export function tellFeeds(change: FeedChange) {
  listeners.forEach((listener) => listener(change));
}

/**
 * The posts a feed shows after `change`. A new post goes on top (on a profile, only that learner's
 * own). A reshare needs its original, which is taken from the posts already shown; without it the
 * feed waits for the next load.
 */
export function feedAfter(shown: CommunityPost[], change: FeedChange, authorId?: string): CommunityPost[] {
  if (change.kind === 'removed') return shown.filter((post) => post.id !== change.id);
  const { post } = change;
  if ((authorId && post.author_id !== authorId) || shown.some((item) => item.id === post.id)) return shown;
  const originalId = post.reshared_post_id;
  if (!originalId) return [post, ...shown];
  const original = shown.find((item) => item.id === originalId) ?? shown.find((item) => item.reshared_post?.id === originalId)?.reshared_post;
  return original ? [{ ...post, reshared_post: original }, ...shown] : shown;
}
