import { useFocusEffect } from 'expo-router';
import { useCallback, useMemo, useState } from 'react';

import { makeClassSelection } from '@/data/class-curriculum';
import { classNextStep } from '@/data/learning/class-next-step';
import type { NextAction } from '@/data/learning/next-action';
import { legacyCoursesForClass, type LegacyLessonMeta, loadLegacyLessonList, loadLegacySectionProgress } from '@/data/legacy-study';
import type { ProgressData } from '@/data/progress';

/** The next lesson for a class taught from the original app's lessons (HB1); null for every other class. */
export function useClassNextStep(classId: string | undefined, semester: number | undefined, progress: ProgressData): NextAction | null {
  const [lessons, setLessons] = useState<readonly LegacyLessonMeta[]>([]);
  const [sectionsRead, setSectionsRead] = useState<Record<string, number>>({});
  const courses = useMemo(() => legacyCoursesForClass(makeClassSelection(classId, semester)).filter((course) => !course.subject), [classId, semester]);

  // The lists Study and the course pages already load; asked again on coming back, for sections read since.
  useFocusEffect(useCallback(() => {
    if (!courses.length) return;
    let live = true;
    loadLegacyLessonList().then((list) => { if (live) setLessons(list); }).catch(() => undefined);
    loadLegacySectionProgress().then((read) => { if (live) setSectionsRead(read); }).catch(() => undefined);
    return () => { live = false; };
  }, [courses]));

  return useMemo(
    () => (lessons.length ? classNextStep({ courses, lessons, completed: new Set(progress.completedLessons), completedAt: progress.lessonCompletedAt, sectionsRead }) : null),
    [courses, lessons, sectionsRead, progress.completedLessons, progress.lessonCompletedAt],
  );
}
