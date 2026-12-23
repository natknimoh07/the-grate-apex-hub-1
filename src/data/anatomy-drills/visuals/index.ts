// Every drill's picture, by topic. Loaded only when a drill opens (import() in components/learning/
// drill-stage), so none of it is in the start-up script.
import type { DrillKind } from '..';
import type { CaseVisual, LayerVisual, TopicVisuals, WhyVisual } from '../visual-types';
import { visuals as cardiovascular } from './cardiovascular-system-gross';
import { visuals as gastrointestinal } from './gastrointestinal-system-gross';
import { visuals as generalAnatomy } from './general-anatomy';
import { visuals as headAndNeck } from './head-and-neck';
import { visuals as neuroanatomy } from './neuroanatomy';
import { visuals as organology } from './organology';
import { visuals as respiratory } from './respiratory-system-gross';
import { visuals as upperLimb } from './upper-limb';
import { visuals as urinary } from './urinary-system-gross';

export const DRILL_VISUALS: Readonly<Record<string, TopicVisuals>> = {
  organology,
  'general-anatomy': generalAnatomy,
  'cardiovascular-system-gross': cardiovascular,
  'respiratory-system-gross': respiratory,
  'gastrointestinal-system-gross': gastrointestinal,
  'urinary-system-gross': urinary,
  'upper-limb': upperLimb,
  'head-and-neck': headAndNeck,
  neuroanatomy,
};

export type { DrillKind };
export type AnyVisual = LayerVisual | CaseVisual | WhyVisual;
