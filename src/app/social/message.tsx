import { useLocalSearchParams } from 'expo-router';

import { ChatShell } from '@/components/chat/chat-shell';
import { rememberedChatName } from '@/lib/chat-links';

// /social/message?friend=<uid> or ?group=<id> — a chat. Links are made by chatHref (lib/chat-links.ts):
// no name in the address. Older links still carry `name`.
export default function DirectMessageScreen() {
  const params = useLocalSearchParams<{ friend?: string | string[]; group?: string | string[]; name?: string | string[] }>();
  const friendId = Array.isArray(params.friend) ? params.friend[0] : params.friend;
  const groupId = Array.isArray(params.group) ? params.group[0] : params.group;
  const known = groupId ? rememberedChatName('group', groupId) : friendId ? rememberedChatName('friend', friendId) : null;
  const name = (Array.isArray(params.name) ? params.name[0] : params.name) ?? known;
  return <ChatShell friendId={friendId ?? null} groupId={groupId ?? null} name={name ?? null} />;
}
