import { type RefObject, useEffect, useMemo, useRef } from 'react';
import { PanResponder, Platform, type View } from 'react-native';
import { type SharedValue, useReducedMotion, withSpring, withTiming } from 'react-native-reanimated';

import { MOTION, SPRING } from '@/constants/motion';
import { closesOnRelease, dragIntent } from '@/lib/sheet-drag';

/** Something inside with its own dragging (a slider, a 3D model, a diagram), or a text box being typed in. */
function hasOwnDrag(node: HTMLElement) {
  return node.matches('input[type="range"], canvas, model-viewer, [role="slider"], textarea:focus, input:focus') || getComputedStyle(node).touchAction === 'none';
}

/**
 * A bottom sheet follows the finger down and closes when let go far enough or fast enough. It works from
 * any part of the sheet; a list inside scrolls as usual and only pulls the sheet once it is at its top.
 * `drag` is how far down it has been pulled.
 */
export function useSheetDrag({ enabled, panel, scrollY, drag, onClose }: {
  enabled: boolean;
  panel: RefObject<View | null>;
  /** How far the sheet's own list is scrolled (phones' apps; the web asks the page itself). */
  scrollY: RefObject<number>;
  drag: SharedValue<number>;
  onClose: () => void;
}) {
  const reduceMotion = useReducedMotion();
  const release = useRef<(pulled: number, speed: number, height: number) => void>(() => undefined);
  const settle = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    release.current = (pulled, speed, height) => {
      const back = () => { drag.set(reduceMotion ? withTiming(0, { duration: MOTION.micro }) : withSpring(0, SPRING.gentle)); };
      if (!closesOnRelease(pulled, speed, height)) return back();
      onClose();
      // Still open a moment later (the sheet is busy saving): come back up.
      settle.current = setTimeout(back, 600);
    };
  });
  // A sheet that did close is gone before then.
  useEffect(() => () => { if (settle.current) clearTimeout(settle.current); }, [enabled]);

  useEffect(() => {
    const node = panel.current as unknown as HTMLElement | null;
    if (Platform.OS !== 'web' || !enabled || !node?.addEventListener) return;
    let start: { x: number; y: number; lists: HTMLElement[] } | null = null;
    let from = 0;
    let pulling = false;
    let last = { y: 0, at: 0, speed: 0 };

    const onStart = (event: TouchEvent) => {
      start = null;
      if (event.touches.length !== 1) { if (pulling) onEnd(); return; }
      const lists: HTMLElement[] = [];
      for (let at = event.target as HTMLElement | null; at && at !== node.parentElement; at = at.parentElement) {
        if (hasOwnDrag(at)) return;
        lists.push(at);
      }
      const { clientX: x, clientY: y } = event.touches[0];
      start = { x, y, lists };
    };
    const onMove = (event: TouchEvent) => {
      if (!start || event.touches.length !== 1) return;
      const { clientX, clientY } = event.touches[0];
      if (!pulling) {
        const intent = dragIntent(clientX - start.x, clientY - start.y, start.lists.every((list) => list.scrollTop <= 0));
        if (intent === 'wait') return;
        // The browser is already scrolling something: it cannot be taken over.
        if (intent === 'leave' || !event.cancelable) { start = null; return; }
        pulling = true;
        from = clientY;
        last = { y: clientY, at: event.timeStamp, speed: 0 };
      }
      event.preventDefault();
      drag.set(Math.max(0, clientY - from));
      const passed = event.timeStamp - last.at;
      if (passed > 0) last = { y: clientY, at: event.timeStamp, speed: (clientY - last.y) / passed };
    };
    const onEnd = (event?: TouchEvent) => {
      if (pulling) {
        // A finger that stopped before letting go is not a flick.
        const speed = event && event.timeStamp - last.at > 80 ? 0 : last.speed;
        release.current(Math.max(0, last.y - from), event?.type === 'touchcancel' ? -1 : speed, node.offsetHeight);
      }
      pulling = false;
      start = null;
    };
    node.addEventListener('touchstart', onStart, { passive: true });
    node.addEventListener('touchmove', onMove, { passive: false });
    node.addEventListener('touchend', onEnd);
    node.addEventListener('touchcancel', onEnd);
    return () => {
      node.removeEventListener('touchstart', onStart);
      node.removeEventListener('touchmove', onMove);
      node.removeEventListener('touchend', onEnd);
      node.removeEventListener('touchcancel', onEnd);
    };
  }, [enabled, panel, drag]);

  // The installed phone app has no page to listen to: the same rules through the system's touches.
  const handlers = useMemo(() => {
    if (Platform.OS === 'web' || !enabled) return {};
    // (The refs are read when a finger moves, not while rendering.)
    // eslint-disable-next-line react-hooks/refs
    return PanResponder.create({
      onMoveShouldSetPanResponderCapture: (_, move) => dragIntent(move.dx, move.dy, scrollY.current <= 0) === 'pull',
      onPanResponderMove: (_, move) => { drag.set(Math.max(0, move.dy)); },
      onPanResponderRelease: (_, move) => release.current(move.dy, move.vy, 500),
      onPanResponderTerminate: () => release.current(0, 0, 500),
    }).panHandlers;
  }, [enabled, drag, scrollY]);
  return handlers;
}
