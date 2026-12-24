// The learner's own courses, topics and lessons for "Find anything". Loaded only when the search is
// first opened (it needs the curriculum). HB1's lesson list is the one Study already reads, kept for
// the visit, so searching adds no database reads after Study has been opened.
import type { ClassSelection } from '@/data/class-curriculum';
import { findLesson } from '@/data/curriculum';
import type { FindItem } from '@/data/find-rules';
import { hb2Lessons } from '@/data/hb2-study';
import { legacyCoursesForClass, loadLegacyLessonList } from '@/data/legacy-study';
import { signCourseLessons, signLanguageCourses } from '@/data/sign-language';

export async function loadStudyItems(selection: ClassSelection | null | undefined): Promise<FindItem[]> {
  const courses = legacyCoursesForClass(selection);
  const original = courses.some((course) => !course.subject) ? await loadLegacyLessonList() : [];
  const items: FindItem[] = [];
  for (const course of courses) {
    const lessons = course.subject ? hb2Lessons(course.id) : original.filter((lesson) => lesson.course === course.id);
    items.push({ id: `course-${course.id}`, kind: 'course', title: course.name, detail: `${lessons.length} lessons`, href: `/learn/hb-course?course=${encodeURIComponent(course.id)}`, icon: 'course' });
    const topics = new Set<string>();
    for (const lesson of lessons) {
      const topic = findLesson(lesson.id)?.topic;
      if (topic && !topics.has(topic.id)) {
        topics.add(topic.id);
        items.push({ id: `topic-${topic.id}`, kind: 'topic', title: topic.title, detail: course.name, href: `/learn/topic?topic=${encodeURIComponent(topic.id)}`, icon: 'book' });
      }
      items.push({
        id: `lesson-${lesson.id}`, kind: 'lesson', title: lesson.title, icon: 'lesson',
        detail: lesson.group ? `${course.name} · ${lesson.group}` : course.name,
        href: `/learn/hb-lesson?lesson=${encodeURIComponent(lesson.id)}`,
        words: lesson.sections.map((section) => section.title).join(' '),
      });
    }
  }
  for (const course of signLanguageCourses(selection)) {
    const lessons = signCourseLessons(course.id) ?? [];
    items.push({ id: `course-${course.id}`, kind: 'course', title: course.name, detail: `${lessons.length} lessons`, href: `/learn/sign-language?semester=${course.semester}`, icon: 'course', words: 'GSL GhSL deaf signs' });
    for (const lesson of lessons) {
      items.push({
        id: `lesson-${lesson.id}`, kind: 'lesson', title: lesson.title, icon: 'lesson', detail: course.name,
        href: `/learn/sign-language?semester=${course.semester}&lesson=${lesson.id}`,
        words: lesson.videos.flatMap((video) => video.words ?? []).join(' '),
      });
    }
  }
  return items;
}
