// Videos by other teachers on YouTube (not the GrAte Apex Team), shown on the lesson
// they match (src/components/learning/channel-videos.tsx). Our own videos are in
// apex-explained.ts.
//
// They play in YouTube's own player and are always credited to their channel. Never
// download, re-upload or cut one. To add a video: check on YouTube that it is by that
// channel, that embedding is allowed and that it fits the lesson, add it to
// CHANNEL_VIDEOS, then list its id under the lesson in CHANNEL_LESSON_VIDEOS.

export type ChannelVideo = {
  /** The 11-character YouTube id (the part after "watch?v="). */
  id: string;
  /** The title as it is on YouTube. */
  title: string;
  /** The channel's name as it is on YouTube. */
  channel: string;
};

export const CHANNEL_VIDEOS: readonly ChannelVideo[] = [];

/** Lesson id → video ids, best first. */
export const CHANNEL_LESSON_VIDEOS: Readonly<Record<string, readonly string[]>> = {};

export function channelVideosFor(lessonId?: string): ChannelVideo[] {
  const ids = (lessonId && CHANNEL_LESSON_VIDEOS[lessonId]) || [];
  return ids.flatMap((id) => CHANNEL_VIDEOS.find((video) => video.id === id) ?? []);
}
