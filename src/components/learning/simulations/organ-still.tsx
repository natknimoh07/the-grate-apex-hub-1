import type { CSSProperties } from 'react';

import { ORGAN_STILLS, STILL_SIZE, type StillLayer } from '@/data/simulations/organ-stills';

import type { OrganFrame } from './organ-3d-types';

// The still picture of a 3D scene (web), made of layers rendered from the same model
// (scripts/sim-stills). Every layer follows the OrganFrame: it is tinted, faded, scaled or
// turned as the 3D part would be, so the picture changes with the controls. About 50 KB,
// against 5 MB for the model.
export function OrganStill({ scene, frame, height }: { scene: string; frame: OrganFrame; height: number }) {
  const layers = ORGAN_STILLS[scene];
  if (!layers) return null;
  return (
    <div aria-hidden style={{ position: 'relative', height, aspectRatio: `${STILL_SIZE[0]} / ${STILL_SIZE[1]}`, maxWidth: '100%', margin: '0 auto', overflow: 'hidden', isolation: 'isolate', pointerEvents: 'none' }}>
      {layers.map((layer, index) => (
        <Layer key={index} src={`/figures/sim-stills/${scene}/${index}.webp`} layer={layer} frame={frame} />
      ))}
    </div>
  );
}

const FILL: CSSProperties = { position: 'absolute', inset: 0, width: '100%', height: '100%' };

function Layer({ src, layer, frame }: { src: string; layer: StillLayer; frame: OrganFrame }) {
  let opacity = layer.base;
  let colour: string | undefined;
  let glow = 0;
  let glowColour = '#ff3a1e';
  for (const key of layer.groups) {
    opacity = frame.opacity?.[key] ?? opacity;
    colour = frame.color?.[key] ?? colour;
    const lit = frame.glow?.[key] ?? 0;
    if (lit > glow) {
      glow = lit;
      glowColour = frame.glowColor?.[key] ?? '#ff3a1e';
    }
  }
  const move = layer.mover ? frame.move?.[layer.mover] : undefined;
  const [x, y] = Array.isArray(move) ? [layer.side ? move[2] : move[0], move[1]] : [move ?? 1, move ?? 1];
  const turn = layer.turn && layer.mover ? (frame.turn?.[layer.mover] ?? 0) * layer.turn : 0;
  const mask: CSSProperties = { ...FILL, WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, WebkitMaskSize: '100% 100%', maskSize: '100% 100%' };
  return (
    <div
      style={{
        ...FILL,
        // A glowing part shows through even when the model draws it almost clear.
        opacity: Math.max(opacity, glow * 0.8),
        isolation: 'isolate',
        transform: x !== 1 || y !== 1 || turn ? `rotate(${turn}deg) scale(${x}, ${y})` : undefined,
        transformOrigin: layer.pivot ? `${layer.pivot[0]}% ${layer.pivot[1]}%` : undefined,
      }}
    >
      <img src={src} alt="" draggable={false} style={FILL} />
      {colour ? <div style={{ ...mask, backgroundColor: colour, mixBlendMode: 'color' }} /> : null}
      {colour ? <div style={{ ...mask, backgroundColor: colour, opacity: 0.35 }} /> : null}
      {glow > 0.03 ? <div style={{ ...mask, backgroundColor: glowColour, opacity: Math.min(0.75, 0.7 * glow) }} /> : null}
    </div>
  );
}
