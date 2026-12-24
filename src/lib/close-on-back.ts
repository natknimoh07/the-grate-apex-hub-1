import { useEffect, useRef } from 'react';
import { Platform } from 'react-native';

// The phone's Back button (and the browser's) closes an open pop-up first, as in other apps
// (owner, 2026-12-24). Web only: on Android the system's Modal does this itself.
//
// Opening a pop-up marks the browser's entry for the page and adds the same page on top, so there is
// something for Back to take. Coming down onto a marked entry closes the pop-up; with none open (it was
// closed another way), it carries on to the page before, so Back is never pressed for nothing.
// The added entry keeps the router's id, so the router sees one page throughout
// (like lib/home-underneath.ts, which must load first: see app/_layout.tsx).

const MARK = 'gxPopUp';
type HistoryState = Record<string, unknown> | null;
type Holder = { close: () => void };

const holders: Holder[] = [];
let ignoreNext = false;
const web = Platform.OS === 'web' && typeof window !== 'undefined';
const state = () => window.history.state as HistoryState;

function addEntry() {
  const now = state();
  if (now?.[MARK] === 'top') return;
  window.history.replaceState({ ...now, [MARK]: 'under' }, '', window.location.href);
  window.history.pushState({ ...now, [MARK]: 'top' }, '', window.location.href);
}

if (web) {
  window.addEventListener('popstate', (event) => {
    const under = state()?.[MARK] === 'under';
    if (ignoreNext) {
      ignoreNext = false;
      event.stopImmediatePropagation();
      if (under) window.history.replaceState({ ...state(), [MARK]: undefined }, '', window.location.href);
      return;
    }
    if (!under) {
      // Back went past the pop-up's page (a browser may skip the added entry): nothing stays open over the next one.
      if (state()?.[MARK] !== 'top') [...holders].reverse().forEach((holder) => holder.close());
      return;
    }
    event.stopImmediatePropagation();
    const open = holders[holders.length - 1];
    if (!open) {
      window.history.back();
      return;
    }
    window.history.replaceState({ ...state(), [MARK]: undefined }, '', window.location.href);
    open.close();
    // Another one is open under it, or this one stays (a mock exam asks first): ready for the next Back.
    setTimeout(() => { if (holders.length) addEntry(); }, 350);
  }, true);
}

/** While `open`, Back calls `close` instead of leaving the page. */
export function useCloseOnBack(open: boolean, close: () => void) {
  const latest = useRef(close);
  useEffect(() => { latest.current = close; });
  useEffect(() => {
    if (!open || !web) return;
    const holder: Holder = { close: () => latest.current() };
    holders.push(holder);
    addEntry();
    return () => {
      holders.splice(holders.indexOf(holder), 1);
      // Closed another way: take the added entry off again, unless a new page was opened on top of it.
      setTimeout(() => {
        if (holders.length || ignoreNext || state()?.[MARK] !== 'top') return;
        ignoreNext = true;
        window.history.back();
      }, 400);
    };
  }, [open]);
}
