// The bell's "@ama shared a new post" entries (owner, 2026-12-27). They come from the feed the app has
// already loaded, so they cost no Firebase reads. The alert that arrives when the app is closed is sent
// by the server (api/_post-alerts.mjs).
import type { Href } from 'expo-router';
import { useMemo, useSyncExternalStore } from 'react';

import type { CommunityPost } from '@/data/community';
import type { AppNotification } from '@/data/notifications';
import { newPostEntries } from '@/data/post-notification-rules';

type Loaded = { uid: string | null; posts: readonly CommunityPost[] };
let loaded: Loaded = { uid: null, posts: [] };
const listeners = new Set<() => void>();

/** Called with each load of the main feed (listCommunityFeed). */
export function noteFeedPosts(uid: string | null, posts: readonly CommunityPost[]) {
  loaded = { uid, posts };
  listeners.forEach((listener) => listener());
}

export function usePostNotifications(people: readonly { userId: string; relationship: string }[], uid: string | null, now: number): AppNotification[] {
  const feed = useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => loaded, () => loaded);
  return useMemo(() => {
    if (!uid || feed.uid !== uid) return []; // another account's feed
    const friends = new Set(people.filter((person) => person.relationship === 'friends').map((person) => person.userId));
    return newPostEntries(feed.posts, uid, friends, now).map((item): AppNotification => ({ ...item, group: 'updates', href: '/' as Href, icon: 'comment', tone: 'primary' }));
  }, [feed, people, uid, now]);
}
