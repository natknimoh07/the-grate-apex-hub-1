import { router } from 'expo-router';
import { type ReactNode, useEffect, useMemo, useState } from 'react';
import { StyleSheet, View, useWindowDimensions } from 'react-native';
import { useReducedMotion } from 'react-native-reanimated';

import { CourseCoverImage } from '@/components/learning/course-cover';
import { LegacyCourseTile } from '@/components/learning/legacy-course-tile';
import { CardGrid } from '@/components/ui/card-grid';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { InlineNotice } from '@/components/ui/state-views';
import { ProgressRing } from '@/components/ui/progress-ring';
import { SectionHeader } from '@/components/ui/screen';
import { Text } from '@/components/ui/text';
import { canHover, webStyle } from '@/components/ui/web';
import { CSS_EASE, cssTransition, MOTION } from '@/constants/motion';
import { elevation, Type, type ThemeColors } from '@/constants/theme';
import type { ClassSelection } from '@/data/class-curriculum';
import { hoverGrowth, restHeight } from '@/data/course-card-size';
import { courseCover } from '@/data/course-covers';
import { type LegacyCourse, type LegacyLessonMeta, loadLegacyLessonList } from '@/data/legacy-study';
import { hb2Lessons } from '@/data/hb2-study';
import { usePastQuestions } from '@/data/past-questions';
import { useProgress } from '@/data/progress';
import { signCourseLessons } from '@/data/sign-language';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';
import { continueLesson } from '@/lib/continue-lesson';
import { routes } from '@/lib/routes';

/**
 * A class's courses on Study, side by side (owner, 2026-10-31: a new arrangement, the same in
 * every interface and theme): each card has the course's picture and name, a ring with the
 * share of lessons done, and "Up next" — the first lesson not yet completed, in course order.
 */
export function LegacyCourseList({ courses, selection, headerRight }: { courses: readonly LegacyCourse[]; selection: ClassSelection; headerRight?: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const progress = useProgress();
  const [lessons, setLessons] = useState<LegacyLessonMeta[] | null>(null);
  const [failed, setFailed] = useState(false);
  usePastQuestions(courses.filter((course) => course.subject).map((course) => course.id));
  useEffect(() => {
    let live = true;
    loadLegacyLessonList().then((list) => { if (live) setLessons(list); }).catch(() => { if (live) { setLessons([]); setFailed(true); } });
    return () => { live = false; };
  }, []);
  const completed = useMemo(() => new Set(progress.completedLessons), [progress.completedLessons]);
  const needsList = courses.some((course) => !course.subject);
  // When some courses have a cover picture, the others get a poster in their own colour, so the cards stay the same size.
  const anyCover = courses.some((course) => courseCover(course.id));
  // The picture frame (data/course-card-size.ts): short at rest. With a mouse, pointing at the picture
  // opens it smoothly to show more of it; the card grows over what is below, so nothing on the page moves,
  // and it stays open until the pointer leaves the card.
  const wide = useWindowDimensions().width >= 700;
  const [cardWidth, setCardWidth] = useState(0);
  const [open, setOpen] = useState<number | null>(null);
  // The last card opened stays on top while it closes.
  const [raised, setRaised] = useState<number | undefined>(undefined);
  const reduceMotion = useReducedMotion();
  const rest = restHeight(cardWidth || 340, wide);
  const smooth = (properties: string) => webStyle(cssTransition(properties, reduceMotion ? 0 : MOTION.significant, CSS_EASE.standard));

  return (
    <View style={styles.column}>
      <SectionHeader title="Courses" subtitle={`${selection.classId} · Semester ${selection.semester} · ${courses.length} course${courses.length === 1 ? '' : 's'}`} right={headerRight} style={styles.header} />
      {failed && needsList ? <InlineNotice tone="warning" message="Some lessons could not be loaded. Check your connection, then reopen Study." /> : null}
      <CardGrid minItemWidth={anyCover ? 300 : 250} maxColumns={3} gap={12} raised={raised}>
        {courses.map((course, index) => {
          // Ghanaian Sign Language is video lessons on its own page (data/sign-language.ts).
          const signs = signCourseLessons(course.id);
          const courseHref = signs ? routes.signLanguage(course.semester) : routes.legacyCourse(course.id);
          const own: readonly { id: string; title: string }[] = signs ? signs : course.subject ? hb2Lessons(course.id) : (lessons ?? []).filter((lesson) => lesson.course === course.id);
          const loading = !signs && !course.subject && lessons === null;
          const done = own.filter((lesson) => completed.has(lesson.id)).length;
          const share = own.length ? done / own.length : 0;
          const next = own.find((lesson) => !completed.has(lesson.id));
          const cover = courseCover(course.id);
          const grow = cover && cardWidth && open === index ? hoverGrowth(cardWidth, wide, cover) : 0;
          const poster = { height: rest + grow };
          const body = (
            <View style={styles.body}>
              <Interactive
                onPress={() => router.push(courseHref)}
                accessibilityRole="link"
                accessibilityLabel={`${course.name}. ${loading ? 'Loading lessons' : `${done} of ${own.length} lessons completed`}`}
                style={({ hovered }) => [styles.main, hovered && styles.hovered]}
              >
                <View style={styles.top}>
                  {anyCover ? null : <LegacyCourseTile course={course} size={48} />}
                  <View style={styles.flex}>
                    <Text style={styles.name} numberOfLines={2}>{course.name}</Text>
                    <Text style={anyCover ? styles.descWithCover : styles.desc} numberOfLines={anyCover ? 3 : 2}>{course.desc}</Text>
                  </View>
                </View>
                <View style={styles.stats}>
                  <ProgressRing value={share} size={52} thickness={5} label={`${course.name}: ${Math.round(share * 100)}% of lessons completed`}>
                    <Text style={styles.ringText}>{loading ? '…' : `${Math.round(share * 100)}%`}</Text>
                  </ProgressRing>
                  <View style={styles.flex}>
                    <Text style={styles.count}>{loading ? 'Loading…' : own.length ? `${done} of ${own.length}` : 'No lessons yet'}</Text>
                    {!loading && own.length ? <Text style={styles.meta}>lessons completed</Text> : null}
                  </View>
                  <Icon name="chevronRight" size={18} color={colors.textTertiary} />
                </View>
              </Interactive>
              {next ? (
                <Interactive
                  onPress={() => { if (!signs && course.subject) void continueLesson(next.id); else router.push(signs ? routes.signLesson(next.id) : routes.legacyLesson(next.id)); }}
                  accessibilityRole="link"
                  accessibilityLabel={`Up next in ${course.name}: ${next.title}`}
                  style={({ hovered }) => [styles.next, hovered && styles.hovered]}
                >
                  <View style={styles.flex}>
                    <Text style={styles.nextLabel}>{done ? 'Up next' : 'Start with'}</Text>
                    <Text style={styles.nextTitle} numberOfLines={1}>{next.title}</Text>
                  </View>
                  <Icon name="arrowRight" size={16} color={colors.primaryText} />
                </Interactive>
              ) : own.length ? (
                <View style={styles.next}>
                  <Icon name="check" size={16} color={colors.success} strokeWidth={2.6} />
                  <Text style={[styles.nextTitle, styles.flex]}>Every lesson done</Text>
                </View>
              ) : null}
            </View>
          );
          return (
            <View
              key={course.id}
              style={[styles.cell, { marginBottom: -grow }, smooth('margin-bottom')]}
              onLayout={index === 0 ? (event) => setCardWidth(Math.round(event.nativeEvent.layout.width)) : undefined}
              // react-native-web passes the mouse events through to the page (not in React Native's types).
              {...{ onMouseLeave: () => setOpen((now) => (now === index ? null : now)) }}
            >
            <Card style={[styles.card, smooth('box-shadow, background-color'), grow > 0 && [styles.opened, elevation(colors, 3)]]}>
              {anyCover ? (
                <View {...(cover ? { onMouseEnter: () => { if (canHover()) { setOpen(index); setRaised(index); } } } : {})}>
                <Interactive
                  onPress={() => router.push(courseHref)}
                  accessibilityRole="link"
                  accessibilityLabel={`Open ${course.name}`}
                >
                  {cover ? (
                    <CourseCoverImage cover={cover} style={[styles.poster, poster, smooth('height')]} />
                  ) : (
                    <View style={[styles.poster, poster, styles.posterPlain, { backgroundColor: course.gradient[1] }]} aria-hidden>
                      <LegacyCourseTile course={course} size={96} />
                    </View>
                  )}
                  <View style={[styles.accentLine, { backgroundColor: course.gradient[0] }]} aria-hidden />
                </Interactive>
                </View>
              ) : null}
              {body}
            </Card>
            </View>
          );
        })}
      </CardGrid>
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    // Above the sections that follow, so an opened card in the last row shows over them.
    column: { gap: 12, zIndex: 1 },
    cell: { flexGrow: 1 },
    // Solid while open: Legacy's cards are see-through, and this one lies over others.
    opened: { backgroundColor: colors.surfaceElevated },
    header: { marginTop: 6 },
    card: { padding: 0, gap: 0, overflow: 'hidden', flexGrow: 1 },
    main: { padding: 16, gap: 16, flexGrow: 1 },
    // A course with a cover picture (data/course-covers.ts) is a poster card: the whole picture on top
    // (it fills the frame; the edges of a tall or wide picture are cropped), the details below.
    poster: { width: '100%' },
    posterPlain: { alignItems: 'center', justifyContent: 'center' },
    accentLine: { height: 3 },
    body: { flexGrow: 1 },
    descWithCover: { fontSize: 13, lineHeight: 19, color: colors.textSecondary, marginTop: 2 },
    hovered: { backgroundColor: colors.surfaceMuted },
    top: { flexDirection: 'row', alignItems: 'flex-start', gap: 12 },
    name: { ...Type.title3, color: colors.text },
    desc: { fontSize: 13, lineHeight: 18, minHeight: 36, color: colors.textSecondary, marginTop: 2 },
    stats: { flexDirection: 'row', alignItems: 'center', gap: 12 },
    ringText: { fontSize: 13, fontWeight: '800', color: colors.text },
    count: { fontSize: 16, fontWeight: '800', color: colors.text },
    meta: { fontSize: 12, color: colors.textSecondary },
    next: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 12, paddingHorizontal: 16, borderTopWidth: 1, borderTopColor: colors.border },
    nextLabel: { fontSize: 11.5, fontWeight: '700', color: colors.primaryText },
    nextTitle: { fontSize: 13.5, fontWeight: '600', color: colors.text },
  });
}
