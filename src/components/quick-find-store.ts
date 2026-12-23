import { useSyncExternalStore } from 'react';

// Whether "Find anything" is open. Its own small file, so pages can open it without loading it.
let open = false;
const listeners = new Set<() => void>();

export function setFindOpen(next: boolean) {
  if (open === next) return;
  open = next;
  listeners.forEach((listener) => listener());
}

export function useFindOpen() {
  return useSyncExternalStore(
    (listener) => { listeners.add(listener); return () => { listeners.delete(listener); }; },
    () => open,
    () => false,
  );
}
