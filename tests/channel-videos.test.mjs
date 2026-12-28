// Videos by other YouTube channels: real ids, always credited, on lessons that exist.
import assert from 'node:assert/strict';
import { it } from 'node:test';

const { CHANNEL_VIDEOS, CHANNEL_LESSON_VIDEOS, channelVideosFor } = await import('@/data/channel-videos');
const { isYoutubeId, LESSON_VIDEOS, videoById } = await import('@/data/apex-explained');

it('every channel video has a valid, unique id, a title and its channel', () => {
  assert.equal(new Set(CHANNEL_VIDEOS.map((video) => video.id)).size, CHANNEL_VIDEOS.length);
  for (const video of CHANNEL_VIDEOS) {
    assert.ok(isYoutubeId(video.id), video.id);
    assert.ok(video.title.trim() && video.channel.trim(), video.id);
    assert.doesNotMatch(video.title, /\p{Extended_Pictographic}|#\w/u, video.title);
    assert.equal(videoById(video.id), undefined, `${video.id} is one of our own videos`);
  }
});

it('lessons with channel videos exist, and every video listed is known', async () => {
  const { builtTopics } = await import('../src/data/topics/index.ts');
  const { HB1_LOCAL_LESSONS } = await import('@/data/hb1-lessons');
  const real = new Set([...builtTopics.flatMap(({ topic }) => topic.lessons.map((lesson) => lesson.id)), ...HB1_LOCAL_LESSONS.map((lesson) => lesson.id)]);
  for (const [lessonId, ids] of Object.entries(CHANNEL_LESSON_VIDEOS)) {
    assert.ok(real.has(lessonId), `no lesson called ${lessonId}`);
    assert.equal(channelVideosFor(lessonId).length, ids.length, lessonId);
    assert.equal(new Set(ids).size, ids.length, lessonId);
  }
  assert.deepEqual(channelVideosFor(undefined), []);
});

it('a lesson lists all its videos, our own first', async () => {
  const { lessonVideosFor } = await import('@/data/video-library');
  for (const lessonId of new Set([...Object.keys(LESSON_VIDEOS), ...Object.keys(CHANNEL_LESSON_VIDEOS)])) {
    const ours = (LESSON_VIDEOS[lessonId] ?? []).map((link) => link.videoId);
    assert.deepEqual(lessonVideosFor(lessonId).map((video) => video.id), [...ours, ...(CHANNEL_LESSON_VIDEOS[lessonId] ?? [])], lessonId);
  }
  assert.deepEqual(lessonVideosFor(undefined), []);
});
