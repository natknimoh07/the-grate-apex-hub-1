// The posts I have reshared, as { original post: my repost }, kept on this device so the repost button
// keeps its tick. Nothing is read from the database for it: reposts on the loaded feed are found there.
import AsyncStorage from '@react-native-async-storage/async-storage';

const KEPT = 300;
const key = (uid: string) => `grateapex_my_reposts:${uid}`;
export type MyReposts = Record<string, string>;

export const loadMyReposts = (uid: string): Promise<MyReposts> =>
  AsyncStorage.getItem(key(uid)).then((raw) => (raw ? (JSON.parse(raw) as MyReposts) : {})).catch(() => ({}));

export function saveMyReposts(uid: string, all: MyReposts) {
  void AsyncStorage.setItem(key(uid), JSON.stringify(Object.fromEntries(Object.entries(all).slice(-KEPT)))).catch(() => undefined);
}
