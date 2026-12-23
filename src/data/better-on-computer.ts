import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';

// What works on a phone but is easier on a computer (owner, 2026-12-23). Each one is told once
// where it is used (components/learning/computer-tip.tsx), until the learner closes it on this
// device, and all of them are listed in Explore → App guide. Only list what the app really does
// differently on a wide screen (the study games are made for phones, so they are not here).

export const BETTER_ON_COMPUTER = {
  simulations: { title: 'Physiology simulations', body: 'The picture is larger and stays beside the questions, its labels are easier to read, and the organs open in 3D.' },
  atlas: { title: '3D anatomy atlas', body: 'There is more room for the body, and a mouse makes it easier to turn, zoom and pick small structures.' },
  diagrams: { title: 'Lecture diagrams', body: 'Diagrams are larger, so close pins and small labels are easier to tell apart.' },
  drills: { title: 'Anatomy drills and Spotter', body: 'The 3D models and diagrams are larger, so small nerves, vessels and joints are easier to see and pick. A picture with small parts says so.' },
  lessons: { title: 'Reading lessons', body: 'Ask AI opens beside the text, pictures sit next to what they explain, and wide tables fit without scrolling sideways.' },
} as const;

export type ComputerTipId = keyof typeof BETTER_ON_COMPUTER;

/** Windows narrower than this get the phone layout, so the tip is worth showing. */
export const COMPUTER_WIDTH = 860;

const KEY = 'grateapex_computer_tips';
// null until the device copy is read, so a closed tip never flashes up.
let closed: ComputerTipId[] | null = null;
let loading = false;
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((listener) => listener());

function subscribe(listener: () => void) {
  listeners.add(listener);
  if (!loading) {
    loading = true;
    void AsyncStorage.getItem(KEY)
      .then((saved) => {
        const ids: unknown = saved ? JSON.parse(saved) : [];
        closed = Array.isArray(ids) ? ids.filter((id): id is ComputerTipId => id in BETTER_ON_COMPUTER) : [];
      })
      .catch(() => { closed = []; })
      .finally(emit);
  }
  return () => { listeners.delete(listener); };
}

export function useComputerTipOpen(id: ComputerTipId) {
  const ids = useSyncExternalStore(subscribe, () => closed, () => null);
  return ids !== null && !ids.includes(id);
}

export function closeComputerTip(id: ComputerTipId) {
  closed = [...new Set([...(closed ?? []), id])];
  emit();
  void AsyncStorage.setItem(KEY, JSON.stringify(closed)).catch(() => undefined);
}
