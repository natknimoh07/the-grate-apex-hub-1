// When this device last did something that only needs doing now and then (signing in again to grate-apex-7
// or -8, checking for older posts, chats or bell notes to copy, looking for gifts). Before 2026-12-31 each of
// these ran at every start, and every one of them reads the main project on the server.
import AsyncStorage from '@react-native-async-storage/async-storage';

const keyOf = (name: string, uid: string) => `grateapex_visit:${name}:${uid}`;

/** True when it was not done for this account in the last `everyMs` on this device. */
export async function visitDue(name: string, uid: string, everyMs: number, now = Date.now()): Promise<boolean> {
  const at = Number(await AsyncStorage.getItem(keyOf(name, uid)).catch(() => null)) || 0;
  return now < at || now - at >= everyMs;
}

export async function noteVisit(name: string, uid: string, now = Date.now()): Promise<void> {
  await AsyncStorage.setItem(keyOf(name, uid), String(now)).catch(() => undefined);
}

/** Do it again next time (e.g. after a rename, the feed must learn the new name). */
export async function forgetVisit(name: string, uid: string): Promise<void> {
  await AsyncStorage.removeItem(keyOf(name, uid)).catch(() => undefined);
}
