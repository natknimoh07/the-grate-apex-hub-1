// Which card the app shows when it is opened (data/feature-card-rules.ts). One card per opening:
// a feature the learner is not using or, about once a week, the offer to turn on notifications.
// Kept on this device; no database reads.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

import { type CardFeature, type CardLog, livelyCardWanted } from '@/data/feature-card-rules';
import type { FeatureId } from '@/data/feature-use-rules';

const LOG_KEY = 'grateapex_feature_cards';
const OFF_KEY = 'grateapex_feature_cards_off';

export type LaunchCard = { kind: 'feature'; feature: CardFeature } | { kind: 'notifications' } | { kind: 'lively' } | null;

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
  if (next && (card?.kind === 'feature' || card?.kind === 'lively')) card = null;
  emit();
  void AsyncStorage.setItem(OFF_KEY, next ? '1' : '0').catch(() => undefined);
}
export function useCardsOff() {
  return useSyncExternalStore((listener) => { void loadCardsOff(); return subscribe(listener); }, () => off, () => false);
}

// ── The invitation to try the lively themes (owner, 2026-12-25) ──────────────
// Shown when the app opens until the learner answers it, at most LIVELY_CARD_TIMES times.
const LIVELY_KEY = 'grateapex_lively_card';

export async function livelyCardDue(uid: string): Promise<boolean> {
  const seen = await AsyncStorage.getItem(`${LIVELY_KEY}:${uid}`).catch(() => null);
  return livelyCardWanted(seen);
}
export async function noteLivelyCardShown(uid: string) {
  const key = `${LIVELY_KEY}:${uid}`;
  const seen = await AsyncStorage.getItem(key).catch(() => null);
  if (livelyCardWanted(seen)) await AsyncStorage.setItem(key, String(Number(seen ?? 0) + 1)).catch(() => undefined);
}
export async function answerLivelyCard(uid: string) {
  await AsyncStorage.setItem(`${LIVELY_KEY}:${uid}`, 'answered').catch(() => undefined);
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
