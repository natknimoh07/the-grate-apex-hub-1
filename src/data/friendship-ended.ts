// When two friends stop following each other (unfollow, remove, block), what the main project's rules
// used to enforce by themselves must be done by hand where chats and the feed live in other projects
// (their rules cannot see follows): the chat between them is closed, and each is taken off the list of
// who may open the other's friends-only posts. Does nothing while chats and the feed are in the main
// project. Fire and forget: a failure here only means the old access lasts until the next time they open
// the chat (which checks again).
import { CHAT_ON_GRATE_APEX_6, serverChat } from '@/data/chat-home';
import { FEED_ON_GRATE_APEX_7, serverFeed } from '@/data/feed-home';

export function friendshipEnded(otherId: string): void {
  if (!otherId) return;
  if (CHAT_ON_GRATE_APEX_6) void serverChat('chat-friendship', { otherId }).catch(() => undefined);
  if (FEED_ON_GRATE_APEX_7) void serverFeed('feed-friendship', { otherId }).catch(() => undefined);
}
