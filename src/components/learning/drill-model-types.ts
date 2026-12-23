import type { DrillView, InjuryMark } from '@/data/anatomy-drills/visual-types';

/** What the 3D drill page (public/sim3d/drill.html) is asked to show; it moves to each new picture. */
export type DrillModelState = {
  tap: readonly string[] | null;
  picked?: readonly string[];
  glow?: readonly string[];
  /** Light `glow` green: a part found, not an injury. */
  good?: boolean;
  wrong?: readonly string[];
  badges?: Readonly<Record<string, string>>;
  names?: Readonly<Record<string, string>>;
  gone?: readonly string[];
  hide?: readonly string[];
  solid?: readonly string[];
  quiet?: boolean;
  mark?: Pick<InjuryMark, 'kind' | 'at'> | null;
  view?: Pick<DrillView, 'focus' | 'dir' | 'zoom'>;
};

export type DrillModelProps = { scene: string; state: DrillModelState; onTap?: (ref: string) => void; /** The model has loaded and can be seen. */ onReady?: () => void };
