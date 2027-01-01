// Sends review notes, thank-yous and requests for notes in chats, and pays for them. The rules and the
// message shapes are in data/note-share-rules.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';
import { collection, getDocs, limit, query, where } from 'firebase/firestore';

import { progressCopy, saveSynced, syncedValue } from '@/data/account-sync';
import { sendChatMessage } from '@/data/chat';
import { chatDb, chatReady } from '@/data/chat-home';
import { type MessageShare, myUsername } from '@/data/community';
import { type GroupMessage, groupMessageOf, sendGroupMessage } from '@/data/group-chat';
import { dayKey } from '@/data/learning/time';
import { loadPad, savePad, padNow } from '@/data/lesson-pads';
import type { Pad, PadInfo } from '@/data/lesson-pads-rules';
import { addToMine, countsFor, NOTE_SENT_XP, NOTE_THANKS_XP, NOTES_PAID_PER_DAY, type SharedPad, sharedPadOf, THANKS_PAID_PER_DAY, withSent } from '@/data/note-share-rules';
import { awardXp, hasAward, progressReady } from '@/data/progress';
import { recordFriendStamp } from '@/data/stamp-streak';
import { sendToChats, STUMP_NOTE_MAX } from '@/data/stumps';
import { track } from '@/lib/analytics';
import { auth } from '@/lib/firebase';
import { announceGroupMessage, announceMessage } from '@/lib/web-push';

const SENT = 'notesSent';

async function sentSoFar(): Promise<string[]> {
  const list = await syncedValue<unknown>(SENT).catch(() => undefined);
  return Array.isArray(list) ? list.filter((item): item is string => typeof item === 'string') : [];
}

// ── XP, at most so many a day ────────────────────────────────────────

const paidKey = (what: string) => `grateapex_note_xp:${what}:${auth.currentUser?.uid ?? ''}`;

async function pay(what: 'sent' | 'thanks', sourceId: string, amount: number, most: number, label: string): Promise<number> {
  const key = paidKey(what);
  const today = dayKey(Date.now());
  let paid = 0;
  try {
    const saved = JSON.parse((await AsyncStorage.getItem(key)) ?? 'null') as { day?: string; n?: number } | null;
    if (saved?.day === today) paid = Number(saved.n) || 0;
  } catch {
    // nothing readable: today starts at 0
  }
  if (paid >= most) return 0;
  const xp = await awardXp({ sourceType: 'practice', sourceId, amount, label, countsAsActivity: false }).catch(() => 0);
  if (xp > 0) await AsyncStorage.setItem(key, JSON.stringify({ day: today, n: paid + 1 })).catch(() => undefined);
  return xp;
}

// ── Sending a note ───────────────────────────────────────────────────

export type NoteTargets = { friendIds: readonly string[]; groupIds: readonly string[] };
export type NoteSendResult = { friends: number; groups: number; failed: number; xp: number; /** Friends for whom this is my part of today's streak. */ counted: number };

/** Sends a copy of my note to each friend and group. */
export async function sendNote(pad: Pad, words: string, targets: NoteTargets): Promise<NoteSendResult> {
  const me = await myUsername();
  const result: NoteSendResult = { friends: 0, groups: 0, failed: 0, xp: 0, counted: 0 };
  const shared = sharedPadOf(pad);
  let sent = await sentSoFar();
  const all = [...targets.friendIds.map((id) => ({ id, friend: true })), ...targets.groupIds.map((id) => ({ id, friend: false }))];
  for (const { id, friend } of all) {
    const ok = countsFor(sent, id, pad);
    const before = result.friends + result.groups;
    const share: MessageShare = { kind: 'note', uid: me.uid, username: me.username, id: pad.lessonId, text: `Review notes: ${pad.title}`, ok, pad: shared };
    await sendToChats(share, words.trim().slice(0, STUMP_NOTE_MAX), { friendIds: friend ? [id] : [], groupIds: friend ? [] : [id] }, result);
    if (result.friends + result.groups === before || !ok) continue;
    sent = withSent(sent, id, pad);
    if (friend) result.counted += 1;
    result.xp += await pay('sent', `note-sent:${id}:${pad.lessonId}:${pad.text.trim().length}-${pad.strokes.length}`, NOTE_SENT_XP, NOTES_PAID_PER_DAY, 'Shared review notes');
  }
  if (!result.friends && !result.groups) throw new Error('Your notes could not be sent. Check your connection and try again.');
  // Never over a list that could not be read.
  if (await progressCopy()) saveSynced(SENT, sent);
  track('note_shared', { friends: result.friends, groups: result.groups });
  // A note counts like a stamp: the day's stamp streak and the daily quest too.
  if (result.counted) void recordFriendStamp().catch(() => undefined);
  return result;
}

/** Asks friends or groups for their notes on a lesson. */
export async function askForNotes(info: PadInfo, targets: NoteTargets): Promise<{ friends: number; groups: number; failed: number }> {
  const me = await myUsername();
  const result = { friends: 0, groups: 0, failed: 0 };
  const pad: SharedPad = { title: info.title.slice(0, 200), group: info.group.slice(0, 120), topic: info.topic.slice(0, 200), text: '', ink: '' };
  await sendToChats({ kind: 'noteAsk', uid: me.uid, username: me.username, id: info.lessonId, text: info.title, pad }, '', targets, result);
  if (!result.friends && !result.groups) throw new Error('Your message could not be sent. Check your connection and try again.');
  return result;
}

// ── Thank you ────────────────────────────────────────────────────────

/** "Thank you" for a note: its writer's app then earns them NOTE_THANKS_XP. */
export async function thankForNote(place: { chatId: string; friendId?: string; isGroup: boolean }, messageId: string): Promise<void> {
  const me = await myUsername();
  const share: MessageShare = { kind: 'noteThanks', uid: me.uid, username: me.username, id: messageId, text: 'Said thank you for the review notes.' };
  if (place.isGroup) {
    await sendGroupMessage(place.chatId, '', { share });
    void announceGroupMessage(place.chatId);
  } else {
    await sendChatMessage(place.chatId, '', { share });
    if (place.friendId) void announceMessage(place.chatId, place.friendId);
  }
}

const claiming = new Set<string>();

/** Pays me for thank-yous on notes I sent, once for each person and note. Returns the XP added. */
export async function claimThanks(thanks: readonly { messageId: string; from: string }[]): Promise<number> {
  await progressReady();
  let xp = 0;
  for (const { messageId, from } of thanks) {
    const id = `note-thanks:${messageId}:${from}`;
    if (claiming.has(id) || hasAward(`practice:${id}`)) continue;
    claiming.add(id);
    xp += await pay('thanks', id, NOTE_THANKS_XP, THANKS_PAID_PER_DAY, 'Your review notes helped a friend');
  }
  return xp;
}

// ── Keeping a friend's note ──────────────────────────────────────────

/** Puts a friend's note under my own for that lesson. */
export async function keepNote(lessonId: string, shared: SharedPad, from: string): Promise<'added' | 'same' | 'full'> {
  await loadPad(lessonId); // my note from another device first, so nothing is written over
  const mine = padNow(lessonId);
  const next = addToMine(mine, shared, from);
  if (next === 'same' || next === 'full') return next;
  const info: PadInfo = mine ? { lessonId, title: mine.title, group: mine.group, topic: mine.topic } : { lessonId, title: shared.title, group: shared.group, topic: shared.topic };
  return savePad(info, next) ? 'added' : 'full';
}

/** Every note shared in a group (only those messages are read). */
export async function loadGroupNotes(groupId: string): Promise<GroupMessage[]> {
  await chatReady();
  const snap = await getDocs(query(collection(chatDb, 'groups', groupId, 'messages'), where('share.kind', '==', 'note'), limit(200)));
  return snap.docs.map((item) => groupMessageOf(groupId, item.id, item.data({ serverTimestamps: 'estimate' })));
}
