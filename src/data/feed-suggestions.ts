// The people suggested between the posts in the Feed. Working the list out reads
// many follows and profiles, and the free plan's daily reads are limited, so it
// is only asked for once a learner scrolls down to a row, and the answer is
// then kept on the device for three days (nearly everyone reaches the first row).
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useCallback, useEffect, useRef, useState } from 'react';

import { blockedLearners } from '@/data/community';
import { getFeedRecommendations, sendFriendRequest, type SocialRecommendation, useSocial } from '@/data/social';

const KEEP_MS = 3 * 24 * 60 * 60_000;
const listKey = (uid: string) => `grateapex_feed_suggestions_mixed:${uid}`;
const dismissedKey = (uid: string) => `grateapex_feed_suggestions_hidden:${uid}`;

async function readJson<T>(key: string): Promise<T | null> {
  try {
    const raw = await AsyncStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

async function loadSuggestions(uid: string): Promise<SocialRecommendation[]> {
  const saved = await readJson<{ at: number; people: SocialRecommendation[] }>(listKey(uid));
  if (saved && Date.now() - saved.at < KEEP_MS) return saved.people;
  const people = await getFeedRecommendations();
  await AsyncStorage.setItem(listKey(uid), JSON.stringify({ at: Date.now(), people })).catch(() => undefined);
  return people;
}

export function useFeedSuggestions() {
  const social = useSocial();
  const uid = social.userId;
  const [wanted, setWanted] = useState(false);
  const [people, setPeople] = useState<SocialRecommendation[]>([]);
  const [hidden, setHidden] = useState<readonly string[]>([]);
  const [followed, setFollowed] = useState<readonly string[]>([]);
  const asked = useRef<string | null>(null);

  /** Call when a row comes on screen: the list is loaded then, not before. */
  const want = useCallback(() => setWanted(true), []);

  useEffect(() => {
    if (!wanted || !uid || asked.current === uid) return;
    asked.current = uid;
    void Promise.all([loadSuggestions(uid), readJson<string[]>(dismissedKey(uid)), blockedLearners()])
      .then(([list, gone, blocked]) => {
        setHidden(gone ?? []);
        setPeople(list.filter((person) => !blocked.has(person.userId)));
      })
      .catch(() => { asked.current = null; });
  }, [wanted, uid]);

  const dismiss = useCallback((userId: string) => {
    setHidden((all) => {
      const next = [...all, userId].slice(-200);
      if (uid) void AsyncStorage.setItem(dismissedKey(uid), JSON.stringify(next)).catch(() => undefined);
      return next;
    });
  }, [uid]);

  const follow = useCallback(async (userId: string) => {
    setFollowed((all) => [...all, userId]);
    try { await sendFriendRequest(userId); } catch { setFollowed((all) => all.filter((id) => id !== userId)); }
  }, []);

  // Someone followed elsewhere drops out; someone followed here stays, as "Following".
  const shown = people.filter((person) => {
    if (hidden.includes(person.userId)) return false;
    if (followed.includes(person.userId)) return true;
    const now = social.people.find((item) => item.userId === person.userId)?.relationship;
    return now !== 'friends' && now !== 'outgoing';
  });

  return { people: shown, followed, want, dismiss, follow };
}

export type FeedSuggestions = ReturnType<typeof useFeedSuggestions>;
