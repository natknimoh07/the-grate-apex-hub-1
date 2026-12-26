import type { Stroke } from '@/data/lesson-pads-rules';

export type DrawingPadProps = {
  strokes: readonly Stroke[];
  onChange: (strokes: Stroke[]) => void;
  /** The pen: a colour number, or the eraser. */
  tool: number | 'erase';
  /** The colour of each pen number. */
  inks: readonly string[];
  /** The page's height in its own units (width is PAGE_WIDTH). */
  height: number;
  paper: string;
};
