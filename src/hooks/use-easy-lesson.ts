import { useEffect, useState } from 'react';

import { easyLesson } from '@/data/easy-reading';
import { hb2LessonById } from '@/data/hb2-study';
import type { Lesson } from '@/data/lesson-types';
import { useEasyReading } from '@/data/settings';

/** The lesson in the text the learner chose (Settings → Easy reading). The usual text shows until the other has arrived. */
export function useEasyLesson(lesson: Lesson): Lesson {
  const on = useEasyReading();
  const [easy, setEasy] = useState<{ of: Lesson; lesson: Lesson } | null>(null);
  useEffect(() => {
    const topic = on ? hb2LessonById(lesson.id)?.topic.id : undefined;
    if (!topic) return;
    let live = true;
    void easyLesson(topic, lesson).then((found) => { if (live) setEasy({ of: lesson, lesson: found }); });
    return () => { live = false; };
  }, [on, lesson]);
  return on && easy?.of === lesson ? easy.lesson : lesson;
}
