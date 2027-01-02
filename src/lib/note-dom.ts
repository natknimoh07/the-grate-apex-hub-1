// A note's words drawn in the page, and read back from it (web only; used by the editor and the reader).
// One <div> for each line, one <span data-m> for each piece with the same look.
import type { ThemeColors } from '@/constants/theme';
import { luminance } from '@/data/contrast';
import { emphasisColor } from '@/data/emphasis';
import { BASE_SIZE, HIGHLIGHTS, LETTERS, listItem, type Marks, NOTE_FONTS, ON_HIGHLIGHT, pieces, type Rich, type Span, tidy } from '@/data/note-format';

const FACES = [['Notes Book', 'book'], ['Notes Hand', 'hand'], ['Notes Type', 'type']] as const;

/** The note fonts are fetched by the browser only when words use them. */
export function addNoteFonts() {
  if (typeof document === 'undefined' || document.querySelector('style[data-grateapex="note-fonts"]')) return;
  const tag = document.createElement('style');
  tag.setAttribute('data-grateapex', 'note-fonts');
  tag.textContent = FACES.flatMap(([family, file]) => [400, 700].map((weight) => `@font-face{font-family:"${family}";font-weight:${weight};src:url(/fonts/notes-${file}-${weight}-v1.woff2) format("woff2");font-display:swap}`)).join('');
  document.head.appendChild(tag);
}

/** `bold` is the colour bold words also take on dark themes (data/emphasis.ts). */
export type NoteLook = { dark: boolean; bold?: string };

export const noteLook = (colors: ThemeColors): NoteLook => ({ dark: luminance(colors.text) >= 0.4, bold: emphasisColor(colors) });

export function letterColor(marks: Marks, look: NoteLook): string | undefined {
  const letter = marks.c ? LETTERS[marks.c - 1] : undefined;
  // On a highlighter the paper is light in every theme.
  if (marks.h) return letter?.light ?? ON_HIGHLIGHT;
  if (letter) return look.dark ? letter.dark : letter.light;
  return marks.b ? look.bold : undefined;
}

function pieceOf(text: string, marks: Marks, theme: NoteLook): Node {
  if (!Object.keys(marks).length) return document.createTextNode(text);
  const span = document.createElement('span');
  span.dataset.m = JSON.stringify(marks);
  const look = span.style;
  if (marks.b) look.fontWeight = '700';
  if (marks.i) look.fontStyle = 'italic';
  if (marks.u) look.textDecoration = 'underline';
  if (marks.z) look.fontSize = `${marks.z / BASE_SIZE}em`;
  if (marks.f) look.fontFamily = NOTE_FONTS[marks.f].family;
  if (marks.h) look.backgroundColor = HIGHLIGHTS[marks.h - 1].color;
  const color = letterColor(marks, theme);
  if (color) look.color = color;
  span.textContent = text;
  return span;
}

type Line = HTMLDivElement & { drawn?: string };

/** Draws the note. Only lines that changed are touched, unless `all`. */
export function drawNote(root: HTMLElement, rich: Rich, theme: NoteLook, all = false) {
  let from = 0;
  const lines = rich.text.split('\n');
  lines.forEach((text, i) => {
    const parts = pieces(rich, from, from + text.length);
    const key = JSON.stringify([theme, parts.map((part) => [part.text, part.marks])]);
    const old = root.childNodes[i] as Line | undefined;
    if (all || old?.drawn !== key) {
      const line: Line = document.createElement('div');
      line.drawn = key;
      const item = listItem(text);
      if (item) {
        const hang = item.kind === 'bullet' ? '0.85em' : `${0.65 + 0.6 * String(item.n).length}em`;
        line.style.paddingLeft = hang;
        line.style.textIndent = `-${hang}`;
      }
      if (parts.length) for (const part of parts) line.appendChild(pieceOf(part.text, part.marks, theme));
      else line.appendChild(document.createElement('br'));
      if (old) root.replaceChild(line, old);
      else root.appendChild(line);
    }
    from += text.length + 1;
  });
  while (root.childNodes.length > lines.length) root.removeChild(root.lastChild!);
}

const isBlock = (node: Node) => node.nodeName === 'DIV' || node.nodeName === 'P';

/** What is in the page now, after the browser itself changed it (a phone keyboard's suggestions). */
export function readNote(root: HTMLElement): Rich {
  let text = '';
  const spans: Span[] = [];
  let started = false;
  let inLoose = false;
  const walk = (node: Node, marks: Marks) => {
    if (node.nodeType === Node.TEXT_NODE) {
      const words = (node as Text).data.replace(/\n/g, ' ');
      spans.push([text.length, text.length + words.length, marks]);
      text += words;
      return;
    }
    let own = marks;
    const saved = (node as HTMLElement).dataset?.m;
    if (saved) try { own = JSON.parse(saved) as Marks; } catch { /* not ours */ }
    node.childNodes.forEach((child) => walk(child, own));
  };
  root.childNodes.forEach((node) => {
    const block = isBlock(node);
    if (started && (block || !inLoose)) text += '\n';
    inLoose = !block;
    started = true;
    walk(node, {});
  });
  return { text, spans: tidy(text, spans) };
}

const lengthOf = (node: Node) => node.textContent?.length ?? 0;

/** A place in the page as a place in the text. */
export function placeIn(root: HTMLElement, node: Node, offset: number): number {
  const lines = [...root.childNodes];
  const before = (count: number) => lines.slice(0, count).reduce((sum, line) => sum + lengthOf(line) + 1, 0);
  const total = Math.max(0, before(lines.length) - 1);
  if (node === root) return Math.min(total, before(offset));
  const index = lines.findIndex((line) => line.contains(node));
  if (index < 0) return total;
  const range = document.createRange();
  range.setStart(lines[index], 0);
  if (lines[index].nodeType === Node.TEXT_NODE) return before(index) + offset;
  range.setEnd(node, offset);
  return before(index) + range.toString().length;
}

/** A place in the text as a place in the page. */
function pointAt(root: HTMLElement, at: number): { node: Node; offset: number } {
  let left = at;
  for (const line of root.childNodes) {
    const size = lengthOf(line);
    if (left <= size) {
      const walker = document.createTreeWalker(line, NodeFilter.SHOW_TEXT);
      let node = walker.nextNode();
      while (node) {
        if (left <= lengthOf(node)) return { node, offset: left };
        left -= lengthOf(node);
        node = walker.nextNode();
      }
      return { node: line, offset: 0 };
    }
    left -= size + 1;
  }
  return { node: root, offset: root.childNodes.length };
}

export function selectIn(root: HTMLElement, start: number, end: number) {
  const from = pointAt(root, start);
  const to = start === end ? from : pointAt(root, end);
  window.getSelection()?.setBaseAndExtent(from.node, from.offset, to.node, to.offset);
}

/** The selected part of `root`, in places of the text; null when the selection is somewhere else. */
export function selectionIn(root: HTMLElement): { start: number; end: number; box: DOMRect } | null {
  const selection = window.getSelection();
  if (!selection?.rangeCount) return null;
  const range = selection.getRangeAt(0);
  if (!root.contains(range.startContainer) || !root.contains(range.endContainer)) return null;
  return { start: placeIn(root, range.startContainer, range.startOffset), end: placeIn(root, range.endContainer, range.endOffset), box: range.getBoundingClientRect() };
}
