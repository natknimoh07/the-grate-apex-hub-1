// Sharing review notes with friends and groups (owner, 2027-01-01): "share review notes to friends and it
// also contributes to the streak", "+2xp for every note sent and an additional +3xp if the note was
// meaningful to the one you sent it to (they have to use thank you to show that)".
// Pure rules, checked by tests/note-share.test.mjs; sending is data/note-share.ts.
//
// Everything is an ordinary chat message with a `share`, so no new database rules are needed:
//   note        id = the lesson, `pad` = a copy of the note, ok = it counts (streak and XP)
//   noteThanks  id = the note's message: "Thank you" from someone who got it
//   noteAsk     id = the lesson, `pad` = its title and topic: "send me your notes on this"
import { MAX_INK, MAX_TEXT, type Pad, type PadInfo, PAGE_WIDTH, parseInk, richOf, type Stroke } from '@/data/lesson-pads-rules';
import { join, MAX_FORMAT, packFormat, readFormat, type SavedFormat, type Span, trimRich } from '@/data/note-format';

export const NOTE_SENT_XP = 2;
export const NOTE_THANKS_XP = 3;
/** So that notes are not sent only for the points. */
export const NOTES_PAID_PER_DAY = 10;
export const THANKS_PAID_PER_DAY = 10;

export type SharedPad = { title: string; group: string; topic: string; text: string; ink: string; /** The words' formatting, as JSON (older apps leave it out). */ fmt?: string };

const MIN_WORDS = 5;
const MIN_LINES_DRAWN = 5;
/** More must be added than this before the same note counts again for the same friend. */
const ADDED_TEXT = 20;
const ADDED_LINES = 3;

/** A note worth sending: at least a few different words, or a drawing. One "hi" is not a note. */
export function isRealNote(pad: Pick<Pad, 'text' | 'strokes'>): boolean {
  const words = new Set(pad.text.toLowerCase().match(/[\p{L}\p{N}]+/gu) ?? []);
  return words.size >= MIN_WORDS || pad.strokes.length >= MIN_LINES_DRAWN;
}

export function sharedPadOf(pad: Pad): SharedPad {
  const words = trimRich(richOf(pad));
  const fmt = packFormat(words);
  return {
    title: pad.title.slice(0, 200), group: pad.group.slice(0, 120), topic: pad.topic.slice(0, 200), text: words.text.slice(0, MAX_TEXT), ink: pad.strokes.length ? JSON.stringify(pad.strokes) : '',
    ...(fmt ? { fmt: JSON.stringify(fmt) } : {}),
  };
}

/** The formatting of a received note; only marks this app knows. */
export function sharedSpans(pad: Pick<SharedPad, 'text' | 'fmt'>): Span[] {
  if (!pad.fmt) return [];
  try {
    return readFormat(pad.text, JSON.parse(pad.fmt) as SavedFormat);
  } catch {
    return [];
  }
}

/** The `pad` of a received message, held to the same sizes: it was written by someone else's app. */
export function readSharedPad(value: unknown): SharedPad | null {
  if (!value || typeof value !== 'object') return null;
  const v = value as Record<string, unknown>;
  const words = (key: string, most: number) => (typeof v[key] === 'string' ? (v[key] as string).slice(0, most) : '');
  const ink = typeof v.ink === 'string' && v.ink.length <= MAX_INK ? v.ink : '';
  return { title: words('title', 200), group: words('group', 120), topic: words('topic', 200), text: words('text', MAX_TEXT), ink, ...(typeof v.fmt === 'string' && v.fmt.length <= MAX_FORMAT ? { fmt: v.fmt } : {}) };
}

const LOWEST = 30_000;
const between = (value: number, least: number, most: number) => Math.max(least, Math.min(most, value));

/** The drawing of a received note, with anything that could not have been drawn left out. */
export function sharedStrokes(pad: Pick<SharedPad, 'ink'>): Stroke[] {
  return parseInk(pad.ink).flatMap((stroke) => {
    const p = stroke.p.slice(0, stroke.p.length - (stroke.p.length % 2));
    if (!p.length || !p.every((n) => typeof n === 'number' && Number.isFinite(n))) return [];
    return [{ c: between(Math.round(Number(stroke.c) || 0), 0, 3), w: between(Number(stroke.w) || 4, 1, 60), p: p.map((n, i) => (i % 2 ? between(n, 0, LOWEST) : between(n, 0, PAGE_WIDTH))) }];
  });
}

// ── What has been sent already ───────────────────────────────────────

/** `to|lesson|letters|lines` for each friend or group and lesson, oldest first. */
export type SentNotes = readonly string[];
const SENT_KEPT = 300;
const sentKey = (to: string, lessonId: string) => `${to}|${encodeURIComponent(lessonId)}|`;

/** The same note to the same friend counts once, until something real is added to it. */
export function countsFor(sent: SentNotes, to: string, pad: Pick<Pad, 'lessonId' | 'text' | 'strokes'>): boolean {
  if (!isRealNote(pad)) return false;
  const key = sentKey(to, pad.lessonId);
  const before = sent.find((item) => item.startsWith(key));
  if (!before) return true;
  const [letters, lines] = before.slice(key.length).split('|').map(Number);
  return pad.text.trim().length >= letters + ADDED_TEXT || pad.strokes.length >= lines + ADDED_LINES;
}

export function withSent(sent: SentNotes, to: string, pad: Pick<Pad, 'lessonId' | 'text' | 'strokes'>): string[] {
  const key = sentKey(to, pad.lessonId);
  return [...sent.filter((item) => !item.startsWith(key)), `${key}${pad.text.trim().length}|${pad.strokes.length}`].slice(-SENT_KEPT);
}

// ── Keeping a friend's note ──────────────────────────────────────────

/**
 * A friend's note put under my own for the same lesson. Nothing of mine is replaced. 'same': it is
 * there already; 'full': my note has no room for it.
 */
export function addToMine(mine: Pick<Pad, 'text' | 'spans' | 'strokes'> | undefined, shared: SharedPad, from: string): { text: string; spans: Span[]; strokes: Stroke[] } | 'same' | 'full' {
  const words = trimRich(richOf(mine ?? { text: '' }));
  const text = words.text;
  const strokes = mine?.strokes ?? [];
  const friend = trimRich({ text: shared.text, spans: sharedSpans(shared) });
  const theirs = friend.text;
  const drawn = sharedStrokes(shared);
  const added = theirs && !text.includes(theirs) ? join(words, `${text ? '\n\n' : ''}From ${from}:\n`, friend) : words;
  const newText = added.text;
  // Their drawing goes below mine. The shapes tell whether it is there already, wherever it was put.
  const shape = (s: Stroke) => JSON.stringify([s.c, s.p.length, s.p.map((n, i) => Math.round(n - s.p[i % 2]))]);
  const known = new Set(strokes.map(shape));
  const lowest = strokes.reduce((most, s) => s.p.reduce((m, n, i) => (i % 2 ? Math.max(m, n) : m), most), 0);
  const fresh = drawn.every((s) => known.has(shape(s))) ? [] : drawn.map((s) => (strokes.length ? { ...s, p: s.p.map((n, i) => (i % 2 ? n + lowest + 80 : n)) } : s));
  if (newText === text && !fresh.length) return 'same';
  const all = [...strokes, ...fresh];
  if (newText.length > MAX_TEXT || JSON.stringify(all).length > MAX_INK) return 'full';
  return { ...added, strokes: all };
}

// ── In a chat ────────────────────────────────────────────────────────

type Shared = { kind: string; id: string; ok?: boolean; pad?: SharedPad | null };
type Message = { id: string; sender_id: string; created_at: string; share?: Shared | null };

/** What keeps a friend streak: a stamp, or a review note that counts. */
export const keepsStreak = (share: { kind?: unknown; ok?: unknown } | null | undefined): boolean => share?.kind === 'stump' || (share?.kind === 'note' && share.ok === true);

/** Messages read by a card, never shown as a bubble of their own. */
export const isQuietShare = (kind: unknown) => kind === 'stumpAnswer' || kind === 'noteThanks';

/** Who said thank you for each note, by the note's message id. The writer cannot thank themselves. */
export function thanksByNote(messages: readonly Message[]): Map<string, string[]> {
  const writer = new Map(messages.filter((m) => m.share?.kind === 'note').map((m) => [m.id, m.sender_id]));
  const out = new Map<string, string[]>();
  for (const { share, sender_id: from } of messages) {
    if (share?.kind !== 'noteThanks' || !writer.has(share.id) || writer.get(share.id) === from) continue;
    const list = out.get(share.id) ?? [];
    if (!list.includes(from)) out.set(share.id, [...list, from]);
  }
  return out;
}

export type GroupNote<M extends Message = Message> = { message: M; info: PadInfo };
export type GroupNotes<M extends Message = Message> = { group: string; topics: { topic: string; notes: GroupNote<M>[] }[] }[];

/** A group's shared notes by course and topic: each member's newest for a lesson, lessons side by side. */
export function groupNotes<M extends Message>(messages: readonly M[]): GroupNotes<M> {
  const newest = new Map<string, GroupNote<M>>();
  for (const message of [...messages].sort((a, b) => Date.parse(a.created_at) - Date.parse(b.created_at))) {
    const pad = message.share?.kind === 'note' ? message.share.pad : null;
    if (!pad || !message.share) continue;
    newest.set(`${message.sender_id}|${message.share.id}`, { message, info: { lessonId: message.share.id, title: pad.title, group: pad.group, topic: pad.topic } });
  }
  const groups = new Map<string, Map<string, GroupNote<M>[]>>();
  for (const note of newest.values()) {
    const topics = groups.get(note.info.group) ?? new Map<string, GroupNote<M>[]>();
    groups.set(note.info.group, topics);
    topics.set(note.info.topic, [...(topics.get(note.info.topic) ?? []), note]);
  }
  const byName = <T,>([a]: [string, T], [b]: [string, T]) => a.localeCompare(b);
  return [...groups.entries()].sort(byName).map(([group, topics]) => ({
    group,
    topics: [...topics.entries()].sort(byName).map(([topic, notes]) => ({ topic, notes: notes.sort((a, b) => a.info.title.localeCompare(b.info.title)) })),
  }));
}
