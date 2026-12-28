// Every video in the app in one list, for the video pages (/explore/videos and /explore/watch; owner,
// 2026-12-24): our own Apex Explained videos (apex-explained.ts) and the ones by other teachers on
// YouTube (channel-videos.ts). Other teachers' videos are always shown under their channel's name.
import { APEX_SUBJECTS, APEX_VIDEOS, type ApexSubjectId, type ApexVideo, LESSON_VIDEOS, ourVideosFor } from '@/data/apex-explained';
import { CHANNEL_LESSON_VIDEOS, CHANNEL_VIDEOS } from '@/data/channel-videos';
import { findLesson } from '@/data/curriculum';

export type LibraryVideo = Partial<Pick<ApexVideo, 'length' | 'summary' | 'chapters'>> & {
  id: string;
  title: string;
  subject: ApexSubjectId;
  /** Set only for another teacher's video. */
  channel?: string;
  /** The lessons it matches, in course order. */
  lessonIds: readonly string[];
};

const isSubject = (id: string | undefined): id is ApexSubjectId => APEX_SUBJECTS.some((subject) => subject.id === id);

/** HB1 courses whose id is not a subject's id. A new HB1 course with videos needs a line here. */
const COURSE_SUBJECTS: Readonly<Record<string, ApexSubjectId>> = {
  bmc: 'chemistry',
  biolchem: 'chemistry',
  cellstruct: 'genetics',
  medgen: 'genetics',
  behavioural: 'psychology',
  stats: 'statistics',
};

/** An HB2 lesson's subject comes from its topic, an HB1 lesson's from its course ("biochemistry-prac-units"). */
export function subjectOfLesson(lessonId: string): ApexSubjectId | undefined {
  const course = lessonId.split('-')[0];
  const id = findLesson(lessonId)?.topic.subject ?? COURSE_SUBJECTS[course] ?? course;
  return isSubject(id) ? id : undefined;
}

let all: readonly LibraryVideo[] | null = null;

export function libraryVideos(): readonly LibraryVideo[] {
  if (all) return all;
  const lessonsOf = new Map<string, string[]>();
  for (const [lessonId, ids] of Object.entries(CHANNEL_LESSON_VIDEOS)) {
    for (const id of ids) lessonsOf.set(id, [...(lessonsOf.get(id) ?? []), lessonId]);
  }
  all = [
    ...APEX_VIDEOS.map((video) => ({ ...video, lessonIds: Object.keys(LESSON_VIDEOS).filter((id) => LESSON_VIDEOS[id].some((link) => link.videoId === video.id)) })),
    ...CHANNEL_VIDEOS.map((video) => {
      const lessonIds = lessonsOf.get(video.id) ?? [];
      return { ...video, lessonIds, subject: lessonIds.map(subjectOfLesson).find(isSubject) ?? 'anatomy' };
    }),
  ];
  return all;
}

export const libraryVideo = (id: string | undefined) => libraryVideos().find((video) => video.id === id);

/** A lesson's videos, best first; ours always leads. A lesson page shows only the first (owner, 2026-12-24). */
export function lessonVideosFor(lessonId: string | undefined): LibraryVideo[] {
  if (!lessonId) return [];
  const ids = [...ourVideosFor(lessonId).map((link) => link.videoId), ...(CHANNEL_LESSON_VIDEOS[lessonId] ?? [])];
  return ids.flatMap((id) => libraryVideo(id) ?? []);
}

export type VideoOwner = 'ours' | 'teachers';
export const ownerOf = (video: LibraryVideo): VideoOwner => (video.channel ? 'teachers' : 'ours');

export function videosBy(owner: VideoOwner, subject: ApexSubjectId | null = null, teacher: string | null = null) {
  return libraryVideos().filter((video) => ownerOf(video) === owner && (!subject || video.subject === subject) && (!teacher || video.channel === teacher));
}

/** The subjects that have videos by `owner` (or one teacher), each with how many. */
export const videoSubjects = (owner: VideoOwner, teacher: string | null = null) =>
  APEX_SUBJECTS.map((subject) => ({ ...subject, count: videosBy(owner, subject.id, teacher).length })).filter((subject) => subject.count > 0);

/** The other teachers in the library, each with how many videos, most first. */
export function videoTeachers() {
  const counts = new Map<string, number>();
  for (const { channel } of videosBy('teachers')) if (channel) counts.set(channel, (counts.get(channel) ?? 0) + 1);
  return [...counts].map(([name, count]) => ({ name, count })).sort((x, y) => y.count - x.count || x.name.localeCompare(y.name));
}

/** The videos whose title or teacher has every word typed. */
export function searchVideos(videos: readonly LibraryVideo[], query: string) {
  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return videos;
  return videos.filter((video) => {
    const text = `${video.title} ${video.channel ?? ''}`.toLowerCase();
    return words.every((word) => text.includes(word));
  });
}

/** What to watch after this one: the same lesson first, then the same subject, the same kind of video first. */
export function watchNext(video: LibraryVideo, size = 4): LibraryVideo[] {
  const videos = libraryVideos();
  const here = videos.findIndex((item) => item.id === video.id);
  // The ones after it first, then round to the start.
  const others = [...videos.slice(here + 1), ...videos.slice(0, here)].filter((item) => item.subject === video.subject);
  const rank = (item: LibraryVideo) =>
    (ownerOf(item) === ownerOf(video) ? 0 : 2) + (item.lessonIds.some((id) => video.lessonIds.includes(id)) ? 0 : 1);
  return others.map((item) => ({ item, rank: rank(item) })).sort((a, b) => a.rank - b.rank).slice(0, size).map(({ item }) => item);
}
