// What the "set up a battle" page needs besides its own choices: my battle record as Connect last read it
// (so opening the page costs no reads), and the last battle's course and rules, kept on this device.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useEffect, useState, useSyncExternalStore } from 'react';

import { myRaces, type RaceStats } from '@/data/battle-rooms';
import type { LastSetup } from '@/data/battle-setup-rules';

let kept: { uid: string; stats: RaceStats | null } | null = null;
const listeners = new Set<() => void>();
export function keepBattleStats(uid: string, stats: RaceStats | null) {
  kept = { uid, stats };
  listeners.forEach((listener) => listener());
}

/** My battle record. Asked from the server once, and only when Connect has not been opened this visit. */
export function useKeptBattleStats(uid: string): RaceStats | null {
  const now = useSyncExternalStore((listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; }, () => kept, () => null);
  const known = now?.uid === uid;
  useEffect(() => {
    if (!uid || known) return;
    void myRaces().then((reply) => keepBattleStats(uid, reply.stats)).catch(() => undefined);
  }, [uid, known]);
  return known ? now.stats : null;
}

const KEY = 'grateapex_battle_setup';
export const saveLastSetup = (last: LastSetup) => void AsyncStorage.setItem(KEY, JSON.stringify(last)).catch(() => undefined);
export function useSavedSetup(): string | null {
  const [saved, setSaved] = useState<string | null>(null);
  useEffect(() => { void AsyncStorage.getItem(KEY).then(setSaved).catch(() => undefined); }, []);
  return saved;
}
