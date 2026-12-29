// The team's short videos shown between the full-screen questions (owner, 2026-12-29:
// "put it in between the question reels ... one video at a time"). To add one, put
// `<file>.mp4` (upright, 720 wide) and its still `<file>.jpg` in public/videos/reel/
// and a line here. AGENTS.md says how to make them small. Give a changed video a new
// file name: phones keep these files for a year.
import AsyncStorage from '@react-native-async-storage/async-storage';

export type ReelVideo = { id: string; title: string; file: string };

export const REEL_VIDEOS: readonly ReelVideo[] = [
  { id: 'lively-themes', title: 'Make your theme come alive', file: 'lively-themes-v1' },
  { id: 'micrograph-drills', title: 'Micrograph drills for Microanatomy', file: 'micrograph-drills-v1' },
  { id: 'watch-videos', title: 'How to watch video lessons', file: 'watch-videos-v1' },
];

export const reelVideoUrl = (video: ReelVideo) => `/videos/reel/${video.file}.mp4`;
export const reelVideoStill = (video: ReelVideo) => `/videos/reel/${video.file}.jpg`;

const KEY = 'grateapex:reel-videos-shown';

/** The videos already seen this time round, oldest first (kept on this phone). */
export async function loadShownVideos(): Promise<string[]> {
  try {
    const saved: unknown = JSON.parse((await AsyncStorage.getItem(KEY)) ?? '[]');
    return Array.isArray(saved) ? saved.filter((id): id is string => typeof id === 'string') : [];
  } catch {
    return [];
  }
}

export const saveShownVideos = (shown: readonly string[]) => AsyncStorage.setItem(KEY, JSON.stringify(shown)).catch(() => undefined);
