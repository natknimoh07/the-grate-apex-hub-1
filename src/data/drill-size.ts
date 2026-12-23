// How many questions an anatomy drill asks (owner, 2026-12-23): the learner's last choice, kept on this device
// and shared by the drills page and every topic page.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { DRILL_SIZE, DRILL_SIZES } from '@/data/exam-practice-rules';

const KEY = 'grateapex_drill_size';
const listeners = new Set<() => void>();
let size: number = DRILL_SIZE;
let loaded = false;

const tell = () => listeners.forEach((listener) => listener());

export const drillSize = () => size;

export function subscribeDrillSize(listener: () => void) {
  listeners.add(listener);
  if (!loaded) {
    loaded = true;
    void AsyncStorage.getItem(KEY)
      .then((saved) => {
        if (saved === null || !(DRILL_SIZES as readonly number[]).includes(Number(saved))) return;
        size = Number(saved);
        tell();
      })
      .catch(() => undefined);
  }
  return () => void listeners.delete(listener);
}

export function setDrillSize(value: number) {
  size = value;
  loaded = true;
  tell();
  void AsyncStorage.setItem(KEY, String(value)).catch(() => undefined);
}
