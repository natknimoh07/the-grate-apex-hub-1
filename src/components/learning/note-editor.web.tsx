import { createElement, useCallback, useEffect, useImperativeHandle, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { BAR_WIDTH, FormatBar } from '@/components/learning/format-bar.web';
import type { NoteEditorProps } from '@/components/learning/note-editor-types';
import { Text } from '@/components/ui/text';
import { Radius, type ThemeColors } from '@/constants/theme';
import { applyMarks, type Edit, enter, listItem, type ListKind, type Marks, marksOf, replace, type Rich, toggleList, typedList } from '@/data/note-format';
import { ORIGINATE_SANS } from '@/data/originate-type';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { addNoteFonts, drawNote, noteLook, placeIn, readNote, selectIn, selectionIn } from '@/lib/note-dom';

export const CAN_FORMAT = true;

// The page a note is typed on (owner, 2027-01-02). The words and their formatting are kept in `state`
// (rules: data/note-format.ts), and the page is drawn from it: a key press changes the state first. Only a
// phone or tablet keyboard that builds a word by itself writes in the page, and that is read back.

type Step = Edit & { kind: 'type' | 'other'; at: number };
const KEPT = 200;
/** Typing without a pause is undone together. */
const PAUSE = 1200;
type Bar = { start: number; end: number; left: number; top: number; width: number };

const same = (a: Rich, b: Rich) => a.text === b.text && JSON.stringify(a.spans) === JSON.stringify(b.spans);

export function NoteEditor({ ref, rich, onChange, onHistory, onEscape, height, label, placeholder, maxLength }: NoteEditorProps) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const look = useMemo(() => noteLook(colors), [colors]);
  const page = useRef<HTMLDivElement | null>(null);
  const frame = useRef<View>(null);
  const barBox = useRef<View>(null);
  const state = useRef<Edit>({ rich, start: rich.text.length, end: rich.text.length });
  const past = useRef<Step[]>([]);
  const future = useRef<Edit[]>([]);
  const composing = useRef(false);
  /** Ctrl+B with nothing selected: the next letters. */
  const waiting = useRef<Marks | null>(null);
  const [bar, setBar] = useState<Bar | null>(null);
  const [words, setWords] = useState(rich);
  const latest = useRef({ onChange, onHistory, onEscape, look, maxLength });
  useLayoutEffect(() => { latest.current = { onChange, onHistory, onEscape, look, maxLength }; });

  const show = useCallback((next: Edit, all = false) => {
    const root = page.current;
    state.current = next;
    setWords(next.rich);
    if (!root) return;
    drawNote(root, next.rich, latest.current.look, all);
    if (document.activeElement !== root) return;
    selectIn(root, next.start, next.end);
    // The browser scrolls to the cursor only for changes it makes itself.
    const box = window.getSelection()?.getRangeAt(0).getClientRects()[0] ?? (next.start === next.end ? (window.getSelection()?.anchorNode as HTMLElement | null)?.getBoundingClientRect?.() : undefined);
    const around = root.getBoundingClientRect();
    if (box && box.bottom > around.bottom - 8) root.scrollTop += box.bottom - around.bottom + 16;
    else if (box && box.top < around.top) root.scrollTop -= around.top - box.top + 16;
  }, []);

  const told = useCallback(() => latest.current.onHistory?.(past.current.length > 0, future.current.length > 0), []);

  const change = useCallback((next: Edit, kind: Step['kind'] = 'other', all = false) => {
    const before = state.current;
    if (next.rich.text.length > latest.current.maxLength && next.rich.text.length > before.rich.text.length) return;
    if (same(next.rich, before.rich)) { show(next, all); return; }
    const last = past.current[past.current.length - 1];
    const now = Date.now();
    if (kind === 'type' && last?.kind === 'type' && now - last.at < PAUSE && !future.current.length) last.at = now;
    else past.current = [...past.current.slice(1 - KEPT), { ...before, kind, at: now }];
    future.current = [];
    show(next, all);
    latest.current.onChange(next.rich);
    told();
  }, [show, told]);

  const go = useCallback((back: boolean) => {
    const from = back ? past.current : future.current;
    const to = from.pop();
    if (!to) return;
    const now = state.current;
    if (back) future.current.push(now);
    else past.current.push({ ...now, kind: 'other', at: 0 });
    show({ rich: to.rich, start: to.start, end: to.end });
    latest.current.onChange(to.rich);
    told();
  }, [show, told]);

  const mark = useCallback((marks: Marks) => {
    const { rich: now, start, end } = state.current;
    if (start === end) { waiting.current = { ...waiting.current, ...marks }; return; }
    page.current?.focus({ preventScroll: true });
    change({ rich: applyMarks(now, start, end, marks), start, end });
  }, [change]);
  const flip = useCallback((key: 'b' | 'i' | 'u') => {
    const { rich: now, start, end } = state.current;
    const on = start === end ? { ...marksOf(now, Math.max(0, start - 1), start), ...waiting.current } : marksOf(now, start, end);
    mark({ [key]: on[key] ? undefined : 1 });
  }, [mark]);
  const list = useCallback((kind: ListKind) => {
    const { rich: now, start, end } = state.current;
    page.current?.focus({ preventScroll: true });
    change(toggleList(now, start, end, kind));
  }, [change]);

  useImperativeHandle(ref, () => ({
    focusEnd: () => {
      const root = page.current;
      if (!root) return;
      root.focus({ preventScroll: true });
      const end = state.current.rich.text.length;
      show({ ...state.current, start: end, end });
    },
    blur: () => page.current?.blur(),
    undo: () => go(true),
    redo: () => go(false),
  }), [go, show]);

  // Another note, a friend's note added to this one, or another theme: drawn again.
  useEffect(() => {
    if (same(rich, state.current.rich)) return;
    past.current = [];
    future.current = [];
    show({ rich, start: rich.text.length, end: rich.text.length });
    told();
  }, [rich, show, told]);
  useLayoutEffect(() => { addNoteFonts(); }, []);
  useLayoutEffect(() => { if (page.current) drawNote(page.current, state.current.rich, look); }, [look]);

  useEffect(() => {
    const root = page.current;
    if (!root) return;

    /** Where the browser is about to write; its own answer, since it knows words and accents. */
    const target = (event: InputEvent, back: boolean): { start: number; end: number } => {
      const range = event.getTargetRanges?.()[0];
      if (range) return { start: placeIn(root, range.startContainer, range.startOffset), end: placeIn(root, range.endContainer, range.endOffset) };
      const { start, end } = selectionIn(root) ?? state.current;
      return start === end && back ? { start: Math.max(0, start - 1), end } : { start, end };
    };

    const write = (start: number, end: number, text: string, kind: Step['kind']) => {
      const room = latest.current.maxLength - (state.current.rich.text.length - (end - start));
      const fits = text.replace(/\r\n?/g, '\n').slice(0, Math.max(0, room));
      if (!fits && start === end) return;
      const at = start + fits.length;
      let next = replace(state.current.rich, start, end, fits);
      if (waiting.current && fits) next = applyMarks(next, start, at, waiting.current);
      waiting.current = null;
      const made = fits === ' ' ? typedList(next, at) : null;
      change(made ?? { rich: next, start: at, end: at }, kind);
    };

    const before = (event: InputEvent) => {
      const kind = event.inputType;
      if (!event.cancelable || event.isComposing || kind === 'insertCompositionText') return;
      event.preventDefault();
      const place = selectionIn(root);
      if (place) state.current = { ...state.current, start: place.start, end: place.end };
      const { start, end } = state.current;
      if (kind === 'historyUndo' || kind === 'historyRedo') go(kind === 'historyUndo');
      else if (kind === 'formatBold') flip('b');
      else if (kind === 'formatItalic') flip('i');
      else if (kind === 'formatUnderline') flip('u');
      else if (kind === 'insertParagraph' || kind === 'insertLineBreak') change(enter(state.current.rich, start, end));
      else if (kind.startsWith('delete')) {
        const back = kind.endsWith('Backward');
        const area = target(event, back);
        if (area.start === area.end) return;
        // Backspace just after a bullet or number takes all of it.
        const from = state.current.rich.text.lastIndexOf('\n', area.end - 1) + 1;
        const item = listItem(state.current.rich.text.slice(from));
        if (back && start === end && item && end === from + item.prefix.length) write(from, end, '', 'other');
        else write(area.start, area.end, '', start === end ? 'type' : 'other');
      } else if (kind.startsWith('insert')) {
        const text = event.data ?? event.dataTransfer?.getData('text/plain') ?? '';
        const area = kind === 'insertText' ? { start, end } : target(event, false);
        write(area.start, area.end, text, kind === 'insertText' && !/\s/.test(text) ? 'type' : 'other');
      }
    };
    /** The browser wrote in the page itself: the state follows. */
    const follow = () => {
      if (composing.current) return;
      const next = readNote(root);
      const place = selectionIn(root);
      const at = Math.min(place?.start ?? next.text.length, next.text.length);
      const made = next.text.length > state.current.rich.text.length ? typedList(next, at) : null;
      change(made ?? { rich: next, start: at, end: Math.min(place?.end ?? at, next.text.length) }, 'type', true);
      if (next.text.length > latest.current.maxLength) show(state.current, true);
    };
    const begin = () => { composing.current = true; };
    const finish = () => { composing.current = false; follow(); };
    const keys = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { latest.current.onEscape?.(); return; }
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.isComposing) return;
      const key = event.key.toLowerCase();
      const act = key === 'z' ? () => go(!event.shiftKey) : key === 'y' ? () => go(false) : key === 'b' || key === 'i' || key === 'u' ? () => flip(key) : null;
      if (!act) return;
      event.preventDefault();
      event.stopPropagation();
      const place = selectionIn(root);
      if (place) state.current = { ...state.current, start: place.start, end: place.end };
      act();
    };
    root.addEventListener('beforeinput', before);
    root.addEventListener('input', follow);
    root.addEventListener('compositionstart', begin);
    root.addEventListener('compositionend', finish);
    root.addEventListener('keydown', keys);
    return () => {
      root.removeEventListener('beforeinput', before);
      root.removeEventListener('input', follow);
      root.removeEventListener('compositionstart', begin);
      root.removeEventListener('compositionend', finish);
      root.removeEventListener('keydown', keys);
    };
  }, [change, flip, go, show]);

  // The bar follows the selection.
  useEffect(() => {
    const root = page.current;
    if (!root) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let dragging = false;
    const inBar = (node: EventTarget | null) => Boolean((barBox.current as unknown as HTMLElement | null)?.contains(node as Node | null));
    const lookAt = () => {
      if (inBar(document.activeElement)) return;
      const place = selectionIn(root);
      const chosen = place && state.current.rich.text.slice(place.start, place.end).trim();
      if (!place || !chosen) {
        if (place) { if (place.start !== state.current.start) waiting.current = null; state.current = { ...state.current, start: place.start, end: place.end }; }
        setBar(null);
        return;
      }
      state.current = { ...state.current, start: place.start, end: place.end };
      const outer = frame.current as unknown as HTMLElement;
      const around = outer.getBoundingClientRect();
      // Settings → App zoom scales the page, and what the browser measures with it.
      const zoom = around.width / outer.offsetWidth || 1;
      const room = around.width / zoom;
      const width = Math.min(BAR_WIDTH, room);
      const gap = window.matchMedia('(pointer: coarse)').matches ? 26 : 8;
      const bottom = Math.min(place.box.bottom, around.bottom - 8 * zoom);
      const middle = (place.box.left + place.box.width / 2 - around.left) / zoom;
      setBar({ start: place.start, end: place.end, width, left: Math.max(0, Math.min(room - width, middle - width / 2)), top: (bottom - around.top) / zoom + gap });
    };
    const soon = () => {
      clearTimeout(timer);
      if (!dragging) timer = setTimeout(lookAt, 120);
    };
    const down = (event: PointerEvent) => { if (!inBar(event.target)) dragging = event.pointerType === 'mouse'; };
    const up = () => { dragging = false; soon(); };
    document.addEventListener('selectionchange', soon);
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointerup', up, true);
    document.addEventListener('pointercancel', up, true);
    root.addEventListener('scroll', soon);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('selectionchange', soon);
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointerup', up, true);
      document.removeEventListener('pointercancel', up, true);
      root.removeEventListener('scroll', soon);
    };
  }, []);

  // Pressing the bar must not clear the selection it is about.
  const barOpen = bar !== null;
  useEffect(() => {
    const node = barBox.current as unknown as HTMLElement | null;
    if (!barOpen || !node) return;
    const keep = (event: Event) => event.preventDefault();
    const close = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      event.stopPropagation();
      setBar(null);
      page.current?.focus({ preventScroll: true });
    };
    node.addEventListener('mousedown', keep);
    node.addEventListener('keydown', close);
    // In a panel that scrolls, a bar near the bottom is brought into view.
    node.scrollIntoView?.({ block: 'nearest', behavior: 'smooth' });
    return () => {
      node.removeEventListener('mousedown', keep);
      node.removeEventListener('keydown', close);
    };
  }, [barOpen]);

  const end = bar ? Math.min(bar.end, words.text.length) : 0;
  const line = bar ? words.text.slice(words.text.lastIndexOf('\n', bar.start - 1) + 1) : '';
  return (
    <View ref={frame} style={styles.frame}>
      {words.text ? null : <Text style={styles.placeholder} aria-hidden>{placeholder}</Text>}
      {createElement('div', {
        ref: page,
        contentEditable: true,
        suppressContentEditableWarning: true,
        role: 'textbox',
        'aria-multiline': true,
        'aria-label': label,
        'aria-placeholder': placeholder,
        spellCheck: true,
        style: {
          height, overflowY: 'auto', boxSizing: 'border-box', padding: 12, border: `1px solid ${colors.borderStrong}`, borderRadius: Radius.md, backgroundColor: colors.surfaceSunken, color: colors.text, caretColor: colors.text,
          fontFamily: ORIGINATE_SANS, fontSize: 14.5, lineHeight: 1.5, whiteSpace: 'pre-wrap', overflowWrap: 'anywhere', userSelect: 'text', WebkitUserSelect: 'text', cursor: 'text',
        },
      })}
      {bar ? (
        <View ref={barBox} style={[styles.bar, { left: bar.left, top: bar.top, width: bar.width }]}>
          <FormatBar marks={marksOf(words, bar.start, end)} list={listItem(line)?.kind ?? null} text={words.text.slice(bar.start, end)} dark={look.dark} onMarks={mark} onList={list} />
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    frame: { position: 'relative', zIndex: 5 },
    placeholder: { position: 'absolute', left: 13, top: 13, right: 13, zIndex: 1, pointerEvents: 'none', fontSize: 14.5, lineHeight: 22, color: colors.textTertiary },
    bar: { position: 'absolute', zIndex: 40 },
  });
