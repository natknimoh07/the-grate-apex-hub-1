import { type ReactNode, useState } from 'react';
import { StyleSheet, View } from 'react-native';

import { CourseCoverImage } from '@/components/learning/course-cover';
import { LegacyCourseTile } from '@/components/learning/legacy-course-tile';
import { useLayoutWidth } from '@/components/side-panel-store';
import { Button } from '@/components/ui/button';
import { Icon } from '@/components/ui/icon';
import { Card, Interactive } from '@/components/ui/interactive';
import { SegmentedControl } from '@/components/ui/segmented-control';
import { Sheet } from '@/components/ui/sheet';
import { Text } from '@/components/ui/text';
import { isWeb, webStyle } from '@/components/ui/web';
import { Radius, Type, type ThemeColors } from '@/constants/theme';
import { ARENA_COLORS } from '@/data/battle-arena-colors';
import { type CourseCover, courseCover } from '@/data/course-covers';
import { firstSize, type PaperKind, sitChoices, type Standing, type YieldPaper } from '@/data/high-yield-rules';
import type { LegacyCourse } from '@/data/legacy-study';
import { FixedPalette, useTheme, useThemedStyles } from '@/hooks/use-theme';

// The pieces of Apex High Yield (high-yield-pages.tsx; owner, 2026-12-31): the picture at the top, a
// course's card, a topic with how often it is asked, a paper, and the sheet that starts one.

/** The exam papers (scripts/high-yield-art/). A changed picture needs a new file name. */
const PAPERS_TALL: CourseCover = { src: '/images/study/high-yield-tall-v1.webp', width: 1000, height: 1000, focus: 'top', alt: 'A stack of exam papers with one question highlighted, a highlighter and a stopwatch' };
const PAPERS_WIDE: CourseCover = { src: '/images/study/high-yield-wide-v1.webp', width: 1800, height: 760, alt: PAPERS_TALL.alt };
/** The desk in the picture, which the banner carries on below and beside it. */
const DESK = '#010118';
const WIDE = 700;

const many = (value: number, one: string) => `${value.toLocaleString()} ${one}${value === 1 ? '' : 's'}`;
const percent = (value: number) => `${Math.round(value * 100)}%`;

/** "40 of 168 answered · 72% right", or null before the first answer. */
export function standingNote({ total, done, score }: Standing): string | null {
  if (!done) return null;
  return [`${done.toLocaleString()} of ${total.toLocaleString()} answered`, score === null ? null : `${percent(score)} right`].filter(Boolean).join(' · ');
}

/** A thin bar of how much has been answered. */
function Answered({ value, label }: { value: Standing; label: string }) {
  const styles = useThemedStyles(createStyles);
  const share = value.total ? value.done / value.total : 0;
  return (
    <View style={styles.track} accessibilityRole="progressbar" accessibilityLabel={label} accessibilityValue={{ min: 0, max: value.total, now: value.done }}>
      <View style={[styles.fill, { width: percent(share) as `${number}%` }, value.done > 0 && styles.fillSome]} />
    </View>
  );
}

/** The page's opening: the exam papers, what is here, and one tap back into an unfinished paper. */
export function HighYieldHero(props: HeroProps) {
  return <FixedPalette value={ARENA_COLORS}><Hero {...props} /></FixedPalette>;
}
type HeroProps = { value: Standing | null; papers: number; resume: { title: string; detail: string; onPress: () => void } | null };

function Hero({ value, papers, resume }: HeroProps) {
  const styles = useThemedStyles(createStyles);
  const wide = useLayoutWidth() >= WIDE;
  return (
    <View style={[styles.hero, wide && styles.heroWide]}>
      <CourseCoverImage cover={wide ? PAPERS_WIDE : PAPERS_TALL} style={wide ? styles.pictureWide : styles.pictureTall} />
      <View style={[StyleSheet.absoluteFill, wide ? styles.veilWide : styles.veilTall]} aria-hidden />
      <View style={[styles.heroText, wide && styles.heroTextWide]}>
        <Text style={styles.heroTitle} accessibilityRole="header">Apex High Yield</Text>
        <Text style={styles.heroLine}>{value ? `${many(value.total, 'question')} from ${many(papers, 'past and predicted paper')}.` : 'Past and predicted papers for your class.'}</Text>
        {value && value.done > 0 ? (
          <View style={styles.heroProgress}>
            <Answered value={value} label="Questions answered" />
            <Text style={styles.heroMeta}>{standingNote(value)}</Text>
          </View>
        ) : null}
        {resume ? (
          <View style={styles.resume}>
            <Button label="Continue" variant="gold" trailing="arrowRight" onPress={resume.onPress} accessibilityLabel={`Continue ${resume.title}, ${resume.detail}`} />
            <View style={styles.flex}>
              <Text style={styles.resumeTitle} numberOfLines={1}>{resume.title}</Text>
              <Text style={styles.heroMeta}>{resume.detail}</Text>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

/** The top of one course's page: its own picture, its name and how far the learner is. */
export function CourseBanner(props: BannerProps) {
  return <FixedPalette value={ARENA_COLORS}><Banner {...props} /></FixedPalette>;
}
type BannerProps = { course: LegacyCourse; value: Standing | null; papers: number; topics: number; resume: HeroProps['resume'] };

function Banner({ course, value, papers, topics, resume }: BannerProps) {
  const styles = useThemedStyles(createStyles);
  const cover = courseCover(course.id);
  // The whole width on a phone; on a wide page at the right only, so a small picture is not blown up.
  const wide = useLayoutWidth() >= WIDE;
  return (
    <View style={[styles.banner, wide && styles.bannerWide]}>
      {cover ? (
        <View style={wide ? styles.bannerSide : StyleSheet.absoluteFill}>
          <CourseCoverImage cover={cover} style={StyleSheet.absoluteFill} />
          <View style={[StyleSheet.absoluteFill, wide ? styles.veilSide : styles.veilBanner]} aria-hidden />
        </View>
      ) : null}
      <View style={[styles.bannerText, wide && styles.heroTextWide]}>
        <Text style={styles.heroMeta}>Apex High Yield · {course.classId}</Text>
        <Text style={styles.heroTitle} accessibilityRole="header">{course.name}</Text>
        <Text style={styles.heroLine}>{value ? [many(value.total, 'question'), many(topics, 'topic'), many(papers, 'paper')].join(' · ') : 'Loading the papers…'}</Text>
        {value && value.done > 0 ? (
          <View style={styles.heroProgress}>
            <Answered value={value} label="Questions answered" />
            <Text style={styles.heroMeta}>{standingNote(value)}</Text>
          </View>
        ) : null}
        {resume ? (
          <View style={styles.resume}>
            <Button label="Continue" variant="gold" trailing="arrowRight" onPress={resume.onPress} accessibilityLabel={`Continue ${resume.title}, ${resume.detail}`} />
            <View style={styles.flex}>
              <Text style={styles.resumeTitle} numberOfLines={1}>{resume.title}</Text>
              <Text style={styles.heroMeta}>{resume.detail}</Text>
            </View>
          </View>
        ) : null}
      </View>
    </View>
  );
}

/** One course: its picture, how much there is, and the topic asked most. */
export function YieldCourseCard({ course, value, papers, top, failed, onPress }: { course: LegacyCourse; value: Standing | null; papers: number; top: string | null; failed: boolean; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const cover = courseCover(course.id);
  const line = failed ? 'Could not be loaded. Check your connection.' : value ? standingNote(value) ?? `${many(value.total, 'question')} · ${many(papers, 'paper')}` : 'Loading…';
  return (
    <Card style={styles.course}>
      <Interactive onPress={onPress} accessibilityRole="link" accessibilityLabel={`${course.name}. ${line}`} style={({ hovered }) => [styles.courseRow, hovered && styles.hovered]}>
        {cover ? <CourseCoverImage cover={cover} style={styles.coursePicture} /> : <View style={[styles.coursePicture, styles.center, { backgroundColor: course.gradient[1] }]}><LegacyCourseTile course={course} size={52} /></View>}
        <View style={styles.courseText}>
          <Text style={styles.courseName} numberOfLines={2}>{course.name}</Text>
          <Text style={styles.meta}>{line}</Text>
          {value ? <Answered value={value} label={`${course.name}, questions answered`} /> : null}
          {top ? <Text style={styles.meta} numberOfLines={2}>Asked most: <Text style={styles.strong}>{top}</Text></Text> : null}
        </View>
        <Icon name="chevronRight" size={18} color={colors.textTertiary} />
      </Interactive>
    </Card>
  );
}

/**
 * A topic in the order papers ask about it. The bar's length is how often it is asked, against the topic
 * asked most; its filled part is how much of it the learner has answered.
 */
export function TopicRow({ rank, title, course, asked, most, value, resume, first, onPress }: { rank: number; title: string; course?: string; asked: number; most: number; value: Standing; resume: string | null; first: boolean; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const extra = value.total - asked;
  const amount = asked === 0 ? `${many(extra, 'question')} in predicted papers` : extra > 0 ? `${many(asked, 'past question')}, ${extra.toLocaleString()} predicted` : many(asked, 'past question');
  const progress = resume ?? (value.done ? [`${value.done.toLocaleString()} answered`, value.score === null ? null : `${percent(value.score)} right`].filter(Boolean).join(' · ') : null);
  const share = value.total ? value.done / value.total : 0;
  return (
    <Interactive onPress={onPress} accessibilityRole="button" accessibilityLabel={`${title}${course ? `, ${course}` : ''}. ${amount}.${progress ? ` ${progress}.` : ''}`} style={({ hovered }) => [styles.topic, !first && styles.ruled, hovered && styles.hovered]}>
      <Text style={[styles.rank, rank <= 3 && styles.rankTop]}>{rank}</Text>
      <View style={styles.topicText}>
        <Text style={styles.topicTitle}>{title}</Text>
        <View style={[styles.weight, { width: `${Math.max(6, most ? (asked / most) * 100 : 6)}%` }]} aria-hidden>
          <View style={[StyleSheet.absoluteFill, styles.weightAsked]} />
          <View style={[styles.weightDone, { width: percent(share) as `${number}%` }, value.done > 0 && styles.fillSome]} />
        </View>
        <Text style={styles.meta}>{course ? `${course} · ${amount}` : amount}</Text>
        {progress ? <Text style={[styles.meta, resume ? styles.resumeNote : styles.strong]}>{progress}</Text> : null}
      </View>
      <Icon name={resume ? 'play' : 'chevronRight'} size={18} color={resume ? colors.primaryText : colors.textTertiary} />
    </Interactive>
  );
}

/** A paper as a small printed booklet with its number on the cover. */
export function PaperCard({ paper, value, resume, onPress }: { paper: YieldPaper; value: Standing; resume: string | null; onPress: () => void }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const line = resume ?? standingNote(value) ?? many(value.total, 'question');
  return (
    <Card style={styles.course}>
      <Interactive onPress={onPress} accessibilityRole="button" accessibilityLabel={`${paper.title}. ${line}`} style={({ hovered }) => [styles.paperRow, hovered && styles.hovered]}>
        <Booklet kind={paper.kind} number={paper.number} />
        <View style={styles.courseText}>
          <Text style={styles.paperTitle}>{paper.title}</Text>
          {paper.detail ? <Text style={styles.meta}>{paper.detail}</Text> : null}
          <Text style={[styles.meta, resume && styles.resumeNote]}>{line}</Text>
          {value.done > 0 ? <Answered value={value} label={`${paper.title}, questions answered`} /> : null}
        </View>
        <Icon name={resume ? 'play' : 'chevronRight'} size={18} color={resume ? colors.primaryText : colors.textTertiary} />
      </Interactive>
    </Card>
  );
}

function Booklet({ kind, number }: { kind: PaperKind; number: number | null }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const predicted = kind === 'predicted';
  return (
    <View style={styles.booklet} aria-hidden>
      <View style={[styles.spine, { backgroundColor: predicted ? colors.accent : colors.primary }]} />
      <View style={styles.leaf}>
        {number === null ? <Icon name="book" size={18} color={colors.textSecondary} /> : <Text style={styles.bookletNumber}>{number}</Text>}
        <View style={styles.rule} />
        <View style={[styles.rule, styles.ruleShort]} />
      </View>
    </View>
  );
}

export type Sitting = { kind: 'topic' | 'paper'; title: string; course: string; value: Standing; thisRound: number; start: (size: number) => void };

/** The last step before the questions: how many, and what to expect. */
export function SitSheet({ sitting, onClose }: { sitting: Sitting | null; onClose: () => void }) {
  // Keeps showing what it showed while it slides away.
  const [shown, setShown] = useState(sitting);
  if (sitting && sitting !== shown) setShown(sitting);
  return shown ? <SitSheetBody key={`${shown.course}:${shown.title}`} sitting={shown} visible={sitting !== null} onClose={onClose} /> : null;
}

function SitSheetBody({ sitting, visible, onClose }: { sitting: Sitting; visible: boolean; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const choices = sitChoices(sitting.value.total, sitting.thisRound);
  const [picked, setPicked] = useState<number | null>(null);
  const size = picked !== null && choices.sizes.includes(picked) ? picked : firstSize(sitting.kind, choices);
  const count = size || choices.left;
  const note = standingNote(sitting.value);
  return (
    <Sheet visible={visible} onClose={onClose} title={sitting.title} subtitle={sitting.course} footer={<Button label={`Start ${many(count, 'question')}`} size="lg" fullWidth trailing="arrowRight" onPress={() => { onClose(); sitting.start(size); }} />}>
      {note ? (
        <View style={styles.sheetProgress}>
          <Answered value={sitting.value} label="Questions answered" />
          <Text style={styles.sheetText}>{note}</Text>
        </View>
      ) : null}
      {choices.sizes.length > 1 ? (
        <View style={styles.sheetPick}>
          <Text style={styles.sheetLabel}>How many questions?</Text>
          <SegmentedControl label="How many questions?" options={choices.sizes.map((value) => ({ value: String(value), label: value ? String(value) : `All ${choices.left}` }))} value={String(size)} onChange={(value) => setPicked(Number(value))} />
        </View>
      ) : null}
      <SheetLine icon="check">Answers come at the end, like the exam.</SheetLine>
      <SheetLine icon="reinforce">{choices.again ? 'You have answered them all. A new round starts with the ones you missed.' : 'Only questions you haven’t had here yet, until they are all done.'}</SheetLine>
    </Sheet>
  );
}

function SheetLine({ icon, children }: { icon: 'check' | 'reinforce'; children: ReactNode }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  return (
    <View style={styles.sheetLine}>
      <Icon name={icon} size={16} color={colors.primaryText} />
      <Text style={[styles.sheetText, styles.flex]}>{children}</Text>
    </View>
  );
}

const veil = (css: string, plain: string) => (isWeb ? webStyle({ backgroundImage: css }) : { backgroundColor: plain });

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    center: { alignItems: 'center', justifyContent: 'center' },
    meta: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    strong: { color: colors.text, fontWeight: '600' },
    resumeNote: { color: colors.primaryText, fontWeight: '600' },
    hovered: { backgroundColor: colors.surfaceMuted },
    track: { height: 6, borderRadius: 3, backgroundColor: colors.track, overflow: 'hidden' },
    fill: { height: 6, borderRadius: 3, backgroundColor: colors.primary },
    // One answer in a thousand still shows.
    fillSome: { minWidth: 6 },

    hero: { borderRadius: Radius.xl, overflow: 'hidden', backgroundColor: DESK, marginBottom: 16 },
    heroWide: { minHeight: 320, justifyContent: 'center' },
    pictureTall: { position: 'absolute', top: 0, left: 0, right: 0, aspectRatio: 1, backgroundColor: DESK },
    pictureWide: { position: 'absolute', top: 0, right: 0, bottom: 0, left: 0, backgroundColor: DESK },
    veilTall: veil('linear-gradient(to bottom, rgba(1,1,24,0) 90px, rgba(1,1,24,.82) 220px, #010118 300px)', 'rgba(1,1,24,0.55)') as object,
    veilWide: veil('linear-gradient(to right, rgba(1,1,24,.9) 0%, rgba(1,1,24,.72) 38%, rgba(1,1,24,0) 62%)', 'rgba(1,1,24,0.45)') as object,
    heroText: { paddingTop: 196, paddingHorizontal: 20, paddingBottom: 20, gap: 8 },
    heroTextWide: { paddingTop: 32, paddingHorizontal: 36, paddingBottom: 32, width: '52%', maxWidth: 560 },
    heroTitle: { ...Type.title1, fontSize: 32, lineHeight: 38, color: colors.text },
    heroLine: { fontSize: 15, lineHeight: 22, color: colors.textSecondary },
    heroProgress: { gap: 6, marginTop: 4 },
    heroMeta: { fontSize: 13, lineHeight: 18, color: colors.textSecondary },
    resume: { flexDirection: 'row', alignItems: 'center', gap: 14, marginTop: 8 },
    resumeTitle: { fontSize: 14.5, lineHeight: 20, fontWeight: '600', color: colors.text },

    banner: { borderRadius: Radius.xl, overflow: 'hidden', backgroundColor: DESK, minHeight: 260, justifyContent: 'flex-end', marginBottom: 16 },
    veilBanner: veil('linear-gradient(to bottom, rgba(1,1,24,.12) 0%, rgba(1,1,24,.7) 45%, rgba(1,1,24,.96) 100%)', 'rgba(1,1,24,0.66)') as object,
    bannerWide: { justifyContent: 'center' },
    bannerSide: { position: 'absolute', top: 0, right: 0, bottom: 0, width: '48%' },
    veilSide: veil('linear-gradient(to right, #010118 0%, rgba(1,1,24,.55) 30%, rgba(1,1,24,0) 65%)', 'rgba(1,1,24,0.3)') as object,
    bannerText: { paddingTop: 96, paddingHorizontal: 20, paddingBottom: 20, gap: 6, maxWidth: 640 },

    course: { padding: 0, gap: 0, overflow: 'hidden', flexGrow: 1 },
    courseRow: { flexDirection: 'row', alignItems: 'center', flexGrow: 1, paddingRight: 14, minHeight: 116 },
    coursePicture: { width: 104, alignSelf: 'stretch' },
    courseText: { flex: 1, minWidth: 0, gap: 6, paddingVertical: 14, paddingHorizontal: 14 },
    courseName: { ...Type.title3, color: colors.text },

    topic: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 14, paddingHorizontal: 16 },
    ruled: { borderTopWidth: 1, borderTopColor: colors.divider },
    rank: { ...Type.numeral, width: 30, fontSize: 20, lineHeight: 26, textAlign: 'center', color: colors.textTertiary },
    rankTop: { color: colors.accentText },
    topicText: { flex: 1, minWidth: 0, gap: 5 },
    topicTitle: { fontSize: 16, lineHeight: 22, fontWeight: '600', color: colors.text },
    weight: { height: 10, borderRadius: 5, overflow: 'hidden' },
    weightAsked: { backgroundColor: colors.primary, opacity: 0.3 },
    weightDone: { height: '100%', backgroundColor: colors.primary },

    paperRow: { flexDirection: 'row', alignItems: 'center', flexGrow: 1, paddingLeft: 14, paddingRight: 14 },
    paperTitle: { fontSize: 15.5, lineHeight: 21, fontWeight: '600', color: colors.text },
    booklet: { width: 48, height: 62, borderRadius: 5, borderWidth: 1, borderColor: colors.borderStrong, overflow: 'hidden', flexDirection: 'row', backgroundColor: colors.surfaceElevated },
    spine: { width: 7 },
    leaf: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 4 },
    bookletNumber: { ...Type.numeral, fontSize: 19, lineHeight: 24, color: colors.text },
    rule: { width: 22, height: 2, borderRadius: 1, backgroundColor: colors.borderStrong },
    ruleShort: { width: 14 },

    sheetProgress: { gap: 8 },
    sheetPick: { gap: 8 },
    sheetLabel: { fontSize: 14, fontWeight: '600', color: colors.text },
    sheetLine: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
    sheetText: { fontSize: 14, lineHeight: 20, color: colors.textSecondary },
  });
}
