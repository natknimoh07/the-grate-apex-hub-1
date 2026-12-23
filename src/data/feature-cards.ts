// Which card the app shows when it is opened (data/feature-card-rules.ts). One card per opening:
// a feature the learner is not using or, about once a week, the offer to turn on notifications.
// Kept on this device; no database reads.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import type { CardFeature, CardLog } from '@/data/feature-card-rules';
import type { FeatureId } from '@/data/feature-use-rules';

const LOG_KEY = 'grateapex_feature_cards';
const OFF_KEY = 'grateapex_feature_cards_off';

export type LaunchCard = { kind: 'feature'; feature: CardFeature } | { kind: 'notifications' } | null;

let card: LaunchCard = null;
let off = false;
let offLoaded: Promise<void> | null = null;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener); }; };

export function setLaunchCard(next: LaunchCard) {
  card = next;
  emit();
}
export const useLaunchCard = () => useSyncExternalStore(subscribe, () => card, () => null);

export function loadCardsOff(): Promise<void> {
  offLoaded ??= AsyncStorage.getItem(OFF_KEY).then((value) => { off = value === '1'; emit(); }).catch(() => undefined);
  return offLoaded;
}
export const cardsAreOff = () => off;
export function setCardsOff(next: boolean) {
  off = next;
  if (next && card?.kind === 'feature') card = null;
  emit();
  void AsyncStorage.setItem(OFF_KEY, next ? '1' : '0').catch(() => undefined);
}
export function useCardsOff() {
  return useSyncExternalStore((listener) => { void loadCardsOff(); return subscribe(listener); }, () => off, () => false);
}

export async function readCardLog(uid: string): Promise<CardLog> {
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(`${LOG_KEY}:${uid}`)) ?? '{}') as Partial<CardLog>;
    return { shown: saved.shown && typeof saved.shown === 'object' ? saved.shown : {} };
  } catch {
    return { shown: {} };
  }
}
export async function noteCardShown(uid: string, id: FeatureId, at: number) {
  const log = await readCardLog(uid);
  await AsyncStorage.setItem(`${LOG_KEY}:${uid}`, JSON.stringify({ shown: { ...log.shown, [id]: at } })).catch(() => undefined);
}
