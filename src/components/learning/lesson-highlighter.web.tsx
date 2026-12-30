// Highlighting in lessons (owner, 2026-12-30: "when you highlight a text, it gives you the option to
// highlight"). Selecting words shows a Highlight button under them; tapping highlighted words offers to
// remove the colour. The colour is painted by the browser over the page (the CSS Custom Highlight API), so
// the lesson's own text is never changed or rebuilt. A browser without it shows the lesson as before.
import { type ReactNode, useCallback, useEffect, useRef, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { elevation, Radius, type ThemeColors } from '@/constants/theme';
import { addHighlight, findHighlight, highlightAt, MAX_HIGHLIGHT, type Span, trimSpan } from '@/data/highlight-rules';
import { saveHighlights, useHighlights } from '@/data/lesson-highlights';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

const NAME = 'grateapex-mine';
type Registry = Map<string, unknown>;
type HighlightClass = new (...ranges: Range[]) => unknown;
const registry = () => (typeof CSS === 'undefined' ? undefined : (CSS as unknown as { highlights?: Registry }).highlights);
const highlightClass = () => (globalThis as unknown as { Highlight?: HighlightClass }).Highlight;

// Pages stay mounted behind the one on screen, so each lesson on them keeps its own share of the colour.
const painted = new Map<object, Range[]>();
function paint(page: object, ranges: Range[] | null) {
  const Highlight = highlightClass();
  if (!registry() || !Highlight) return;
  if (ranges?.length) painted.set(page, ranges);
  else painted.delete(page);
  registry()!.set(NAME, new Highlight(...[...painted.values()].flat()));
}

function paintIn(colors: ThemeColors) {
  let tag = document.querySelector<HTMLStyleElement>('style[data-grateapex="highlights"]');
  if (!tag) {
    tag = document.createElement('style');
    tag.setAttribute('data-grateapex', 'highlights');
    document.head.appendChild(tag);
  }
  // Every theme's accent is a bright colour, so the words on it are dark in every theme.
  const css = `::highlight(${NAME}){background-color:${colors.accent};color:${colors.apexBackground}}`;
  if (tag.textContent !== css) tag.textContent = css;
}

function textNodes(root: HTMLElement) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes: Text[] = [];
  while (walker.nextNode()) nodes.push(walker.currentNode as unknown as Text);
  return nodes as unknown as globalThis.Text[];
}

const offsetOf = (root: HTMLElement, node: Node, offset: number) => {
  const range = document.createRange();
  range.setStart(root, 0);
  range.setEnd(node, offset);
  return range.toString().length;
};

function rangeOf(nodes: readonly globalThis.Text[], span: Span): Range | null {
  const range = document.createRange();
  let at = 0;
  let started = false;
  for (const node of nodes) {
    const next = at + node.data.length;
    if (!started && span.start < next) {
      range.setStart(node, span.start - at);
      started = true;
    }
    if (started && span.end <= next) {
      range.setEnd(node, span.end - at);
      return range;
    }
    at = next;
  }
  return null;
}

/** The letter under a tap, as a node and a place in it. */
function caretAt(x: number, y: number): { node: Node; offset: number } | null {
  const page = document as unknown as {
    caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null;
    caretRangeFromPoint?: (x: number, y: number) => Range | null;
  };
  const position = page.caretPositionFromPoint?.(x, y);
  if (position) return { node: position.offsetNode, offset: position.offset };
  const range = page.caretRangeFromPoint?.(x, y);
  return range ? { node: range.startContainer, offset: range.startOffset } : null;
}

type Offer = { kind: 'add' | 'remove' | 'long'; span: Span; x: number; y: number };
const OFFER_WIDTH = 190;

export function LessonHighlighter({ lessonId, children }: { lessonId: string; children: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const items = useHighlights(lessonId);
  const frame = useRef<View>(null);
  const content = useRef<View>(null);
  const button = useRef<View>(null);
  const [offer, setOffer] = useState<Offer | null>(null);
  const latest = useRef(items);
  useEffect(() => { latest.current = items; }, [items]);

  useEffect(() => { paintIn(colors); }, [colors]);

  // The colour follows the text: painted again when the highlights change or the page draws other words.
  useEffect(() => {
    const root = content.current as unknown as HTMLElement | null;
    if (!root || !registry()) return;
    let waiting = 0;
    const draw = () => {
      waiting = 0;
      if (!items.length) { paint(root, null); return; }
      const nodes = textNodes(root);
      const text = nodes.map((node) => node.data).join('');
      paint(root, items.flatMap((item) => {
        const span = findHighlight(text, item);
        const range = span && rangeOf(nodes, span);
        return range ? [range] : [];
      }));
    };
    draw();
    const watcher = new MutationObserver(() => { waiting ||= requestAnimationFrame(draw); });
    if (items.length) watcher.observe(root, { childList: true, characterData: true, subtree: true });
    return () => {
      watcher.disconnect();
      cancelAnimationFrame(waiting);
      paint(root, null);
    };
  }, [items]);

  /** Where the button goes: just under the words, inside the lesson's own width. */
  const placeUnder = useCallback((box: DOMRect) => {
    const outer = frame.current as unknown as HTMLElement;
    const around = outer.getBoundingClientRect();
    // Settings → App zoom scales the page, and what the browser measures with it.
    const zoom = around.width / outer.offsetWidth || 1;
    const width = around.width / zoom;
    // Clear of the round handles a phone puts under the selected words.
    const gap = window.matchMedia('(pointer: coarse)').matches ? 26 : 8;
    const bottom = Math.min(box.bottom, window.innerHeight - 150);
    const middle = (box.left + box.width / 2 - around.left) / zoom;
    return { x: Math.max(0, Math.min(width - OFFER_WIDTH, middle - OFFER_WIDTH / 2)), y: (bottom - around.top) / zoom + gap };
  }, []);

  useEffect(() => {
    const root = content.current as unknown as HTMLElement | null;
    if (!root || !registry()) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let dragging = false;
    const onButton = (target: EventTarget | null) => Boolean((button.current as unknown as HTMLElement | null)?.contains(target as Node));

    const look = () => {
      const selection = window.getSelection();
      if (!selection || selection.rangeCount === 0 || selection.isCollapsed) {
        // A tap on highlighted words has no selection: its button stays until the next tap.
        setOffer((current) => (current?.kind === 'remove' ? current : null));
        return;
      }
      const range = selection.getRangeAt(0);
      if (!range.intersectsNode(root)) { setOffer(null); return; }
      const text = root.textContent ?? '';
      const span = trimSpan(text, {
        start: root.contains(range.startContainer) ? offsetOf(root, range.startContainer, range.startOffset) : 0,
        end: root.contains(range.endContainer) ? offsetOf(root, range.endContainer, range.endOffset) : text.length,
      });
      if (!span) { setOffer(null); return; }
      const kind = highlightAt(text, latest.current, span) ? 'remove' : span.end - span.start > MAX_HIGHLIGHT ? 'long' : 'add';
      setOffer({ kind, span, ...placeUnder(range.getBoundingClientRect()) });
    };
    const lookSoon = () => {
      clearTimeout(timer);
      if (!dragging) timer = setTimeout(look, 180);
    };
    const down = (event: PointerEvent) => {
      if (onButton(event.target)) return;
      dragging = event.pointerType === 'mouse';
      setOffer(null);
    };
    const up = () => { dragging = false; lookSoon(); };
    const tap = (event: MouseEvent) => {
      if (!latest.current.length || !(window.getSelection()?.isCollapsed ?? true)) return;
      // Key words, buttons and links keep their own tap.
      if ((event.target as HTMLElement).closest('a,button,[role="button"],[role="link"],input,textarea')) return;
      const caret = caretAt(event.clientX, event.clientY);
      if (!caret || !root.contains(caret.node)) return;
      const at = offsetOf(root, caret.node, caret.offset);
      const nodes = textNodes(root);
      const hit = highlightAt(nodes.map((node) => node.data).join(''), latest.current, { start: at, end: at });
      const span = hit && findHighlight(nodes.map((node) => node.data).join(''), hit);
      const range = span && rangeOf(nodes, span);
      // A tap beside the words can still name the nearest letter, so the finger must be on the colour itself.
      const on = range && [...range.getClientRects()].some((box) => event.clientX >= box.left - 2 && event.clientX <= box.right + 2 && event.clientY >= box.top - 2 && event.clientY <= box.bottom + 2);
      if (range && on) setOffer({ kind: 'remove', span, ...placeUnder(range.getBoundingClientRect()) });
    };
    document.addEventListener('selectionchange', lookSoon);
    document.addEventListener('pointerdown', down, true);
    document.addEventListener('pointerup', up, true);
    document.addEventListener('pointercancel', up, true);
    root.addEventListener('click', tap);
    return () => {
      clearTimeout(timer);
      document.removeEventListener('selectionchange', lookSoon);
      document.removeEventListener('pointerdown', down, true);
      document.removeEventListener('pointerup', up, true);
      document.removeEventListener('pointercancel', up, true);
      root.removeEventListener('click', tap);
    };
  }, [placeUnder]);

  // Pressing the button must not clear the selection it is about.
  useEffect(() => {
    const node = button.current as unknown as HTMLElement | null;
    if (!node) return;
    const keep = (event: Event) => event.preventDefault();
    node.addEventListener('mousedown', keep);
    return () => node.removeEventListener('mousedown', keep);
  }, [offer]);

  function choose() {
    const text = (content.current as unknown as HTMLElement).textContent ?? '';
    if (offer?.kind === 'add') saveHighlights(lessonId, addHighlight(text, items, offer.span));
    if (offer?.kind === 'remove') {
      const hit = highlightAt(text, items, offer.span);
      saveHighlights(lessonId, items.filter((item) => item !== hit));
    }
    window.getSelection()?.removeAllRanges();
    setOffer(null);
  }

  return (
    <View ref={frame} style={styles.frame}>
      <View ref={content}>{children}</View>
      {offer ? (
        <View ref={button} style={[styles.place, { left: offer.x, top: offer.y }]}>
          {offer.kind === 'long' ? (
            <View style={styles.offer}><Text style={styles.label}>Select a shorter part</Text></View>
          ) : (
            <Interactive onPress={choose} accessibilityLabel={offer.kind === 'add' ? 'Highlight the selected text' : 'Remove this highlight'} style={({ hovered }) => [styles.offer, hovered && styles.hover]}>
              <Icon name={offer.kind === 'add' ? 'edit' : 'close'} size={16} color={colors.primaryText} />
              <Text style={styles.label}>{offer.kind === 'add' ? 'Highlight' : 'Remove highlight'}</Text>
            </Interactive>
          )}
        </View>
      ) : null}
    </View>
  );
}

const createStyles = (colors: ThemeColors) =>
  StyleSheet.create({
    frame: { position: 'relative' },
    place: { position: 'absolute', width: OFFER_WIDTH, alignItems: 'center', zIndex: 30 },
    offer: { minHeight: 44, flexDirection: 'row', alignItems: 'center', gap: 8, paddingHorizontal: 16, borderRadius: Radius.pill, borderWidth: 1, borderColor: colors.borderStrong, backgroundColor: colors.surface, ...elevation(colors, 2) },
    hover: { backgroundColor: colors.surfaceMuted },
    label: { fontSize: 14, fontWeight: '700', color: colors.text },
  });
