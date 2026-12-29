// Likes on the team's short videos (server/reel-likes.mjs): how many, and whether one is mine.
import { useCallback, useEffect, useRef, useState } from 'react';

import { serverFeed } from '@/data/feed-home';

export type ReelLikes = { count: number; mine: boolean };

/** Kept until the app is closed, so a video that comes round again is not asked for again. */
const known = new Map<string, ReelLikes>();

/** `want`: the video is on screen or next, and someone is signed in. */
export function useReelLikes(video: string, want: boolean) {
  const [likes, setLikes] = useState<ReelLikes | null>(known.get(video) ?? null);
  const [problem, setProblem] = useState(false);
  const busy = useRef(false);

  useEffect(() => {
    if (!want || known.has(video)) return;
    let live = true;
    serverFeed<ReelLikes>('reel-likes', { video }).then((next) => {
      if (busy.current) return; // a like given meanwhile knows better
      known.set(video, next);
      if (live) setLikes(next);
    }).catch(() => undefined); // no number then; liking still works
    return () => { live = false; };
  }, [video, want]);

  const like = useCallback(async (on: boolean) => {
    if (busy.current) return;
    busy.current = true;
    const before = likes;
    setProblem(false);
    setLikes({ mine: on, count: Math.max(0, (before?.count ?? 0) + (before?.mine === on ? 0 : on ? 1 : -1)) });
    try {
      const next = await serverFeed<ReelLikes>('reel-like', { video, on });
      known.set(video, next);
      setLikes(next);
    } catch {
      setLikes(before);
      setProblem(true);
    } finally {
      busy.current = false;
    }
  }, [likes, video]);

  return { likes, problem, like };
}
