import { HB1_ALGEBRA_MOCK_30, HB1_GENETICS_PREVIEW_10 } from '@/data/mock-exams/hb1-batch-1';
import { HB1_COMMSKILLS_MOCK_80 } from '@/data/mock-exams/commskills-mock-80';
import type { Question } from '@/data/questions';

export type ScheduledMock = {
  id: string;
  title: string;
  course: string;
  opensAt: number;
  closesAt: number;
  seconds: number;
  questions: Question[];
  preview: boolean;
};

export const SCHEDULED_MOCKS: readonly ScheduledMock[] = [
  {
    id: 'genetics-preview-2026-12-09',
    title: 'Genetics mock · test run',
    course: 'Basic Medical Genetics',
    opensAt: Date.UTC(2026, 11, 9, 15, 30),
    closesAt: Date.UTC(2026, 11, 10, 15, 30) + 12 * 60 * 60 * 1000,
    seconds: 7 * 60,
    questions: HB1_GENETICS_PREVIEW_10,
    preview: true,
  },
  {
    id: 'algebra-2026-12-09',
    title: 'Algebra mock',
    course: 'Algebra',
    opensAt: Date.UTC(2026, 11, 9, 17, 0),
    closesAt: Date.UTC(2026, 11, 10, 17, 0) + 12 * 60 * 60 * 1000,
    seconds: 60 * 60,
    questions: HB1_ALGEBRA_MOCK_30,
    preview: false,
  },
  {
    id: 'commskills-2026-12-09',
    title: 'Communication Skills mock',
    course: 'Communication Skills',
    opensAt: Date.UTC(2026, 11, 9, 18, 29),
    closesAt: Date.UTC(2026, 11, 9, 18, 29) + 36 * 60 * 60 * 1000,
    seconds: 60 * 60,
    questions: HB1_COMMSKILLS_MOCK_80,
    preview: false,
  },
];

export const mockAttemptKey = (mockId: string) => `scheduled-mock:${mockId}`;
export const mockWindowState = (mock: ScheduledMock, now = Date.now()): 'upcoming' | 'open' | 'closed' =>
  now < mock.opensAt ? 'upcoming' : now < mock.closesAt ? 'open' : 'closed';
