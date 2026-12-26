// Things that glow to be noticed (Apex High Yield, Question of the Day, Ask AI) each glow for one minute
// from when the learner first sees them, then rest until the app is opened again (owner, 2026-12-26).
// The rules are in data/glow-rules.ts. Kept in memory only: nothing is saved or read.
import { useCallback, useEffect, useRef, useState } from 'react';
import { AppState, Platform, type View } from 'react-native';

import { glowLeft, opensAgain } from '@/data/glow-rules';

const seenAt = new Map<string, number>();
const reopened = new Set<() => void>();
let started = false;
let leftAt = 0;

/** Watches for the learner coming back after a long time away. Called once, when the app opens (_layout.tsx). */
export function startAppGlow() {
  if (started) return;
  started = true;
  AppState.addEventListener('change', (state) => {
    if (state !== 'active') {
      leftAt = leftAt || Date.now();
      return;
    }
    if (opensAgain(leftAt, Date.now())) {
      seenAt.clear();
      reopened.forEach((listener) => listener());
    }
    leftAt = 0;
  });
}

/**
 * `glowing` for the thing called `name`, and `seenRef` for a view of it: its minute starts when that view
 * is first on screen. The same name on a page opened later carries on the same minute.
 */
export function useAppGlow(name: string, active = true): { glowing: boolean; seenRef: (view: View | null) => void } {
  const [glowing, setGlowing] = useState(() => glowLeft(seenAt.get(name), Date.now()) > 0);
  const [round, setRound] = useState(0);
  const view = useRef<View | null>(null);
  const seenRef = useCallback((next: View | null) => { view.current = next; }, []);

  useEffect(() => {
    const again = () => { setGlowing(true); setRound((n) => n + 1); };
    reopened.add(again);
    return () => { reopened.delete(again); };
  }, []);

  useEffect(() => {
    if (!active) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let observer: IntersectionObserver | undefined;
    const seen = () => {
      observer?.disconnect();
      if (!seenAt.has(name)) seenAt.set(name, Date.now());
      clearTimeout(timer);
      timer = setTimeout(() => setGlowing(false), glowLeft(seenAt.get(name), Date.now()));
    };
    const element = view.current as unknown as Element | null;
    if (seenAt.has(name) || Platform.OS !== 'web' || !element || typeof IntersectionObserver === 'undefined') seen();
    else {
      observer = new IntersectionObserver((entries) => { if (entries.some((entry) => entry.isIntersecting)) seen(); }, { threshold: 0.5 });
      observer.observe(element);
    }
    return () => { clearTimeout(timer); observer?.disconnect(); };
  }, [active, name, round]);

  return { glowing, seenRef };
}
