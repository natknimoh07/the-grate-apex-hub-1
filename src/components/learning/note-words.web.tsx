import { createElement, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { ListenButtons } from '@/components/learning/listen-buttons';
import { elevation, type ThemeColors } from '@/constants/theme';
import type { Rich } from '@/data/note-format';
import { ORIGINATE_SANS } from '@/data/originate-type';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { addNoteFonts, drawNote, noteLook, selectionIn } from '@/lib/note-dom';
import { canReadAloud } from '@/lib/read-aloud';

const WIDTH = 210;

/** A note's words to read. Selecting some shows Listen under them, on phones too. */
export function NoteWords({ rich, lines }: { rich: Rich; lines?: number }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const page = useRef<HTMLDivElement | null>(null);
  const frame = useRef<View>(null);
  const box = useRef<View>(null);
  const [offer, setOffer] = useState<{ start: number; end: number; left: number; top: number } | null>(null);
  useLayoutEffect(() => {
    addNoteFonts();
    if (page.current) drawNote(page.current, rich, noteLook(colors));
  }, [rich, colors]);

  useEffect(() => {
    const root = page.current;
    if (!root || !canReadAloud()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const look = () => {
      if ((box.current as unknown as HTMLElement | null)?.contains(document.activeElement)) return;
      const place = selectionIn(root);
      if (!place || place.start === place.end) { setOffer(null); return; }
      const outer = frame.current as unknown as HTMLElement;
      const around = outer.getBoundingClientRect();
      const zoom = around.width / outer.offsetWidth || 1;
      const gap = window.matchMedia('(pointer: coarse)').matches ? 26 : 8;
      const middle = (place.box.left + place.box.width / 2 - around.left) / zoom;
      const bottom = Math.min(place.box.bottom, around.bottom);
      setOffer({ start: place.start, end: place.end, left: Math.max(0, Math.min(around.width / zoom - WIDTH, middle - WIDTH / 2)), top: (bottom - around.top) / zoom + gap });
    };
    const soon = () => { clearTimeout(timer); timer = setTimeout(look, 200); };
    document.addEventListener('selectionchange', soon);
    return () => { clearTimeout(timer); document.removeEventListener('selectionchange', soon); };
  }, []);

  const open = offer !== null;
  useEffect(() => {
    const node = box.current as unknown as HTMLElement | null;
    if (!open || !node) return;
    const keep = (event: Event) => event.preventDefault();
    node.addEventListener('mousedown', keep);
    return () => node.removeEventListener('mousedown', keep);
  }, [open]);

  return (
    <View ref={frame} style={[styles.frame, open && styles.above]}>
      {createElement('div', {
        ref: page,
        style: {
          fontFamily: ORIGINATE_SANS, fontSize: 15, lineHeight: 1.53, color: colors.text, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', userSelect: 'text', WebkitUserSelect: 'text',
          ...(lines ? { display: '-webkit-box', WebkitBoxOrient: 'vertical', WebkitLineClamp: lines, overflow: 'hidden' } : {}),
        },
      })}
      {offer ? (
        <View ref={box} style={[styles.offer, { left: offer.left, top: offer.top }]}>
          <ListenButtons text={rich.text.slice(offer.start, offer.end)} />
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    frame: { position: 'relative' },
    above: { zIndex: 20 },
    offer: { position: 'absolute', width: WIDTH, padding: 6, borderRadius: 14, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surfaceElevated, zIndex: 30, ...elevation(colors, 2) },
  });
