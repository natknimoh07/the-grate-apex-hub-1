// Why chats could not be reached, in words a learner can use. Pure: tests/chat-quota.test.mjs.
import { friendlyError } from '@/lib/errors';

/** The free daily allowance of the chat project is used up (it comes back at midnight US Pacific). */
export const CHAT_QUOTA_MESSAGE = 'Chats have reached today’s limit and will be back around 08:00 GMT. Your messages are safe.';
/** Only saved messages have shown for a while, and the reason is not known. */
export const CHAT_SAVED_ONLY_MESSAGE = 'New messages can’t be loaded right now. Check your internet. If it is working, chats have reached today’s limit and will be back around 08:00 GMT.';

/** A failed call to the chat part of the server. `status` 0: the server was never reached. */
export class ChatServerError extends Error {
  status: number;
  quota: boolean;
  constructor(message: string, status: number, quota = false) {
    super(message);
    this.name = 'ChatServerError';
    this.status = status;
    this.quota = quota;
  }
}

const codeOf = (error: unknown) => String((error as { code?: unknown } | null)?.code ?? '');

/** Chats can't be reached at all just now (not "you may not"): messages saved on the device may be shown. */
export function isChatOutage(error: unknown) {
  if (error instanceof ChatServerError) return error.status === 0 || error.status >= 500;
  return ['resource-exhausted', 'unavailable', 'auth/network-request-failed'].includes(codeOf(error));
}

/** What to say when a chat can't be opened or loaded. */
export function chatProblem(error: unknown, fallback: string, isGroup = false) {
  if (codeOf(error) === 'resource-exhausted' || (error instanceof ChatServerError && error.quota)) return CHAT_QUOTA_MESSAGE;
  if (codeOf(error) === 'permission-denied') return isGroup ? 'Only members can open this group.' : 'Messages work between friends who follow each other.';
  return friendlyError(error, fallback);
}
