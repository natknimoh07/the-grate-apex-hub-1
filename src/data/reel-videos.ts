// The team's short videos shown between the full-screen questions (owner, 2026-12-29:
// "put it in between the question reels ... one video at a time"). To add one, put
// `<file>.mp4` (upright, 720 wide) and its still `<file>.jpg` in public/videos/reel/
// and a line here. AGENTS.md says how to make them small. Give a changed video a new
// file name: phones keep these files for a year.
import AsyncStorage from '@react-native-async-storage/async-storage';

/** about: a short description, shown at the top of its page (`reel-about.tsx`). */
export type ReelVideo = { id: string; title: string; file: string; about?: string };

export const REEL_VIDEOS: readonly ReelVideo[] = [
  { id: 'lively-themes', title: 'Make your theme come alive', file: 'lively-themes-v2' },
  { id: 'micrograph-drills', title: 'Micrograph drills for Microanatomy', file: 'micrograph-drills-v1' },
  { id: 'watch-videos', title: 'How to watch video lessons', file: 'watch-videos-v1' },
  { id: 'gross-anatomy-film', title: 'Anatomy drills: gross anatomy in 3D', file: 'gross-anatomy-film-v1' },
  { id: 'xp-battles-film', title: 'XP battles: challenge a classmate', file: 'xp-battles-film-v1' },
  { id: 'study-games-film', title: 'Med Term Scramble and Pathway Lab', file: 'study-games-film-v1' },
  { id: 'ways-to-study-film', title: 'Four ways to study a lesson', file: 'ways-to-study-film-v1' },
  { id: 'study-page-film', title: 'The Study page: 33 days to the exam', file: 'study-page-film-v1' },
  { id: 'which-one-is-it', title: 'Micro drills: which one is it?', file: 'which-one-is-it-v2' },
  { id: 'question-reels', title: 'Full-screen questions: start swiping', file: 'question-reels-v2' },
  { id: 'practice-tools', title: 'Every practice tool and a daily plan', file: 'practice-tools-v2' },
  {
    id: 'share-your-notes', title: 'Press N, take notes and share them', file: 'share-your-notes-v1',
    about: 'Press N on a laptop, or tap My notes on a tablet, and your notes open beside the video or question. Type or draw what you have learnt. All your notes stay under Study, Review notes, on your phone too. Share them with friends and groups: +2 XP when you send one, and +3 XP more when they say thank you.',
  },
  // Still pictures made into short clips (owner, 2026-12-30).
  { id: 'status-daily-10', title: 'Have you done your Daily 10?', file: 'status-daily-10-v1' },
  { id: 'status-weakest-20', title: 'Fix your weakest 20', file: 'status-weakest-20-v1' },
  { id: 'status-battles', title: 'Challenge a friend to a battle', file: 'status-battles-v1' },
  { id: 'status-spotter', title: 'Ready for the spotter?', file: 'status-spotter-v1' },
  { id: 'status-ai-tutor', title: 'Talk it through with the AI tutor', file: 'status-ai-tutor-v1' },
  // Take this one out when HB3 opens.
  { id: 'hb3-coming-soon', title: 'HB3 is coming soon', file: 'hb3-coming-soon-v1' },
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
