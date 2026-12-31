import { useEffect, useMemo, useState } from 'react';

import { classLessonCompletion, readClassSelection } from '@/data/class-curriculum';
import { HB1_IDEAS } from '@/data/hb1-ideas';
import { type WeeklyChallenge, weeklyChallenge } from '@/data/learning/weekly-rules';
import { MAX_FREEZES } from '@/data/learning/streak-rules';
import { legacyCoursesForClass } from '@/data/legacy-study';
import { collectWeeklyFreeze, useProgress } from '@/data/progress';
import { useQuestionHistory } from '@/data/question-history';
import { useAuth } from '@/hooks/use-auth';

/** This week's challenge for the learner (rules: data/learning/weekly-rules.ts), and whether its freeze was earned. */
export function useWeeklyChallenge(): WeeklyChallenge & { earned: boolean; freezes: number } {
  const { user } = useAuth();
  const progress = useProgress();
  const answers = useQuestionHistory();
  const [now] = useState(() => Date.now());
  const selection = readClassSelection(user?.user_metadata);
  const classId = selection?.classId;
  const semester = selection?.semester;

  const challenge = useMemo(() => {
    const finished = progress.lessonCompletedAt;
    let lessonsLeft: number | null = null;
    if (selection?.classId === 'HB1') {
      const courses = new Set(legacyCoursesForClass(selection).map((course) => course.id));
      lessonsLeft = Object.entries(HB1_IDEAS).filter(([id, [course]]) => courses.has(course) && !finished[id]).length;
    } else if (selection) {
      const { completed, total } = classLessonCompletion(selection, finished);
      lessonsLeft = total ? total - completed : null;
    }
    return weeklyChallenge({ now, lessonTimes: Object.values(finished), answerTimes: answers.filter((answer) => answer.mode !== 'recall').map((answer) => answer.attemptedAt), lessonsLeft });
    // eslint-disable-next-line react-hooks/exhaustive-deps -- the selection is rebuilt on every render; its class and semester are what matter
  }, [progress.lessonCompletedAt, progress.lessonsCompleted, answers, classId, semester, now]);

  const earned = progress.freezeWeeks.includes(challenge.week);
  const waiting = challenge.complete && !earned && progress.streakFreezes < MAX_FREEZES;
  useEffect(() => {
    if (waiting) void collectWeeklyFreeze(challenge.week).catch(() => undefined);
  }, [waiting, challenge.week]);
  return { ...challenge, earned, freezes: progress.streakFreezes };
}
