// Progress of the Godot games on this device and on the learner's own account (`synced.games_<id>`, written
// a few seconds after a round; no rules change), and their XP. Rules: game-progress-rules.ts.
import AsyncStorage from '@react-native-async-storage/async-storage';

import { saveSynced, syncedValue } from '@/data/account-sync';
import type { StudyGame } from '@/data/games';
import { localDay } from '@/data/learning/weakest';
import { awardXp } from '@/data/progress';
import { auth } from '@/lib/firebase';

import { cleanGameProgress, type GameMessage, type GameProgress, gameRoundXp, mergeGameProgress, progressGrew } from './game-progress-rules';

const cloudName = (id: string) => `games_${id.replace(/-/g, '_')}`;
const deviceKey = (id: string, uid: string) => `grateapex_game_${id}:${uid}`;

async function load(id: string, uid: string): Promise<GameProgress> {
  const saved = await AsyncStorage.getItem(deviceKey(id, uid)).catch(() => null);
  let local: unknown = null;
  try {
    local = JSON.parse(saved ?? 'null');
  } catch {
    // A damaged copy: start from the account's.
  }
  // No connection: the device's copy is enough for now, the account's joins at the next opening.
  const remote = await Promise.race([syncedValue<unknown>(cloudName(id)).catch(() => undefined), new Promise<undefined>((done) => setTimeout(done, 6000))]);
  return mergeGameProgress(cleanGameProgress(local), cleanGameProgress(remote));
}

/** Handles one message from a game; what it returns is sent back to the game. */
export async function answerGame(game: Pick<StudyGame, 'id' | 'title'>, message: GameMessage) {
  const uid = auth.currentUser?.uid;
  if (!uid) return null;
  if (message.type === 'ready') return { type: 'progress', progress: { ...(await load(game.id, uid)), owner: uid } };
  if (message.type === 'progress') {
    const old = await load(game.id, uid);
    const next = mergeGameProgress(old, message.progress);
    if (auth.currentUser?.uid !== uid || !progressGrew(old, next)) return null;
    await AsyncStorage.setItem(deviceKey(game.id, uid), JSON.stringify(next)).catch(() => undefined);
    saveSynced(cloudName(game.id), next);
    return null;
  }
  if (message.type !== 'round') return null;
  const amount = gameRoundXp(message.key, localDay(Date.now()));
  if (!amount) return null;
  const paid = await awardXp({ sourceType: 'practice', sourceId: `game:${game.id}:${message.key}`, amount, label: message.label ? `${game.title}: ${message.label}` : game.title });
  return { type: 'xp', amount: paid };
}
