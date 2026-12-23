import type { DrillModelProps } from './drill-model-types';

/** The 3D models are web only for now: the phone build shows the drill's words. */
export const DRILL_MODELS = false;
export function DrillModel(_props: DrillModelProps) {
  return null;
}
export function prefetchDrillModel(_scene: string) {}
