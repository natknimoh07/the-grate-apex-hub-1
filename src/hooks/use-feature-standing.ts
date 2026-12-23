import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useMemo, useState } from 'react';

import { syncedValue } from '@/data/account-sync';
import { useChatListPrefs } from '@/data/chat-list-prefs';
import { useExamDate } from '@/data/exam-plan';
import { backfillCounts, combinedCounts, rankFeatures, useFeatureUseTotals } from '@/data/feature-use';
import { focusTotals, loadFocusLog } from '@/data/focus';
import { useLearning } from '@/data/learning/use-learning';
import { useStampShortcuts } from '@/data/stamp-shortcuts';
import { useStarredCountIfLoaded } from '@/data/starred-questions';
import { useSeenStories } from '@/data/story-views';

const FLASHCARDS_KEY = 'grateapex_flashcards';

/** Focus sessions and scheduled flashcards, read once. */
function useOlderUse() {
  const [value, setValue] = useState({ focusSessions: 0, focusMinutes: 0, flashcards: 0, ready: false });
  useEffect(() => {
    let live = true;
    void (async () => {
      const log = await loadFocusLog().catch(() => null);
      const focusSessions = log ? Object.values(log.sessions ?? {}).reduce((sum, n) => sum + (Number(n) || 0), 0) : 0;
      const focusMinutes = log ? focusTotals(log, Date.now()).total : 0;
      const local = await AsyncStorage.getItem(FLASHCARDS_KEY).then((raw) => (raw ? (JSON.parse(raw) as Record<string, unknown>) : {})).catch(() => ({}));
      const remote = (await syncedValue<Record<string, unknown>>('flashcards').catch(() => undefined)) ?? {};
      const flashcards = new Set([...Object.keys(local), ...Object.keys(remote)]).size;
      if (live) setValue({ focusSessions, focusMinutes, flashcards, ready: true });
    })();
    return () => { live = false; };
  }, []);
  return value;
}

/**
 * Which features this learner uses and which they never have: the tally, with older use filled in from
 * the app's own records (data/feature-use-rules.ts). Shared by Apex Wrapped and the card shown when the
 * app opens. No extra database reads.
 */
export function useFeatureStanding() {
  const { progress, quizzes } = useLearning();
  const { totals, tally, ready } = useFeatureUseTotals();
  const older = useOlderUse();
  const starred = useStarredCountIfLoaded();
  const seenStories = useSeenStories();
  const chatList = useChatListPrefs();
  const stumpShortcuts = useStampShortcuts();
  const examDate = useExamDate();
  const battles = useMemo(() => progress.awardedKeys.filter((key) => key.startsWith('quiz:battle-room:')).length, [progress.awardedKeys]);

  const ranked = useMemo(() => {
    const backfill = backfillCounts({
      quizzes,
      awardKeys: progress.awardedKeys,
      lessonsCompleted: progress.lessonsCompleted,
      battles,
      focusSessions: older.focusSessions,
      flashcards: older.flashcards,
      signs: {
        starred,
        storiesSeen: seenStories.size,
        chatIds: [...chatList.pinned, ...chatList.archived, ...Object.keys(chatList.muted)],
        stumpShortcuts: stumpShortcuts.length,
        examDateSet: Boolean(examDate.date),
      },
    });
    return rankFeatures(combinedCounts(totals, backfill));
  }, [quizzes, progress.awardedKeys, progress.lessonsCompleted, battles, older, starred, seenStories, chatList, stumpShortcuts, examDate.date, totals]);

  return { ranked, battles, older, tally, tallySince: tally.since ?? null, ready: ready && older.ready };
}
