// Which feed posts the bell shows as "new post" (owner, 2026-12-27). Pure, for tests/post-alerts.test.mjs.
export const POST_BELL_DAYS = 2;
export const POST_BELL_MAX = 10;

type Post = { id: string; author_id: string; author_name?: string | null; body: string; created_at: string; visibility?: 'everyone' | 'friends'; poll?: unknown; stump?: unknown; reshared_post_id?: string | null };

/** The newest posts by other learners: everyone's public ones, and friends' friends-only ones. */
export function newPostEntries(posts: readonly Post[], me: string | null, friends: ReadonlySet<string>, now: number) {
  if (!me) return [];
  const since = now - POST_BELL_DAYS * 86_400_000;
  return posts
    .filter((post) => post.author_id && post.author_id !== me && Date.parse(post.created_at) >= since && (post.visibility !== 'friends' || friends.has(post.author_id)))
    .sort((a, b) => Date.parse(b.created_at) - Date.parse(a.created_at))
    .slice(0, POST_BELL_MAX)
    .map((post) => {
      const who = post.author_name ? `@${post.author_name}` : 'Someone';
      const did = post.poll ? 'posted a poll' : post.stump ? 'shared a question' : post.reshared_post_id ? 'reposted a post' : 'shared a new post';
      return { id: `post:${post.id}`, title: `${who} ${did}`, body: post.body.trim().slice(0, 140) || 'Tap to see it on the feed.', at: Date.parse(post.created_at) };
    });
}
