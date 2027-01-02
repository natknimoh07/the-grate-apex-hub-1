// Column widths for the tables in lesson pages (components/learning/legacy-blocks.tsx).
// Until 2026-11-07 every column was 160 px, so on a laptop a two-column table used a
// third of the reading column (owner: "the tables in the lessons for laptops sometimes
// look too narrow"). Now the columns share the width they are given, a column with more
// text getting more of it. Each keeps a minimum, so on a phone a table with many columns
// is wider than the screen and scrolls sideways, as before. Pure, for tests.

/** Below this, a column is too narrow to read. */
export const MIN_COLUMN = 110;
/** Before the page width is known (first frame), each column gets this, as before. */
export const DEFAULT_COLUMN = 160;

/** The width a column needs so that its longest word is not cut in two (13.5 px bold letters and the cell's padding). */
export function wordWidth(cells: readonly string[]): number {
  const longest = Math.max(0, ...cells.flatMap((cell) => cell.split(/[\s\-–/]+/)).map((word) => word.length));
  return Math.min(200, Math.ceil(longest * 8.1) + 21);
}

/** Whether a table of three columns or more is small enough to sit beside a picture: no word cut, and few words in all. */
export function fitsBeside(columns: readonly (readonly string[])[], room = 360): boolean {
  if (columns.length < 3) return true;
  const needed = columns.reduce((sum, cells) => sum + Math.max(MIN_COLUMN, wordWidth(cells)), 0);
  return needed <= room && columns.flat().join(' ').length <= 260;
}

/**
 * `columns`: the plain text of each column's cells (heading first). `available`: the width
 * the table may take. Returns one width per column (whole pixels).
 */
export function tableColumnWidths(columns: readonly (readonly string[])[], available: number, min = MIN_COLUMN): number[] {
  if (columns.length === 0) return [];
  if (!(available > 0)) return columns.map(() => DEFAULT_COLUMN);
  // How much text a column holds: its longest cell and its average cell, so one long
  // note does not take over the table. Kept within limits, so no column starves.
  const weights = columns.map((cells) => {
    const lengths = cells.map((cell) => cell.trim().length).filter((length) => length > 0);
    if (lengths.length === 0) return 6;
    const longest = Math.max(...lengths);
    const average = lengths.reduce((sum, length) => sum + length, 0) / lengths.length;
    return Math.min(80, Math.max(6, (longest + 2 * average) / 3));
  });
  const totalWeight = weights.reduce((sum, weight) => sum + weight, 0);
  const least = columns.map((cells) => Math.max(min, wordWidth(cells)));
  const shares = weights.map((weight, i) => Math.max(least[i], (available * weight) / totalWeight));
  const sum = shares.reduce((total, width) => total + width, 0);
  const floor = least.reduce((total, width) => total + width, 0);
  // No room even for the longest words: every column as narrow as it can be, and the table scrolls sideways.
  if (sum > available && floor > available) return least;
  // The minimum pushed the table over the width: take the excess back from the wider columns.
  if (sum > available && floor <= available) {
    const room = available - floor;
    const above = sum - floor;
    return shares.map((width, i) => Math.floor(least[i] + ((width - least[i]) * room) / above));
  }
  return shares.map((width) => Math.floor(width));
}
