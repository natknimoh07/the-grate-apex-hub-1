import { createElement, useEffect, useRef, useState } from 'react';

import type { DrawingPadProps } from '@/components/learning/drawing-pad-types';
import { eraseAt, PAGE_WIDTH, type Stroke } from '@/data/lesson-pads-rules';

export const CAN_DRAW = true;

// A page to write on with a stylus, a mouse or a finger. Once a stylus has been used, a resting
// palm (touch) draws nothing. Lines are kept as points, so they stay sharp at any size.
export function DrawingPad({ strokes, onChange, tool, inks, height, paper }: DrawingPadProps) {
  const canvas = useRef<HTMLCanvasElement | null>(null);
  const [width, setWidth] = useState(0);
  const drawing = useRef<{ pointer: number; stroke: Stroke | null; left: Stroke[] } | null>(null);
  const penSeen = useRef(false);

  const paint = (list: readonly Stroke[], extra?: Stroke | null) => {
    const element = canvas.current;
    const context = element?.getContext('2d');
    if (!element || !context || !element.width) return;
    const scale = element.width / PAGE_WIDTH;
    context.clearRect(0, 0, element.width, element.height);
    context.lineCap = 'round';
    context.lineJoin = 'round';
    for (const stroke of extra ? [...list, extra] : list) {
      context.strokeStyle = inks[stroke.c] ?? inks[0];
      context.lineWidth = stroke.w * scale;
      context.beginPath();
      context.moveTo(stroke.p[0] * scale, stroke.p[1] * scale);
      if (stroke.p.length === 2) context.lineTo(stroke.p[0] * scale + 0.1, stroke.p[1] * scale);
      for (let i = 2; i < stroke.p.length; i += 2) context.lineTo(stroke.p[i] * scale, stroke.p[i + 1] * scale);
      context.stroke();
    }
  };

  useEffect(() => {
    const element = canvas.current;
    if (!element) return;
    const watch = new ResizeObserver(() => setWidth(element.clientWidth));
    watch.observe(element);
    setWidth(element.clientWidth);
    return () => watch.disconnect();
  }, []);

  useEffect(() => {
    const element = canvas.current;
    if (!element || !width) return;
    const sharp = Math.min(2, window.devicePixelRatio || 1);
    element.width = Math.round(width * sharp);
    element.height = Math.round((width * sharp * height) / PAGE_WIDTH);
    paint(drawing.current?.left ?? strokes, drawing.current?.stroke);
    // eslint-disable-next-line react-hooks/exhaustive-deps -- paint reads the latest props
  }, [width, height, strokes, inks]);

  type Point = { clientX: number; clientY: number; pointerId: number; pointerType: string; button: number; preventDefault: () => void };
  const at = (event: { clientX: number; clientY: number }) => {
    const box = canvas.current!.getBoundingClientRect();
    const scale = PAGE_WIDTH / box.width;
    return [Math.round((event.clientX - box.left) * scale), Math.round((event.clientY - box.top) * scale)] as const;
  };

  const down = (event: Point) => {
    if (event.pointerType === 'pen') penSeen.current = true;
    if (event.pointerType === 'touch' && penSeen.current) return;
    if (drawing.current || event.button > 0) return;
    event.preventDefault();
    canvas.current?.setPointerCapture(event.pointerId);
    const [x, y] = at(event);
    const erasing = tool === 'erase';
    drawing.current = { pointer: event.pointerId, stroke: erasing ? null : { c: tool, w: 4, p: [x, y] }, left: erasing ? eraseAt(strokes, x, y) : [...strokes] };
    paint(drawing.current.left, drawing.current.stroke);
  };
  const move = (event: Point) => {
    const now = drawing.current;
    if (!now || now.pointer !== event.pointerId) return;
    event.preventDefault();
    const [x, y] = at(event);
    if (now.stroke) {
      const p = now.stroke.p;
      if (Math.hypot(x - p[p.length - 2], y - p[p.length - 1]) < 3) return;
      p.push(x, y);
    } else now.left = eraseAt(now.left, x, y);
    paint(now.left, now.stroke);
  };
  const up = (event: Point) => {
    const now = drawing.current;
    if (!now || now.pointer !== event.pointerId) return;
    drawing.current = null;
    if (now.stroke) onChange([...now.left, now.stroke]);
    else if (now.left.length !== strokes.length) onChange(now.left);
  };

  return createElement('canvas', {
    ref: canvas,
    onPointerDown: down,
    onPointerMove: move,
    onPointerUp: up,
    onPointerCancel: up,
    'aria-label': 'Writing page: draw with a stylus, finger or mouse',
    role: 'img',
    style: { width: '100%', aspectRatio: `${PAGE_WIDTH} / ${height}`, display: 'block', touchAction: 'none', cursor: 'crosshair', background: paper },
  });
}
