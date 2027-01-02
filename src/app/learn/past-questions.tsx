import { Redirect, useLocalSearchParams } from 'expo-router';

import { HighYieldHome } from '@/components/learning/high-yield-pages';
import { param, routes } from '@/lib/routes';

// /learn/past-questions: Apex High Yield. A link to one course (?course=, from before 2026-12-31) goes to its own page.
export default function PastQuestionsScreen() {
  const params = useLocalSearchParams<Record<string, string | string[]>>();
  const course = param(params.course);
  return course ? <Redirect href={routes.highYield(course, param(params.view) === 'paper' ? 'paper' : undefined)} /> : <HighYieldHome />;
}
