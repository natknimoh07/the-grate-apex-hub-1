import { useIsFocused } from 'expo-router';
import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

import { isNotesKey } from '@/data/notes-shortcut-rules';

/** Runs `onKey` when N is pressed outside a text box. Only the page on screen answers. */
export function useNotesShortcut(onKey: () => void, enabled = true) {
  const focused = useIsFocused();
  const latest = useRef(onKey);
  useEffect(() => { latest.current = onKey; });
  const on = enabled && focused && Platform.OS === 'web';
  useEffect(() => {
    if (!on) return;
    const listen = (event: KeyboardEvent) => {
      if (!isNotesKey(event, event.target as HTMLElement | null)) return;
      event.preventDefault();
      if (!event.repeat) latest.current();
    };
    window.addEventListener('keydown', listen);
    return () => window.removeEventListener('keydown', listen);
  }, [on]);
}

/** The key to show on the button; nothing without a mouse (a phone or tablet). */
export const notesKeys = (): string | undefined =>
  Platform.OS === 'web' && typeof window !== 'undefined' && window.matchMedia?.('(hover: hover)').matches ? 'N' : undefined;
