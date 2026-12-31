import { Redirect, useLocalSearchParams } from 'expo-router';

import { HighYieldCourse } from '@/components/learning/high-yield-pages';
import { legacyCourse } from '@/data/legacy-study';
import { param, routes } from '@/lib/routes';

// /learn/high-yield?course=<id>[&view=paper]: one course of Apex High Yield.
export default function HighYieldCourseScreen() {
  const params = useLocalSearchParams<Record<string, string | string[]>>();
  const course = legacyCourse(param(params.course));
  return course ? <HighYieldCourse key={course.id} course={course} startOn={param(params.view) === 'paper' ? 'paper' : 'topic'} /> : <Redirect href={routes.highYield()} />;
}
