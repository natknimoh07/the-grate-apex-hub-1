import { useEffect, useState } from 'react';

import { loadLegacyLessonList } from '@/data/legacy-study';

/** The names of HB1 lessons, by id. HB2 names are in the app; HB1's list is the one Study already reads. */
export function useHb1Titles(ids: readonly string[]) {
  const [titles, setTitles] = useState<Record<string, string>>({});
  const wanted = ids.join();
  useEffect(() => {
    if (!wanted) return;
    let live = true;
    loadLegacyLessonList()
      .then((list) => { if (live) setTitles(Object.fromEntries(list.filter((lesson) => wanted.split(',').includes(lesson.id)).map((lesson) => [lesson.id, lesson.title]))); })
      .catch(() => undefined);
    return () => { live = false; };
  }, [wanted]);
  return titles;
}
