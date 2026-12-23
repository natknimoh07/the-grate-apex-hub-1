import type { CSSProperties } from 'react';

import { ORGAN_STILLS, STILL_SIZE, type StillLayer } from '@/data/simulations/organ-stills';

import type { OrganFrame } from './organ-3d-types';

// The still picture of a 3D scene (web), made of layers rendered from the same model
// (scripts/sim-stills). Every layer follows the OrganFrame: it is tinted, faded, scaled or
// turned as the 3D part would be, so the picture changes with the controls. About 50 KB,
// against 5 MB for the model.
// `close` (phones): scenes whose working parts fill little of the picture are shown nearer.
// `fill`: in a narrow box, the middle of the picture fills it and the sides are cut.
export function OrganStill({ scene, frame, height, close = false, fill = false }: { scene: string; frame: OrganFrame; height: number; close?: boolean; fill?: boolean }) {
  const layers = ORGAN_STILLS[scene];
  if (!layers) return null;
  const [x, y, zoom] = (close && CLOSER[scene]) || [50, 50, 1];
  return (
    <div aria-hidden style={{ position: 'relative', height, aspectRatio: `${STILL_SIZE[0]} / ${STILL_SIZE[1]}`, maxWidth: fill ? undefined : '100%', margin: '0 auto', ...(fill ? { left: '50%', width: Math.round((height * STILL_SIZE[0]) / STILL_SIZE[1]), transform: 'translateX(-50%)' } : null), isolation: 'isolate', pointerEvents: 'none' }}>
      <div style={{ ...FILL, filter: VIVID, maskImage: SOFT_SIDES, WebkitMaskImage: SOFT_SIDES, transform: zoom === 1 ? undefined : `scale(${zoom}) translate(${50 - x}%, ${50 - y}%)` }}>
        {layers.map((layer, index) => (
          <Layer key={index} src={`/figures/sim-stills/${scene}/${index}.webp`} layer={layer} frame={frame} />
        ))}
      </div>
    </div>
  );
}

// The middle of the working parts (% of the picture) and how much nearer to show them.
const CLOSER: Record<string, [number, number, number]> = {
  'hearing-pathway': [49, 50, 1.55],
  'brain-deep': [50, 53, 1.6],
  smell: [56, 60, 1.6],
  taste: [54, 58, 1.2],
  cord: [61, 38, 1.4],
  breasts: [52, 56, 1.25],
  eye: [48, 47, 1.3],
  ear: [46, 52, 1.35],
  brain: [50, 49, 1.35],
};

// Pale parts (bone, fat, nerves) stand out from the card. The same filter is on the 3D view (organ.html).
const SOFT_SIDES = 'linear-gradient(to right, transparent, #000 9%, #000 91%, transparent)'; // no hard cut where bone runs off the picture
const VIVID = 'brightness(.84) contrast(1.25) saturate(1.45)';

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
