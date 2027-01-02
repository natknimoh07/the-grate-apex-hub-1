// A picture in the reading, like the pictures beside the text of an
// encyclopaedia article (owner, 2026-10-31). Data: data/illustrations.ts.
//   IllustrationFigure  one picture with its caption and credit (a real
//                       dissection photo stays blurred until tapped)
//   BesidePicture       sets a picture at the right on wide web screens, with
//                       the words beside it and then under it
//   WithIllustrations   lays a section's text and its pictures out together
import { LIVE_SITE } from '@/lib/live-site';
import { Image } from 'expo-image';
import { Fragment, useState, type ReactNode } from 'react';
import { Linking, Platform, StyleSheet, useWindowDimensions, View } from 'react-native';

import { useLayoutWidth } from '@/components/side-panel-store';
import { Sheet } from '@/components/ui/sheet';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { ZoomPane } from '@/components/ui/zoom-pane';
import { webStyle } from '@/components/ui/web';
import { Paper, Radius, Type, type ThemeColors } from '@/constants/theme';
import type { Illustration } from '@/data/illustrations';
import { placeFor } from '@/data/picture-flow';
import { useThemedStyles } from '@/hooks/use-theme';

export const uriOf = (src: string) => (Platform.OS === 'web' || /^https?:\/\//i.test(src) ? src : `${LIVE_SITE}${src}`);

// Wide enough for text and a picture side by side (the lesson page also has
// its outline column on desktop, so this is the window, not the text column).
export const SIDE_BY_SIDE = 1180;
const SIDE_WIDTH = 320;
// Lecture-slide picture pages (data/slide-pictures.ts): the picture is the page's
// subject (owner, 2026-11-12), so it gets a wider column.
export const SLIDE_SIDE_WIDTH = 420;

const PHONE = 700;
/** The tallest an opened picture gets; wider and taller screens do not make it larger than this. */
const BIG_MAX = 440;

export function IllustrationFigure({ item, side = false }: { item: Illustration; side?: boolean }) {
  const styles = useThemedStyles(createStyles);
  const [open, setOpen] = useState(false);
  // Photos of real bodies (data/cadaver-photos.ts) stay blurred until the learner taps "Show".
  const [shown, setShown] = useState(!item.realSpecimen);
  const ratio = item.width / item.height;
  // On a phone the words on a 600-wide drawing are too small to read at 330: the opened picture
  // can be pinched larger (components/ui/zoom-pane.tsx).
  const phone = useLayoutWidth() < PHONE;
  return (
    <View style={[styles.figure, side && styles.figureSide]}>
      <Interactive
        onPress={() => (shown ? setOpen(true) : setShown(true))}
        accessibilityRole="imagebutton"
        accessibilityLabel={shown ? `${item.caption} Opens the picture larger.` : 'Photo of a real human dissection, hidden. Shows the photo.'}
        style={styles.frame}
      >
        <View style={[styles.box, { aspectRatio: ratio, maxHeight: side ? 420 : 380 }]}>
          <Image source={{ uri: uriOf(item.src) }} style={StyleSheet.absoluteFill} contentFit="contain" transition={150} blurRadius={shown ? 0 : 40} accessibilityIgnoresInvertColors />
          {shown ? null : (
            <View style={styles.cover}>
              <Text style={styles.coverTitle}>Real dissection photo</Text>
              <Text style={styles.coverText}>A photo of a donated human body. Tap to show it.</Text>
            </View>
          )}
        </View>
      </Interactive>
      {phone && shown ? <Text style={styles.enlarge}>Tap the picture to enlarge it</Text> : null}
      <Text style={styles.caption}>
        {item.label ? <Text style={styles.label}>{`${item.label}  `}</Text> : null}
        {item.caption}
      </Text>
      {item.note ? (
        <View style={styles.note}>
          <Text style={styles.noteTitle}>What to notice</Text>
          <Text style={styles.noteText}>{item.note}</Text>
        </View>
      ) : null}
      {/* Drawings made for the app (e.g. the chemistry structures) have no outside source to open. */}
      {item.sourceUrl ? (
        <View style={styles.creditRow}>
          <Interactive onPress={() => void Linking.openURL(item.sourceUrl).catch(() => undefined)} accessibilityRole="link" style={styles.creditLink}>
            <Text style={styles.credit}>{`${item.realSpecimen ? 'Photo' : 'Image'}: ${item.credit}`}</Text>
          </Interactive>
          {/* CC BY-SA asks for a link to the licence itself. */}
          {item.licenseUrl ? (
            <Interactive onPress={() => void Linking.openURL(item.licenseUrl!).catch(() => undefined)} accessibilityRole="link">
              <Text style={styles.credit}>Licence</Text>
            </Interactive>
          ) : null}
        </View>
      ) : (
        <Text style={[styles.credit, styles.creditPlain]}>{`Image: ${item.credit}`}</Text>
      )}
      <PictureSheet item={item} visible={open} onClose={() => setOpen(false)} />
    </View>
  );
}

/**
 * A picture opened with its caption and note: by tapping it, or its small number in the words (legacy-blocks.tsx).
 * The whole picture shows at once, without scrolling (owner, 2027-01-02), about the size it has in the lessons;
 * two fingers, a double tap or + make it larger.
 */
export function PictureSheet({ item, visible, onClose }: { item: Illustration; visible: boolean; onClose: () => void }) {
  const styles = useThemedStyles(createStyles);
  const { height: windowHeight } = useWindowDimensions();
  // Room is left for the pop-up's title, the zoom buttons and the caption.
  const tallest = Math.round(Math.min(BIG_MAX, windowHeight * 0.5));
  return (
    <Sheet visible={visible} onClose={onClose} title="Picture" subtitle={item.credit} width={760}>
      <ZoomPane>
        <View style={[styles.big, { aspectRatio: item.width / item.height, maxHeight: tallest, maxWidth: Math.round((tallest * item.width) / item.height) }]}>
          <Image source={{ uri: uriOf(item.src) }} style={StyleSheet.absoluteFill} contentFit="contain" accessibilityLabel={item.caption} />
        </View>
      </ZoomPane>
      <Text style={styles.bigCaption}>{item.label ? `${item.label}. ` : ''}{item.caption}</Text>
      {item.note ? <Text style={styles.bigNote}>{item.note}</Text> : null}
    </Sheet>
  );
}

/** Are pictures set beside the words here? (Text wrapping round a picture exists only on the web.) */
export const usePicturesBeside = () => useLayoutWidth() >= SIDE_BY_SIDE && Platform.OS === 'web';

/** Holds words and the pictures among them, so the words run round a picture and then under it at the full width. */
export const wrapRoot = webStyle({ display: 'flow-root' });
/** A list, or anything else made of pieces, whose pieces each take the room there is beside or under a picture. */
// (`alignContent`: a box with any other value counts as one solid block, kept narrow from top to bottom.)
export const wrapPieces = webStyle({ display: 'block', alignContent: 'normal' });

/** One picture among the words: at the right with the words round it (`beside`), or on its own line. The views are the same either way. */
export function BesidePicture({ item, beside, width = SIDE_WIDTH }: { item: Illustration; beside: boolean; width?: number }) {
  return (
    // Drawn above the words' own boxes, which reach under it and would take its taps.
    <View style={beside ? [webStyle({ float: 'right', clear: 'both' }), { width, maxWidth: '46%', marginLeft: 22, marginBottom: 10, zIndex: 1 }] : null}>
      <IllustrationFigure item={item} side={beside} />
    </View>
  );
}

/**
 * A reading section's text with its pictures: spread through the paragraphs from the first one on.
 * On wide web screens the words, and what comes after them (`children`), run round each picture.
 */
export function WithIllustrations({ items, paragraphs, children }: { items: Illustration[]; paragraphs: ReactNode[]; children?: ReactNode }) {
  const beside = usePicturesBeside();
  const pictureAt = (at: number) => items.filter((_, i) => placeFor(i, items.length, Math.max(1, paragraphs.length)) === at)
    .map((item) => <BesidePicture key={item.src} item={item} beside={beside} width={item.slide ? SLIDE_SIDE_WIDTH : SIDE_WIDTH} />);
  return (
    <View style={beside && items.length ? wrapRoot : null}>
      {paragraphs.length ? paragraphs.map((paragraph, i) => <Fragment key={i}>{paragraph}{pictureAt(i)}</Fragment>) : pictureAt(0)}
      {children}
    </View>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    figure: { marginVertical: 10, gap: 4, alignSelf: 'stretch' },
    figureSide: { marginVertical: 2 },
    frame: { borderRadius: Radius.md, overflow: 'hidden' },
    box: { width: '100%', alignSelf: 'center', borderRadius: Radius.md, overflow: 'hidden', backgroundColor: Paper, borderWidth: 1, borderColor: colors.border },
    caption: { ...Type.caption, color: colors.textSecondary, lineHeight: 18 },
    label: { fontWeight: '700', color: colors.text },
    note: { gap: 3, marginTop: 4, paddingVertical: 8, paddingHorizontal: 10, borderLeftWidth: 3, borderLeftColor: colors.accentText, backgroundColor: colors.surfaceMuted, borderRadius: Radius.sm },
    noteTitle: { fontSize: 11, fontWeight: '700', letterSpacing: 0.6, color: colors.accentText, textTransform: 'uppercase' },
    noteText: { fontSize: 13, lineHeight: 20, color: colors.text },
    bigNote: { ...Type.callout, color: colors.text, marginTop: 8 },
    credit: { fontSize: 11, color: colors.textTertiary, textDecorationLine: 'underline' },
    creditLink: { maxWidth: '100%' },
    creditRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
    cover: { position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, alignItems: 'center', justifyContent: 'center', padding: 16, gap: 4, backgroundColor: 'rgba(0,0,0,0.35)' },
    coverTitle: { fontSize: 15, fontWeight: '700', color: '#fff', textAlign: 'center' },
    coverText: { fontSize: 13, color: '#fff', textAlign: 'center' },
    creditPlain: { textDecorationLine: 'none' },
    big: { width: '100%', alignSelf: 'center', backgroundColor: Paper, borderRadius: Radius.md, overflow: 'hidden' },
    enlarge: { ...Type.caption, color: colors.textSecondary, marginVertical: 2 },
    bigCaption: { ...Type.callout, color: colors.textSecondary, marginTop: 10 },
  });
}
