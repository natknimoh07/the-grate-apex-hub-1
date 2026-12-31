// Links to a chat, without anyone's name in the address (2026-12-30). The visit counters
// (Google Analytics, Vercel, Cloudflare) and crash reports read page addresses, and the
// privacy policy says names are not sent to them. The chat reads its name from the database;
// the name kept here (in memory only) shows in the few moments before that arrives.

type Kind = 'friend' | 'group';
const names = new Map<string, string>();

/** The address of a chat with a friend or a group. `name` is only remembered, never put in the address. */
export function chatHref(kind: Kind, id: string, name?: string | null): string {
  if (name?.trim()) names.set(`${kind}:${id}`, name.trim());
  return `/social/message?${kind}=${encodeURIComponent(id)}`;
}

/** The name to show while a chat opens, if this visit knows it. */
export const rememberedChatName = (kind: Kind, id: string): string | null => names.get(`${kind}:${id}`) ?? null;

/** A page address without a `name` in its query (older links and saved notifications still have one). */
export function withoutName(address: string): string {
  const [path, query] = address.split('?');
  if (!query) return address;
  const kept = query.split('&').filter((part) => !/^name(=|$)/i.test(part));
  return kept.length ? `${path}?${kept.join('&')}` : path;
}
