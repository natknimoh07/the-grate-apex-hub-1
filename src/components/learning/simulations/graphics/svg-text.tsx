import { createContext, useContext } from 'react';
import { Text, type TextProps } from 'react-native-svg';

// How the words of a picture are drawn: `times` as large, and never smaller than `least`
// (drawing units). Above 1 and 0 only where the picture is shown small (phones); set per
// drawing by SimulationGraphic (label-sizes.ts).
export type LabelSize = { times: number; least: number };
export const AS_DRAWN: LabelSize = { times: 1, least: 0 };
export const TextBoost = createContext<LabelSize>(AS_DRAWN);
export const labelSize = (size: number, { times, least }: LabelSize) => Math.max(size * times, least);

// Words on a drawing. A larger word stays centred on the height it was drawn at.
export function SvgText({ fontSize = 12, y, ...props }: TextProps) {
  const drawn = Number(fontSize);
  const size = labelSize(drawn, useContext(TextBoost));
  return <Text {...props} y={typeof y === 'number' ? y + (size - drawn) * 0.36 : y} fontSize={size} />;
}
