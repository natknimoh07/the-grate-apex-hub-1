import { usePathname } from 'expo-router';
import { useEffect, useState } from 'react';

import { StreakCelebrationModal } from '@/components/streak-celebration';
import {
  clearStreakCelebration,
  getPendingStreakCelebration,
  subscribeStreakCelebration,
  type StreakCelebrationData,
} from '@/data/streak-celebration';

// Mounted once in _layout.tsx alongside the other watchers.
// Listens for streak events triggered by progress.ts and shows the modal.
export function StreakCelebrationWatcher() {
  const [data, setData] = useState<StreakCelebrationData | null>(
    () => getPendingStreakCelebration()
  );

  const inGame = usePathname().startsWith('/games/');

  useEffect(() => {
    return subscribeStreakCelebration((next) => setData(next));
  }, []);

  function dismiss() {
    clearStreakCelebration();
    setData(null);
  }

  // Never over a game being played: it waits until the learner leaves the game.
  if (!data || inGame) return null;

  return <StreakCelebrationModal data={data} onDismiss={dismiss} />;
}
