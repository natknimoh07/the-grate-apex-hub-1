// Laying a note out on paper (the PDF and printing, lib/note-pages.ts). Pure: the caller measures the words.
import { BASE_SIZE, listItem, type Marks, pieces, type Rich } from '@/data/note-format';

export type Run = { text: string; x: number; width: number; size: number; marks: Marks };
export type Line = { runs: Run[]; height: number; size: number };
type Measure = (text: string, marks: Marks, size: number) => number;

const LINE = 1.5;

/** The note's lines, none wider than `width`. `base` is the size its ordinary letters are printed at. */
export function layNote(note: Rich, width: number, base: number, measure: Measure): Line[] {
  const lines: Line[] = [];
  const sizeOf = (marks: Marks) => ((marks.z ?? BASE_SIZE) / BASE_SIZE) * base;
  let from = 0;
  for (const paragraph of note.text.split('\n')) {
    const end = from + paragraph.length;
    const hang = measure(listItem(paragraph)?.prefix ?? '', {}, base);
    let runs: Run[] = [];
    let x = 0;
    const close = () => {
      const size = Math.max(...runs.map((run) => run.size), runs.length ? 0 : base);
      lines.push({ runs, size, height: size * LINE });
      runs = [];
      x = hang;
    };
    const put = (text: string, marks: Marks) => {
      const size = sizeOf(marks);
      const wide = measure(text, marks, size);
      const last = runs[runs.length - 1];
      if (last && last.marks === marks) { last.text += text; last.width += wide; } else runs.push({ text, x, width: wide, size, marks });
      x += wide;
    };
    // A word can change looks in the middle ("**haem**oglobin"): it still moves to the next line as one.
    const words: { text: string; marks: Marks }[][] = [];
    let open = false;
    for (const piece of pieces(note, from, end)) {
      for (const text of piece.text.match(/\S+|\s+/g) ?? []) {
        const space = !text.trim();
        if (space || !open) words.push([{ text, marks: piece.marks }]);
        else words[words.length - 1].push({ text, marks: piece.marks });
        open = !space;
      }
    }
    for (const word of words) {
      const wide = word.reduce((sum, part) => sum + measure(part.text, part.marks, sizeOf(part.marks)), 0);
      const space = !word[0].text.trim();
      if (x + wide > width && x > hang && !space) close();
      if (space) {
        if (x > hang || !lines.length || runs.length) put(word[0].text, word[0].marks);
      } else if (x + wide <= width) {
        for (const part of word) put(part.text, part.marks);
      } else {
        // Wider than the whole line: cut anywhere.
        for (const part of word) {
          for (const letter of part.text) {
            if (x + measure(letter, part.marks, sizeOf(part.marks)) > width && x > hang) close();
            put(letter, part.marks);
          }
        }
      }
    }
    close();
    from = end + 1;
  }
  return lines;
}

/** Which lines go on which page. */
export function fitLines(heights: readonly number[], firstRoom: number, pageRoom: number): number[][] {
  const pages: number[][] = [[]];
  let room = firstRoom;
  heights.forEach((height, i) => {
    if (height > room && (pages[pages.length - 1].length || pages.length === 1)) {
      pages.push([]);
      room = pageRoom;
    }
    pages[pages.length - 1].push(i);
    room -= height;
  });
  return pages;
}
