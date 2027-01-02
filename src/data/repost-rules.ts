// Reposts on the feed (components/social/reshared-post.tsx). Pure: no app imports, for tests/reposts.test.mjs.
type Post = { id: string; author_id: string; reshared_post_id?: string | null };

/** The post a repost button shares: a repost of a repost shares its original. */
export const originalId = (post: Post) => post.reshared_post_id ?? post.id;

/** My reposts of this original, from the loaded posts and the one remembered on this device (older versions could make several). */
export const myRepostsOf = (original: string, posts: readonly Post[], me: string | null, remembered: Readonly<Record<string, string>>): string[] =>
  me ? [...new Set([...posts.filter((post) => post.author_id === me && post.reshared_post_id === original).map((post) => post.id), ...(remembered[original] ? [remembered[original]] : [])])] : [];

/** Changes one post wherever it shows: on its own, or as the original inside a repost. */
export const changed = <T extends Post & { reshared_post?: T | null }>(id: string, change: (post: T) => T) => (post: T): T =>
  post.id === id ? change(post) : post.reshared_post?.id === id ? { ...post, reshared_post: change(post.reshared_post) } : post;
