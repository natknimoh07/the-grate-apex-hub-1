import { Image } from 'expo-image';
import { ExplainPoint } from '@/components/learning/explain-point';
import { BesidePicture, PictureSheet, SLIDE_SIDE_WIDTH, usePicturesBeside, wrapPieces, wrapRoot } from '@/components/learning/illustration';
import { emphasisColor } from '@/data/emphasis';
import { figureNumber } from '@/data/figure-refs';
import { flowBlocks } from '@/data/picture-flow';
import { webStyle } from '@/components/ui/web';
import { FactCards, FlowChart, KeyFacts, QuestionsAnswered, Remember } from '@/components/learning/reading-shapes';
import { FigureExplorer } from '@/components/learning/figure-view';
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { Linking, Platform, ScrollView, StyleSheet, type TextStyle, View, type ViewStyle } from 'react-native';
import { SvgXml } from 'react-native-svg';

import { Icon } from '@/components/ui/icon';
import { Interactive } from '@/components/ui/interactive';
import { Text } from '@/components/ui/text';
import { Fonts, Type, type ThemeColors } from '@/constants/theme';
import { type Block, loadLegacyImage, parseRich, plainText, type Run } from '@/data/legacy-study';
import { fitsBeside, tableColumnWidths } from '@/data/table-layout';
import { useExperience } from '@/hooks/use-experience';
import { useTheme, useThemedStyles } from '@/hooks/use-theme';

// The original app's lesson blocks (old-reference/src/screens/LessonBlocks.tsx),
// drawn with this app's colours and type: paragraphs, headings, lists, tables,
// key terms, coloured boxes, steps, cards, figures and video links. Underlined
// words show their meaning when tapped.

export const TermContext = createContext<(word: string, meaning: string) => void>(() => {});
/** Opens a picture of the section by its number ("2.1"). Without it the small numbers are not drawn. */
const FigureRefContext = createContext<((number: string) => void) | null>(null);

const SUB: Record<string, string> = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉', '+': '₊', '-': '₋', '−': '₋', '=': '₌', '(': '₍', ')': '₎', a: 'ₐ', e: 'ₑ', o: 'ₒ', x: 'ₓ', h: 'ₕ', k: 'ₖ', l: 'ₗ', m: 'ₘ', n: 'ₙ', p: 'ₚ', s: 'ₛ', t: 'ₜ' };
const SUP: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '+': '⁺', '-': '⁻', '−': '⁻', '=': '⁼', '(': '⁽', ')': '⁾', n: 'ⁿ', i: 'ⁱ' };
const script = (text: string, map: Record<string, string>) => {
  const out = Array.from(text).map((c) => map[c]);
  return out.every(Boolean) ? out.join('') : null;
};

export function Rich({ x, style }: { x: string; style?: object | object[] }) {
  const runs = useMemo(() => parseRich(x), [x]);
  return (
    <Text style={style}>
      <Runs runs={runs} style={style} />
    </Text>
  );
}

function Runs({ runs, style }: { runs: readonly Run[]; style?: object | object[] }) {
  const colors = useTheme();
  const tip = useContext(TermContext);
  const emphasis = emphasisColor(colors);
  return (
    <>
      {runs.map((run: Run, i) => {
        if (run.fig) return <FigureMark key={i} number={run.fig} follows={Boolean(runs[i - 1]?.fig)} />;
        if (run.frac) return <Fraction key={i} num={run.frac.num} den={run.frac.den} style={style} />;
        let text = run.t;
        const st: Record<string, unknown> = {};
        if (run.sub || run.sup) {
          const mapped = script(text, run.sub ? SUB : SUP);
          if (mapped) text = mapped;
          else st.fontSize = 11;
        }
        if (run.b) {
          st.fontWeight = '700';
          if (emphasis) st.color = emphasis; // dark themes (data/emphasis.ts)
        }
        if (run.i) st.fontStyle = 'italic';
        // A lesson's line to remember (==…== in the lesson text, data/lesson-marks.ts): a soft marker colour.
        if (run.hl) st.backgroundColor = colors.accentSubtle;
        if (run.term) {
          return (
            <Text key={i} style={[st, { color: colors.primaryText, textDecorationLine: 'underline', textDecorationStyle: 'dotted' }]} onPress={() => tip(run.t, run.term!)} accessibilityRole="button" accessibilityHint="Shows the meaning">
              {text}
            </Text>
          );
        }
        return (
          <Text key={i} style={st}>
            {text}
          </Text>
        );
      })}
    </>
  );
}

/**
 * The small raised number after words a picture shows; tapping it opens that picture. On the web it is drawn by
 * the page's styling (global.css), not as letters, so it never joins copied, highlighted or spoken text, and
 * it does not change the line's height.
 * (A link, not a button: the web draws a button as a box of its own, which can part from its word at a line's end.)
 */
function FigureMark({ number, follows }: { number: string; follows: boolean }) {
  const colors = useTheme();
  const open = useContext(FigureRefContext);
  if (!open) return null;
  const web = Platform.OS === 'web' ? { dataSet: { figref: number } } : null;
  return (
    <Text {...web} style={{ color: colors.primaryText }} onPress={() => open(number)} accessibilityRole="link" accessibilityLabel={`Figure ${number}`} accessibilityHint="Opens the picture">
      {web ? null : `${follows ? '˒' : ''}${number.split('.').map((part) => script(part, SUP)).join('·')}`}
    </Text>
  );
}

// The text's font, size and colour, without its spacing (a paragraph's margin must not repeat inside a fraction).
const TEXT_KEYS = ['color', 'fontFamily', 'fontSize', 'fontStyle', 'fontWeight', 'letterSpacing'] as const;

/** A fraction in a line of text: the numerator over a bar over the denominator, the bar level with the middle of the line. */
function Fraction({ num, den, style }: { num: readonly Run[]; den: readonly Run[]; style?: object | object[] }) {
  const flat = (StyleSheet.flatten(style) ?? {}) as TextStyle;
  const text: TextStyle = {};
  for (const key of TEXT_KEYS) if (flat[key] !== undefined) (text as Record<string, unknown>)[key] = flat[key];
  const size = typeof flat.fontSize === 'number' ? flat.fontSize : 15;
  text.fontSize = Math.round(size * 0.92 * 10) / 10;
  text.lineHeight = Math.round(size * 1.3);
  const label = `${num.map((run) => run.t).join('')} over ${den.map((run) => run.t).join('')}`;
  return (
    <View style={fractionStyles.box} accessible accessibilityLabel={label}>
      <Text style={[text, fractionStyles.part]}><Runs runs={num} style={style} /></Text>
      <View style={[fractionStyles.bar, { backgroundColor: (flat.color as string | undefined) ?? '#888' }]} />
      <Text style={[text, fractionStyles.part]}><Runs runs={den} style={style} /></Text>
    </View>
  );
}

const fractionStyles = StyleSheet.create({
  // A box inside text sits in the line on the web (react-native-web gives it display: inline-flex);
  // "middle" puts the bar near the middle of the letters around it.
  box: { flexDirection: 'column', alignItems: 'center', marginHorizontal: 3, marginVertical: 2, verticalAlign: 'middle' } as ViewStyle,
  part: { textAlign: 'center', paddingHorizontal: 2 },
  bar: { alignSelf: 'stretch', height: 1, marginVertical: 1 },
});

function Figure({ block }: { block: Extract<Block, { k: 'fig' }> }) {
  const styles = useThemedStyles(createStyles);
  const [uri, setUri] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    let live = true;
    if (block.img) {
      void loadLegacyImage(block.img).then((value) => {
        if (!live) return;
        if (value) setUri(value);
        else setFailed(true);
      });
    }
    return () => { live = false; };
  }, [block.img]);
  let ratio = block.w && block.h ? block.w / block.h : 1.5;
  if (block.svg) {
    const m = /viewBox="([\d.\s-]+)"/.exec(block.svg);
    if (m) {
      const v = m[1].trim().split(/\s+/).map(Number);
      if (v[2] && v[3]) ratio = v[2] / v[3];
    }
  }
  if (block.svg && failed) return null;
  return (
    <View style={styles.fig}>
      <View style={[styles.figBox, { aspectRatio: ratio, maxHeight: 520 }]}>
        {block.svg ? (
          <SvgXml xml={block.svg} width="100%" height="100%" onError={() => setFailed(true)} />
        ) : uri ? (
          <Image source={{ uri }} style={StyleSheet.absoluteFill} contentFit="contain" accessibilityLabel={block.alt || block.cap || 'Lesson figure'} />
        ) : (
          <Text style={styles.muted}>{failed ? 'Picture not available' : 'Loading picture…'}</Text>
        )}
      </View>
      {block.cap || block.alt ? <Rich x={block.cap || block.alt || ''} style={styles.cap} /> : null}
    </View>
  );
}

/** A cell with its small picture numbers as letters, so its column leaves room for them. */
const withNumbers = (cell: string) => cell.replace(/<fig d="([^"]+)"><\/fig>/g, '$1');

/** A lesson table whose columns share the reading width (data/table-layout.ts); it scrolls sideways only when they cannot fit. */
export function LessonTable({ head, rows }: { head: readonly string[]; rows: readonly { c: readonly string[] }[] }) {
  const styles = useThemedStyles(createStyles);
  const [available, setAvailable] = useState(0);
  const count = Math.max(head.length, ...rows.map((row) => row.c.length));
  const widths = useMemo(() => {
    const columns = Array.from({ length: count }, (_, k) => [head[k] ?? '', ...rows.map((row) => row.c[k] ?? '')].map((cell) => plainText(withNumbers(cell))));
    // The table's 1 px border on each side.
    return tableColumnWidths(columns, available - 2);
  }, [head, rows, count, available]);
  return (
    <ScrollView
      horizontal
      style={styles.tableWrap}
      showsHorizontalScrollIndicator
      onLayout={(event) => {
        const width = Math.floor(event.nativeEvent.layout.width);
        if (Math.abs(width - available) > 1) setAvailable(width);
      }}
    >
      <View style={styles.table}>
        {head.length ? (
          <View style={[styles.tr, styles.thRow]}>
            {head.map((h, j) => (
              <View key={j} style={[styles.cell, { width: widths[j] }, j === count - 1 && styles.cellLast]}>
                {/* Already bold: a bold word's own colour would be lost on the blue (data/emphasis.ts). */}
                <Rich x={h.replace(/<\/?b>/g, '')} style={styles.th} />
              </View>
            ))}
          </View>
        ) : null}
        {rows.map((row, j) => (
          <View key={j} style={[styles.tr, j % 2 === 1 && styles.trAlt]}>
            {row.c.map((c, k) => (
              <View key={k} style={[styles.cell, { width: widths[k] }, k === count - 1 && styles.cellLast]}>
                <Rich x={c} style={styles.td} />
              </View>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}

function tone(colors: ThemeColors, name?: string) {
  if (name === 'red' || name === 'trap') return colors.error;
  if (name === 'life') return colors.success;
  if (name === 'gold' || name === 'sign' || name === 'recall' || name === 'formula' || name === 'mnemonic') return colors.accentText;
  return colors.primaryText;
}

type IllusBlock = Extract<Block, { k: 'illus' }>;
const toIllustration = (b: IllusBlock) => ({ src: b.src, width: b.w, height: b.h, caption: plainText(b.cap), credit: b.credit, sourceUrl: b.url, label: b.num, note: b.note && plainText(b.note), licenseUrl: b.lic, realSpecimen: b.real });

/**
 * A section's blocks, set like a textbook page (owner, 2026-12-26): on wide web screens a picture sits at the
 * right, the words run beside it and then use the full width under it (data/picture-flow.ts). `inside`: the
 * blocks of a box, step or card, too narrow for that. The views are the same at every width.
 */
export function LegacyBlocks({ blocks, inside = false }: { blocks: readonly Block[]; inside?: boolean }) {
  const wraps = usePicturesBeside() && !inside && blocks.some((b) => b.k === 'illus' && !b.tap);
  // Pictures that open only from their small number are not drawn in the page.
  const flow = useMemo(() => flowBlocks(blocks.filter((b) => !(b.k === 'illus' && b.tap))), [blocks]);
  // The picture whose small number in the words was tapped.
  const [shown, setShown] = useState<IllusBlock | null>(null);
  const [visible, setVisible] = useState(false);
  const openFigure = useCallback((number: string) => {
    const picture = blocks.find((b): b is IllusBlock => b.k === 'illus' && figureNumber(b.num) === number);
    if (!picture) return;
    setShown(picture);
    setVisible(true);
  }, [blocks]);
  if (inside) return <BlockList blocks={flow} wraps={false} />;
  return (
    <FigureRefContext.Provider value={openFigure}>
      <View style={wraps ? wrapRoot : null}><BlockList blocks={flow} wraps={wraps} /></View>
      {shown ? <PictureSheet item={toIllustration(shown)} visible={visible} onClose={() => setVisible(false)} /> : null}
    </FigureRefContext.Provider>
  );
}

// "Guess first, then tap to reveal": the answer stays hidden until tapped (micrograph atlas pages).
function RevealBlock({ title, blocks }: { title: string; blocks: readonly Block[] }) {
  const styles = useThemedStyles(createStyles);
  const colors = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <View style={[styles.box, { borderLeftColor: colors.accentText }]}>
      <Interactive onPress={() => setOpen((value) => !value)} accessibilityRole="button" accessibilityState={{ expanded: open }} style={styles.revealHead}>
        <Rich x={title} style={[styles.boxTitle, styles.revealTitle, { color: colors.accentText }]} />
        <Text style={[styles.revealHint, { color: colors.accentText }]}>{open ? 'Hide' : 'Tap to reveal'}</Text>
      </Interactive>
      {open ? <LegacyBlocks blocks={blocks} inside /> : null}
    </View>
  );
}

/** Starts below the picture, with the whole width. */
const underPicture = webStyle({ clear: 'both' });
/** A table that is too big to sit beside a picture. Its heading goes under the picture with it. */
function needsWidth(block?: Block): boolean {
  if (block?.k !== 'table') return false;
  const count = Math.max(block.head.length, ...block.rows.map((row) => row.c.length));
  return !fitsBeside(Array.from({ length: count }, (_, k) => [block.head[k] ?? '', ...block.rows.map((row) => row.c[k] ?? '')].map((cell) => plainText(cell))));
}

function BlockList({ blocks, wraps }: { blocks: readonly { block: Block; beside: boolean }[]; wraps: boolean }) {
  const styles = useThemedStyles(createStyles);
  // Originate: lesson text is set in Source Serif, like a textbook (docs/design-system.md).
  const serif = useExperience() === 'originate' ? styles.serif : null;
  const colors = useTheme();
  return (
    <>
      {blocks.map(({ block: b, beside }, i) => {
        switch (b.k) {
          case 'p':
            return <Rich key={i} x={b.x} style={serif ? [b.lede ? styles.lede : styles.p, serif] : b.lede ? styles.lede : styles.p} />;
          case 'h':
            return <Rich key={i} x={`<b>${b.x.replace(/<\/?b>/g, '')}</b>`} style={[b.l === 3 ? styles.h3 : styles.h4, wraps && needsWidth(blocks[i + 1]?.block) && underPicture]} />;
          case 'ul':
            return (
              <View key={i} style={[styles.list, wraps && wrapPieces]}>
                {b.items.map((item, j) => (
                  <View key={j}>
                    <View style={styles.li}>
                      <Text style={styles.bullet}>{b.ol ? `${j + 1}.` : item.startsWith('– ') ? '' : '•'}</Text>
                      <Rich x={item} style={serif ? [styles.p, styles.liText, serif] : [styles.p, styles.liText]} />
                    </View>
                    {b.asked ? <ExplainPoint point={item} /> : null}
                  </View>
                ))}
              </View>
            );
          case 'flow':
            return <View key={i} style={wraps ? wrapPieces : null}><FlowChart steps={b.steps} /></View>;
          case 'facts':
            return <View key={i} style={wraps ? wrapPieces : null}><FactCards cards={b.cards} /></View>;
          case 'qa':
            return <View key={i} style={wraps ? wrapPieces : null}><QuestionsAnswered items={b.items} /></View>;
          case 'keys':
            return <View key={i} style={wraps ? wrapPieces : null}><KeyFacts rows={b.pairs} /></View>;
          case 'remember':
            return <View key={i} style={wraps ? wrapPieces : null}><Remember x={b.x} /></View>;
          case 'table':
            return wraps && needsWidth(b)
              ? <View key={i} style={underPicture}><LessonTable head={b.head} rows={b.rows} /></View>
              : <LessonTable key={i} head={b.head} rows={b.rows} />;
          case 'term':
            return (
              <View key={i} style={styles.term}>
                <Rich x={b.name} style={styles.termName} />
                <Rich x={b.def} style={styles.termDef} />
              </View>
            );
          case 'box': {
            const color = tone(colors, b.tone);
            return (
              <View key={i} style={[styles.box, { borderLeftColor: color }]}>
                {b.title ? <Rich x={b.title} style={[styles.boxTitle, { color }]} /> : null}
                <LegacyBlocks blocks={b.blocks} inside />
              </View>
            );
          }
          case 'reveal':
            return <RevealBlock key={i} title={b.title} blocks={b.blocks} />;
          case 'step':
            return (
              <View key={i} style={styles.step}>
                <View style={styles.stepNum}>
                  <Text style={styles.stepNumText}>{b.n}</Text>
                </View>
                <View style={styles.flex}>
                  <Rich x={b.title} style={styles.stepTitle} />
                  {b.blocks ? <LegacyBlocks blocks={b.blocks} inside /> : null}
                  {b.tags?.length ? (
                    <View style={styles.tags}>
                      {b.tags.map((tag, j) => (
                        <View key={j} style={styles.pill}>
                          <Text style={styles.pillText}>{tag}</Text>
                        </View>
                      ))}
                    </View>
                  ) : null}
                </View>
              </View>
            );
          case 'cards':
            return (
              <View key={i} style={wraps ? wrapPieces : null}>
                {b.items.map((card, j) => (
                  <View key={j} style={styles.card}>
                    {card.title ? <Rich x={card.title} style={styles.cardTitle} /> : null}
                    <LegacyBlocks blocks={card.blocks} inside />
                  </View>
                ))}
              </View>
            );
          case 'video':
            return (
              <Interactive key={i} onPress={() => void Linking.openURL(b.url).catch(() => {})} accessibilityRole="link" style={styles.video}>
                <View style={styles.videoIcon}>
                  <Icon name="play" size={18} color={colors.onPrimary} filled />
                </View>
                <View style={styles.flex}>
                  {b.tag ? <Text style={styles.muted}>{b.tag}</Text> : null}
                  <Rich x={b.title} style={styles.cardTitle} />
                  <Rich x={b.desc} style={[styles.p, styles.videoDesc]} />
                </View>
              </Interactive>
            );
          case 'fig':
            return <Figure key={i} block={b} />;
          case 'lfig':
            return <FigureExplorer key={i} figureId={b.id} />;
          case 'illus':
            return <BesidePicture key={i} item={toIllustration(b)} beside={wraps && beside} width={SLIDE_SIDE_WIDTH} />;
          default:
            return null;
        }
      })}
    </>
  );
}

function createStyles(colors: ThemeColors) {
  return StyleSheet.create({
    flex: { flex: 1, minWidth: 0 },
    // `block`: so a paragraph's lines run round a picture and then under it (components/learning/illustration.tsx).
    p: { ...webStyle({ display: 'block' }), ...Type.body, fontSize: 15.5, lineHeight: 25, color: colors.text, marginBottom: 12 },
    serif: { fontFamily: Fonts.serif, fontSize: 17, lineHeight: 28 },
    lede: { ...webStyle({ display: 'block' }), fontSize: 17, lineHeight: 27, color: colors.text, marginBottom: 14, fontWeight: '600' },
    h3: { ...webStyle({ display: 'block' }), ...Type.title3, color: colors.text, marginTop: 8, marginBottom: 8 },
    h4: { ...webStyle({ display: 'block' }), fontSize: 15.5, fontWeight: '700', color: colors.primaryText, marginTop: 6, marginBottom: 6 },
    muted: { fontSize: 12, color: colors.textTertiary },
    list: { marginBottom: 12 },
    li: { flexDirection: 'row', marginBottom: 6 },
    liText: { flex: 1, marginBottom: 0 },
    bullet: { width: 22, fontSize: 15.5, lineHeight: 25, fontWeight: '700', color: colors.primaryText },
    tableWrap: { marginBottom: 14 },
    table: { borderColor: colors.border, borderWidth: 1, borderRadius: 10, overflow: 'hidden' },
    tr: { flexDirection: 'row' },
    thRow: { backgroundColor: colors.primary },
    trAlt: { backgroundColor: colors.surfaceMuted },
    cell: { padding: 10, borderColor: colors.border, borderRightWidth: StyleSheet.hairlineWidth },
    cellLast: { borderRightWidth: 0 },
    th: { fontSize: 13, fontWeight: '700', color: colors.onPrimary },
    td: { fontSize: 13.5, lineHeight: 20, color: colors.text },
    term: { backgroundColor: colors.surfaceMuted, borderColor: colors.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 10 },
    termName: { fontSize: 15, fontWeight: '700', color: colors.primaryText, marginBottom: 4 },
    termDef: { fontSize: 14.5, lineHeight: 22, color: colors.text },
    box: { backgroundColor: colors.surfaceMuted, borderColor: colors.border, borderWidth: 1, borderLeftWidth: 4, borderRadius: 14, padding: 14, marginBottom: 14 },
    boxTitle: { fontSize: 12.5, fontWeight: '800', textTransform: 'uppercase', letterSpacing: 0.6, marginBottom: 8 },
    revealHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
    revealTitle: { flex: 1, marginBottom: 0 },
    revealHint: { fontSize: 12.5, fontWeight: '700' },
    step: { flexDirection: 'row', backgroundColor: colors.surfaceMuted, borderColor: colors.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 12, gap: 12 },
    stepNum: { width: 30, height: 30, borderRadius: 15, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    stepNumText: { fontSize: 14, fontWeight: '800', color: colors.onPrimary },
    stepTitle: { fontSize: 16, fontWeight: '700', color: colors.text, marginBottom: 8 },
    tags: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 4 },
    pill: { backgroundColor: colors.primarySubtle, borderRadius: 999, paddingVertical: 3, paddingHorizontal: 10 },
    pillText: { fontSize: 12, fontWeight: '600', color: colors.primaryText },
    card: { backgroundColor: colors.surfaceMuted, borderColor: colors.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 10 },
    cardTitle: { fontSize: 15.5, fontWeight: '700', color: colors.text, marginBottom: 6 },
    video: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: colors.surfaceMuted, borderColor: colors.border, borderWidth: 1, borderRadius: 14, padding: 14, marginBottom: 10 },
    videoIcon: { width: 40, height: 40, borderRadius: 20, backgroundColor: colors.primary, alignItems: 'center', justifyContent: 'center' },
    videoDesc: { marginBottom: 0, fontSize: 13 },
    fig: { marginBottom: 14 },
    figBox: { backgroundColor: '#ffffff', borderRadius: 12, overflow: 'hidden', alignItems: 'center', justifyContent: 'center', width: '100%' },
    cap: { fontSize: 12.5, lineHeight: 18, color: colors.textTertiary, marginTop: 6, textAlign: 'center' },
  });
}
