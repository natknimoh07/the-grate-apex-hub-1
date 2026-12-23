// What an Anatomy drill shows beside its words (owner, 2026-12-23): a 3D scene made from the atlas
// models (scenes.ts) or one of the topic's labelled lecture diagrams (data/figures/). A drill with
// neither stays as text: nothing is drawn in that the model or the lecture picture does not have.
//
// A "ref" names one part: in a scene a part id, or '@name' for a named place on it; in a figure a
// spot id. `null` means "not on this picture".

export type DrillRef = string;

/** How the 3D view starts, when the scene's own view is not the best one for this drill. */
export type DrillView = {
  /** Frame these parts. */
  focus?: readonly DrillRef[];
  /** Where the camera sits: [right−/left+, up, front]. */
  dir?: readonly [number, number, number];
  /** 1 = the framed parts fill the view; smaller shows more around them. */
  zoom?: number;
  /** Leave these out (they are in the way). */
  hide?: readonly DrillRef[];
  /** Never faded, though not asked about: they show where you are. */
  solid?: readonly DrillRef[];
};

export type DrillPicture =
  | ({ scene: string; figure?: undefined } & DrillView)
  /** The figure's id without its topic, e.g. 'cubital-fossa'. */
  | { figure: string; scene?: undefined };

/** Stack the layers: what each item is on the picture, in the drill's own order. */
export type LayerVisual = DrillPicture & {
  /** peel: the layers come off one by one at the end; trace: the route lights up step by step. */
  how: 'peel' | 'trace';
  steps: readonly (DrillRef | readonly DrillRef[] | null)[];
};

export type InjuryMark = { kind: 'needle' | 'knife' | 'break' | 'block' | 'press'; at: DrillRef; /** Shown only with the answer, when it would give it away. */ after?: true };

/** Asked once the injury has been shown: what does the patient lose? Practice, not recorded. */
export type AfterQuestion = { q: string; right: string; wrong: readonly [string, string]; why: string };

/** What gets hit? */
export type CaseVisual = DrillPicture & {
  /** What lights up red: the part that is hit, or where the answer is. */
  hit: DrillRef | readonly DrillRef[];
  /** The three wrong options on the picture, in the drill's order. Two or more: the learner may tap the answer. */
  wrong?: readonly [DrillRef | null, DrillRef | null, DrillRef | null];
  mark?: InjuryMark;
  then?: AfterQuestion;
};

/** Why is it there? The parts the reason is about, lit with their names once the reason is shown. */
export type WhyVisual = DrillPicture & { show: readonly DrillRef[] };

export type TopicVisuals = {
  layers: Readonly<Record<string, LayerVisual>>;
  cases: Readonly<Record<string, CaseVisual>>;
  why: Readonly<Record<string, WhyVisual>>;
};
