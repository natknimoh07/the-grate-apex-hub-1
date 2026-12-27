// An opened picture that can be zoomed (web, so the Android app too): two fingers to pinch,
// one to move it while zoomed, double tap; with a mouse the wheel, dragging and double click;
// a trackpad pinch; or the − and + buttons on every device. The browser's own page pinch is
// not relied on: it did not work inside the pop-up (owner, 2026-12-27).
// Rules: data/zoom-rules.ts. The installed native app shows the picture as it is.
import { type ReactNode, useEffect, useRef, useState } from 'react';
import { Platform, StyleSheet, View } from 'react-native';

import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { webStyle } from '@/components/ui/web';
import { Type, type ThemeColors } from '@/constants/theme';
import { held, MAX_ZOOM, moved, UNZOOMED, type Zoom } from '@/data/zoom-rules';
import { useThemedStyles } from '@/hooks/use-theme';

const DOUBLE_TAP_MS = 300;
const DOUBLE_TAP_ZOOM = 2.5;

const touchScreen = () => typeof window !== 'undefined' && window.matchMedia?.('(pointer: coarse)').matches;

export function ZoomPane({ children, minHeight, picture = true }: { children: ReactNode; /** Room to zoom into, for a wide, short picture. */ minHeight?: number; /**
   * A picture on its own. Off for a diagram, where a tap picks a pin (so no double tap) and the
   * plain wheel scrolls the pop-up until the diagram is zoomed.
   */ picture?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const frameRef = useRef<View>(null);
  const contentRef = useRef<View>(null);
  const zoom = useRef<Zoom>(UNZOOMED);
  const [scale, setScale] = useState(1);
  const api = useRef<(next: Zoom) => void>(() => undefined);
  const web = Platform.OS === 'web';

  useEffect(() => {
    const frame = frameRef.current as unknown as HTMLElement | null;
    const content = contentRef.current as unknown as HTMLElement | null;
    if (!web || !frame?.addEventListener || !content) return;
    const apply = (next: Zoom) => {
      const value = held(next, { width: content.offsetWidth, height: content.offsetHeight }, { width: frame.offsetWidth, height: frame.offsetHeight });
      zoom.current = value;
      content.style.transform = value.scale === 1 ? '' : `translate(${value.x}px, ${value.y}px) scale(${value.scale})`;
      // Whole picture: one finger still scrolls the pop-up. Zoomed: one finger moves the picture.
      frame.style.touchAction = value.scale === 1 ? 'pan-y' : 'none';
      frame.style.cursor = value.scale === 1 ? '' : 'grab';
      setScale(value.scale);
    };
    api.current = apply;
    apply(zoom.current);

    // A finger or the mouse, measured from the frame's centre. (The app's zoom setting scales the page, so both are divided by it.)
    const at = (touch: { clientX: number; clientY: number }) => {
      const box = frame.getBoundingClientRect();
      const ratio = frame.offsetWidth ? box.width / frame.offsetWidth : 1;
      return { x: (touch.clientX - box.left - box.width / 2) / ratio, y: (touch.clientY - box.top - box.height / 2) / ratio };
    };
    const read = (touches: TouchList) => {
      const a = at(touches[0]);
      if (touches.length < 2) return { x: a.x, y: a.y, apart: 0 };
      const b = at(touches[1]);
      return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, apart: Math.hypot(a.x - b.x, a.y - b.y) };
    };
    const toggle = (point: { x: number; y: number }) => apply(zoom.current.scale > 1 ? UNZOOMED : moved(UNZOOMED, point, point, DOUBLE_TAP_ZOOM));
    const zoomAt = (point: { x: number; y: number }, factor: number) => apply(moved(zoom.current, point, point, factor));

    // Mouse wheel, and a trackpad pinch (which browsers send as a wheel with Ctrl held).
    const onWheel = (event: WheelEvent) => {
      const pinch = event.ctrlKey || event.metaKey;
      if (!pinch && !picture && zoom.current.scale === 1) return;
      // Whole picture and scrolling out: let the pop-up scroll.
      if (!pinch && zoom.current.scale === 1 && event.deltaY > 0) return;
      event.preventDefault();
      const delta = event.deltaMode === 1 ? event.deltaY * 16 : event.deltaY;
      zoomAt(at(event), Math.exp(-Math.max(-60, Math.min(60, delta)) * (pinch ? 0.01 : 0.004)));
    };
    // Safari on a Mac reports a trackpad pinch as "gesture" events instead.
    let gesture = 1;
    const onGestureStart = (event: Event) => { event.preventDefault(); gesture = 1; };
    const onGestureChange = (event: Event) => {
      const { scale: now, clientX, clientY } = event as Event & { scale: number; clientX: number; clientY: number };
      event.preventDefault();
      // On an iPad the fingers are already handled as touches.
      if (!touchScreen() && now > 0) zoomAt(at({ clientX, clientY }), now / gesture);
      gesture = now;
    };
    // Dragging with the mouse moves a zoomed picture; the click that ends a drag is not a click on a pin.
    let mouse: { x: number; y: number } | null = null;
    let dragged = false;
    const onMouseDown = (event: MouseEvent) => {
      dragged = false;
      if (event.button !== 0 || zoom.current.scale === 1) return;
      event.preventDefault();
      mouse = at(event);
    };
    const onMouseMove = (event: MouseEvent) => {
      if (!mouse) return;
      const now = at(event);
      if (!dragged && Math.hypot(now.x - mouse.x, now.y - mouse.y) < 4) return;
      dragged = true;
      apply(moved(zoom.current, mouse, now, 1));
      mouse = now;
    };
    const onMouseUp = () => { mouse = null; };
    const onClick = (event: MouseEvent) => {
      if (!dragged) return;
      dragged = false;
      event.stopPropagation();
      event.preventDefault();
    };
    const onDoubleClick = (event: MouseEvent) => {
      if (picture && !touchScreen()) toggle(at(event));
    };
    // The picture itself must not be picked up and dragged away by the browser.
    const onDragStart = (event: Event) => event.preventDefault();

    let last: ReturnType<typeof read> | null = null;
    type Tap = { x: number; y: number; at: number };
    let tap: Tap | null = null;
    let lastTap: Tap | null = null;
    const onStart = (event: TouchEvent) => {
      last = read(event.touches);
      tap = event.touches.length === 1 ? { x: last.x, y: last.y, at: event.timeStamp } : null;
      if (event.touches.length > 1 && event.cancelable) event.preventDefault();
    };
    const onMove = (event: TouchEvent) => {
      if (!last) return;
      const now = read(event.touches);
      if (tap && Math.hypot(now.x - tap.x, now.y - tap.y) > 10) tap = null;
      const pinching = event.touches.length > 1;
      if (pinching || zoom.current.scale > 1) {
        if (event.cancelable) event.preventDefault();
        apply(moved(zoom.current, last, now, pinching && last.apart ? now.apart / last.apart : 1));
      }
      last = now;
    };
    const onEnd = (event: TouchEvent) => {
      // A finger lifted: carry on from the ones still down, without a jump.
      last = event.touches.length ? read(event.touches) : null;
      if (event.touches.length || !tap || event.type === 'touchcancel' || !picture) return;
      if (lastTap && tap.at - lastTap.at < DOUBLE_TAP_MS && Math.hypot(tap.x - lastTap.x, tap.y - lastTap.y) < 40) {
        if (event.cancelable) event.preventDefault();
        toggle(tap);
        lastTap = null;
      } else lastTap = tap;
    };
    frame.addEventListener('touchstart', onStart, { passive: false });
    frame.addEventListener('touchmove', onMove, { passive: false });
    frame.addEventListener('touchend', onEnd, { passive: false });
    frame.addEventListener('touchcancel', onEnd);
    const mouseEvents = [['wheel', onWheel], ['gesturestart', onGestureStart], ['gesturechange', onGestureChange], ['mousedown', onMouseDown], ['dblclick', onDoubleClick], ['dragstart', onDragStart]] as [string, EventListener][];
    for (const [name, listener] of mouseEvents) frame.addEventListener(name, listener, { passive: false });
    frame.addEventListener('click', onClick, true);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);
    return () => {
      for (const [name, listener] of mouseEvents) frame.removeEventListener(name, listener);
      frame.removeEventListener('click', onClick, true);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      frame.removeEventListener('touchstart', onStart);
      frame.removeEventListener('touchmove', onMove);
      frame.removeEventListener('touchend', onEnd);
      frame.removeEventListener('touchcancel', onEnd);
    };
  }, [web, picture]);

  if (!web) return <>{children}</>;
  const step = (factor: number) => api.current(moved(zoom.current, { x: 0, y: 0 }, { x: 0, y: 0 }, factor));
  return (
    <View style={styles.pane}>
      <View ref={frameRef} style={[styles.frame, webStyle({ touchAction: 'pan-y' }), minHeight ? { minHeight } : null]}>
        <View ref={contentRef} style={styles.content}>{children}</View>
      </View>
      <View style={styles.row}>
        <Button label="−" accessibilityLabel="Zoom out" size="sm" variant="secondary" disabled={scale <= 1} onPress={() => step(1 / 1.5)} />
        <Button label="+" accessibilityLabel="Zoom in" size="sm" variant="secondary" disabled={scale >= MAX_ZOOM} onPress={() => step(1.5)} />
        {scale > 1 ? <Button label="Whole picture" size="sm" variant="ghost" onPress={() => api.current(UNZOOMED)} /> : null}
        <Text style={styles.hint}>{touchScreen() ? 'Pinch to zoom' : picture ? 'Scroll to zoom, drag to move' : 'Ctrl + scroll to zoom, drag to move'}</Text>
      </View>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    pane: { alignSelf: 'stretch', gap: 6 },
    frame: { overflow: 'hidden', justifyContent: 'center' },
    content: { alignSelf: 'stretch' },
    row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8 },
    hint: { ...Type.caption, color: colors.textSecondary },
  });
}
