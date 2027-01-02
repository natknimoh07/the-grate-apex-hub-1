// Review notes outside the app (owner, 2027-01-02: "download and print your review notes", "share the notes
// outside the platform"). The pages are drawn here, so the PDF, the print and the shared file are the same.
import { Platform, Share } from 'react-native';

import { type Pad, PAGE_WIDTH, richOf, type Stroke } from '@/data/lesson-pads-rules';
import { HIGHLIGHTS, type Marks, NOTE_FONTS, trimRich } from '@/data/note-format';
import { fitLines, layNote, type Line } from '@/data/note-pages-rules';
import { ORIGINATE_SANS } from '@/data/originate-type';
import { SHARE_TAGLINE } from '@/data/share-card-rules';
import { jpegPdf, type PageImage } from '@/lib/jpeg-pdf';
import { LIVE_SITE, LIVE_SITE_LABEL } from '@/lib/live-site';
import { addNoteFonts, letterColor } from '@/lib/note-dom';

const BRAND = 'GrAte Apex Hub';
// A4 at 150 dots an inch is sharp on paper and light to send; drawn at SHARP times that.
const W = 1240;
const H = 1754;
const SHARP = 1.5;
const EDGE = 110;
const INNER = W - EDGE * 2;
const TOP = 250;
const BOTTOM = H - 130;
const BASE = 27;
const INK = '#14193A';
const MUTED = '#5B6385';
const PAPER = { dark: false };
const PENS = [INK, '#1242C4', '#C41E2A', '#0F7034'];

export const canMakePages = () => Platform.OS === 'web' && typeof document !== 'undefined';

const fontOf = (marks: Marks, size: number) => `${marks.i ? 'italic ' : ''}${marks.b ? 700 : 400} ${size}px ${NOTE_FONTS[marks.f ?? 0].family || ORIGINATE_SANS}`;

function picture(src: string): Promise<HTMLImageElement | null> {
  return new Promise((resolve) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => resolve(null);
    image.src = src;
  });
}

async function fontsFor(pads: readonly Pad[]) {
  addNoteFonts();
  const used = new Set(['400 20px "IBM Plex Sans"', '700 20px "IBM Plex Sans"']);
  for (const pad of pads) for (const [, , marks] of pad.spans ?? []) used.add(fontOf(marks, 20));
  await Promise.race([Promise.all([...used].map((font) => document.fonts.load(font).catch(() => []))), new Promise((resolve) => setTimeout(resolve, 4000))]);
}

type Sheet = { canvas: HTMLCanvasElement; ctx: CanvasRenderingContext2D };

function drawLine(ctx: CanvasRenderingContext2D, line: Line, top: number) {
  const base = top + line.height * 0.72;
  for (const run of line.runs) {
    if (run.marks.h) {
      ctx.fillStyle = HIGHLIGHTS[run.marks.h - 1].color;
      ctx.fillRect(EDGE + run.x, base - run.size * 0.95, run.width, run.size * 1.25);
    }
  }
  for (const run of line.runs) {
    ctx.fillStyle = letterColor(run.marks, PAPER) ?? INK;
    ctx.font = fontOf(run.marks, run.size);
    ctx.fillText(run.text, EDGE + run.x, base);
    if (run.marks.u) ctx.fillRect(EDGE + run.x, base + run.size * 0.12, run.width, Math.max(1.5, run.size * 0.06));
  }
}

function drawInk(ctx: CanvasRenderingContext2D, strokes: readonly Stroke[], top: number, from: number, to: number) {
  const scale = INNER / PAGE_WIDTH;
  ctx.save();
  ctx.beginPath();
  ctx.rect(EDGE, top, INNER, (to - from) * scale);
  ctx.clip();
  ctx.translate(EDGE, top - from * scale);
  ctx.scale(scale, scale);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  for (const { c, w, p } of strokes) {
    ctx.strokeStyle = PENS[c] ?? INK;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(p[0], p[1]);
    if (p.length === 2) ctx.lineTo(p[0] + 0.1, p[1]);
    for (let i = 2; i < p.length; i += 2) ctx.lineTo(p[i], p[i + 1]);
    ctx.stroke();
  }
  ctx.restore();
}

/** Every page of these notes, as pictures. Each lesson starts on a new page. */
async function makePages(pads: readonly Pad[]): Promise<PageImage[]> {
  await fontsFor(pads);
  const logo = await picture('/icons/grateapex-192-v3.png');
  const out: PageImage[] = [];
  let sheet: Sheet | null = null;
  const finish = async () => {
    if (!sheet) return;
    const { canvas } = sheet;
    const blob = await new Promise<Blob | null>((resolve) => canvas.toBlob(resolve, 'image/jpeg', 0.9));
    if (!blob) throw new Error('The page could not be drawn.');
    out.push({ bytes: new Uint8Array(await blob.arrayBuffer()), width: canvas.width, height: canvas.height });
    // Phones keep little memory for drawings: each page is let go before the next.
    canvas.width = 0;
    sheet = null;
  };
  const start = async (pad: Pad): Promise<CanvasRenderingContext2D> => {
    await finish();
    const canvas = document.createElement('canvas');
    canvas.width = Math.round(W * SHARP);
    canvas.height = Math.round(H * SHARP);
    const ctx = canvas.getContext('2d');
    if (!ctx) throw new Error('The page could not be drawn.');
    sheet = { canvas, ctx };
    ctx.scale(SHARP, SHARP);
    ctx.fillStyle = '#FFFFFF';
    ctx.fillRect(0, 0, W, H);
    if (logo) {
      ctx.save();
      ctx.beginPath();
      // Older phones have no rounded rectangle: a square logo there.
      const round = (ctx as Partial<CanvasRenderingContext2D>).roundRect;
      if (round) round.call(ctx, EDGE, 84, 92, 92, 20);
      else ctx.rect(EDGE, 84, 92, 92);
      ctx.clip();
      ctx.drawImage(logo, EDGE, 84, 92, 92);
      ctx.restore();
    }
    ctx.fillStyle = INK;
    ctx.font = `700 31px ${ORIGINATE_SANS}`;
    ctx.fillText(BRAND, EDGE + 114, 124);
    ctx.fillStyle = MUTED;
    ctx.font = `400 22px ${ORIGINATE_SANS}`;
    let place = ['Review notes', pad.group, pad.topic].filter(Boolean).join(' · ');
    while (ctx.measureText(place).width > INNER - 114 && place.length > 10) place = `${place.slice(0, -2).trimEnd()}…`;
    ctx.fillText(place, EDGE + 114, 160);
    ctx.fillStyle = '#FFC21A';
    ctx.fillRect(EDGE, 200, INNER, 5);
    ctx.fillStyle = '#D5DDF0';
    ctx.fillRect(EDGE, H - 100, INNER, 1.5);
    ctx.fillStyle = MUTED;
    ctx.font = `400 20px ${ORIGINATE_SANS}`;
    ctx.fillText(SHARE_TAGLINE, EDGE, H - 64);
    ctx.textAlign = 'right';
    ctx.fillText(`${LIVE_SITE_LABEL}  ·  ${out.length + 1}`, W - EDGE, H - 64);
    ctx.textAlign = 'left';
    return ctx;
  };

  for (const pad of pads) {
    let ctx = await start(pad);
    const measure = (text: string, marks: Marks, size: number) => { ctx.font = fontOf(marks, size); return ctx.measureText(text).width; };
    let y = TOP;
    for (const line of layNote({ text: pad.title, spans: [[0, pad.title.length, { b: 1 }]] }, INNER, 42, measure)) {
      drawLine(ctx, { ...line, height: line.size * 1.3 }, y);
      y += line.size * 1.3;
    }
    y += 18;
    const words = trimRich(richOf(pad));
    if (words.text) {
      const lines = layNote(words, INNER, BASE, measure);
      const pages = fitLines(lines.map((line) => line.height), BOTTOM - y, BOTTOM - TOP);
      for (const [i, page] of pages.entries()) {
        if (i) { ctx = await start(pad); y = TOP; }
        for (const index of page) { drawLine(ctx, lines[index], y); y += lines[index].height; }
      }
    }
    if (pad.strokes.length) {
      const scale = INNER / PAGE_WIDTH;
      const lowest = pad.strokes.reduce((most, s) => s.p.reduce((m, v, i) => (i % 2 ? Math.max(m, v) : m), most), 0) + 30;
      let from = Math.max(0, pad.strokes.reduce((least, s) => s.p.reduce((m, v, i) => (i % 2 ? Math.min(m, v) : m), least), Infinity) - 30);
      if (words.text) y += 24;
      // A drawing is not cut when the next page holds all of it.
      if (y + (lowest - from) * scale > BOTTOM && y > TOP + 200) { ctx = await start(pad); y = TOP; }
      while (from < lowest) {
        const to = Math.min(lowest, from + (BOTTOM - y) / scale);
        drawInk(ctx, pad.strokes, y, from, to);
        from = to;
        if (from < lowest) { ctx = await start(pad); y = TOP; }
      }
    }
  }
  await finish();
  return out;
}

/** What a set of notes is called: one lesson, or a topic. */
export type NotesToSend = { pads: readonly Pad[]; title: string };

const fileName = (title: string) => `${title.normalize('NFKD').replace(/[^\w\s-]/g, '').trim().replace(/\s+/g, '-').slice(0, 70) || 'Notes'}-GrAte-Apex.pdf`;

let made: { pads: readonly Pad[]; file: File } | null = null;

async function makePdf({ pads, title }: NotesToSend): Promise<File> {
  if (made && made.pads.length === pads.length && made.pads.every((pad, i) => pad === pads[i])) return made.file;
  const bytes = jpegPdf(await makePages(pads), `${title}: review notes`);
  const file = new File([bytes as BlobPart], fileName(title), { type: 'application/pdf' });
  made = { pads, file };
  return file;
}

function save(file: File) {
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = file.name;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(link.href), 30_000);
}

export async function downloadNotes(notes: NotesToSend): Promise<string> {
  save(await makePdf(notes));
  return 'Your PDF is in your downloads.';
}

/** Opens the browser's own print window. */
export async function printNotes(notes: NotesToSend): Promise<void> {
  const pages = await makePages(notes.pads);
  const urls = pages.map((page) => URL.createObjectURL(new Blob([page.bytes as BlobPart], { type: 'image/jpeg' })));
  document.querySelector('iframe[data-grateapex="print"]')?.remove();
  const frame = document.createElement('iframe');
  frame.setAttribute('data-grateapex', 'print');
  frame.setAttribute('aria-hidden', 'true');
  frame.tabIndex = -1;
  frame.style.cssText = 'position:fixed;right:0;bottom:0;width:1px;height:1px;border:0;opacity:0';
  document.body.appendChild(frame);
  const inside = frame.contentDocument!;
  inside.title = `${notes.title}: review notes`;
  const style = inside.createElement('style');
  style.textContent = '@page{size:A4;margin:0}html,body{margin:0}img{display:block;width:210mm;height:296.5mm;break-after:page}img:last-child{break-after:auto}';
  inside.head.appendChild(style);
  await Promise.all(urls.map((url) => new Promise<void>((resolve) => {
    const image = inside.createElement('img');
    image.onload = () => resolve();
    image.onerror = () => resolve();
    image.src = url;
    inside.body.appendChild(image);
  })));
  frame.contentWindow!.focus();
  frame.contentWindow!.print();
  // A phone's print window goes on reading the pages after print() has returned.
  setTimeout(() => { frame.remove(); urls.forEach((url) => URL.revokeObjectURL(url)); }, 120_000);
}

/** Hands the PDF to the phone's share list (WhatsApp, Telegram, email…). A computer without one downloads it. */
export async function shareNotesOutside(notes: NotesToSend): Promise<string | null> {
  const message = `My review notes on ${notes.title}, from ${BRAND}. ${LIVE_SITE}`;
  if (!canMakePages()) {
    await Share.share({ message: `${notes.pads.map((pad) => `${pad.title}\n\n${pad.text.trim()}`).join('\n\n')}\n\n${message}` });
    return null;
  }
  const file = await makePdf(notes);
  const nav = navigator as Navigator & { canShare?: (data: ShareData) => boolean };
  if (nav.canShare?.({ files: [file] })) {
    try {
      await nav.share({ files: [file], text: message, title: notes.title });
      return null;
    } catch (problem) {
      if (problem instanceof Error && problem.name === 'AbortError') return null;
      // Making many pages took longer than a browser waits after a tap. They are kept, so the next tap is quick.
      if (problem instanceof Error && problem.name === 'NotAllowedError') return 'Your pages are ready. Tap “Outside the app” once more.';
      // Some browsers refuse at the last moment: downloaded instead.
    }
  }
  save(file);
  await nav.clipboard?.writeText(message).catch(() => undefined);
  return 'This browser can’t share files by itself, so the PDF is in your downloads. Attach it in WhatsApp, email or anywhere.';
}
