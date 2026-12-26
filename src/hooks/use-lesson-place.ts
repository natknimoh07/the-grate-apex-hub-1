// Remembers how far down a lesson page the learner is, and goes back there when the page is opened again
// (data/lesson-place.ts). The page passes `onScrolled` and `onContentHeight` to its Screen.
import { useIsFocused } from 'expo-router';
import { type RefObject, useCallback, useEffect, useRef } from 'react';
import type { ScrollView } from 'react-native';

import { lessonPlace, saveLessonPlace } from '@/data/lesson-place';
import { type LessonPage, type LessonPlace, scrollTarget } from '@/data/lesson-place-rules';

/** The page grows while its pictures and text are drawn; the place is kept to for this long. */
const SETTLE_MS = 2000;

type Options = {
  page: LessonPage;
  lessonId: string | undefined;
  /** The part of the lesson on screen, or null for something with no place to keep (a finished card, Ask AI). */
  spot: { tab: string; section: number } | null;
  read?: number;
  scroll: RefObject<ScrollView | null>;
};

export function useLessonPlace({ page, lessonId, spot, read = 0, scroll }: Options) {
  const focused = useIsFocused();
  const tab = spot?.tab;
  const section = spot?.section ?? 0;
  const height = useRef(0);
  const now = useRef<{ lessonId: string; tab: string; section: number; read: number } | null>(null);
  const shown = useRef(false);
  const returning = useRef<LessonPlace | null>(null);

  const goBack = useCallback(() => {
    if (returning.current && height.current > 0) scroll.current?.scrollTo({ y: scrollTarget(returning.current, height.current), animated: false });
  }, [scroll]);

  useEffect(() => {
    if (!focused || !lessonId || tab === undefined) {
      now.current = null;
      if (!focused) shown.current = false;
      return;
    }
    now.current = { lessonId, tab, section, read };
    const place = lessonPlace(page, lessonId);
    const same = place?.tab === tab && place.section === section;
    if (!shown.current && same) {
      shown.current = true;
      returning.current = place;
      goBack();
      const done = setTimeout(() => { returning.current = null; }, SETTLE_MS);
      return () => { clearTimeout(done); returning.current = null; };
    }
    shown.current = true;
    if (!same) saveLessonPlace(page, lessonId, { tab, section, read, y: 0, height: height.current });
  }, [focused, goBack, lessonId, page, read, section, tab]);

  const onScrolled = useCallback((y: number, contentHeight: number) => {
    height.current = contentHeight;
    const at = now.current;
    if (!at || returning.current) return;
    saveLessonPlace(page, at.lessonId, { tab: at.tab, section: at.section, read: at.read, y: Math.max(0, y), height: contentHeight });
  }, [page]);

  const onContentHeight = useCallback((next: number) => {
    height.current = next;
    goBack();
  }, [goBack]);

  return { onScrolled, onContentHeight };
}
