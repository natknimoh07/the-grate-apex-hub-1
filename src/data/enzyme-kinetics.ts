// Enzyme kinetics as moving graphs (owner, 2026-12-23), for the two HB1 enzyme lessons. The numbers
// come from the Michaelis–Menten equation the lessons teach, v = Vmax[S] / (Km + [S]), with each
// inhibitor changing Km and Vmax as the lessons' own table says. Pure; tests/enzyme-kinetics.test.mjs.

export type Inhibitor = 'none' | 'competitive' | 'noncompetitive' | 'uncompetitive';
export type Kinetics = { km: number; vmax: number };
export type Move = 'up' | 'down' | 'same';

export const INHIBITORS: Exclude<Inhibitor, 'none'>[] = ['competitive', 'noncompetitive', 'uncompetitive'];
export const INHIBITOR_NAMES: Record<Inhibitor, string> = { none: 'No inhibitor', competitive: 'Competitive', noncompetitive: 'Non-competitive', uncompetitive: 'Uncompetitive' };

export const NORMAL: Kinetics = { km: 5, vmax: 100 };
export const S_MAX = 50; // mmol/L, the end of the substrate slider

/** `amount`: how much inhibitor, as [I] / Ki (0 = none). */
export function withInhibitor(kind: Inhibitor, amount: number, base: Kinetics = NORMAL): Kinetics {
  const factor = 1 + amount;
  if (kind === 'competitive') return { km: base.km * factor, vmax: base.vmax };
  if (kind === 'noncompetitive') return { km: base.km, vmax: base.vmax / factor };
  if (kind === 'uncompetitive') return { km: base.km / factor, vmax: base.vmax / factor };
  return base;
}

export const rate = ({ km, vmax }: Kinetics, s: number) => (vmax * s) / (km + s);

const move = (now: number, before: number): Move => (Math.abs(now - before) < 1e-9 ? 'same' : now > before ? 'up' : 'down');
export function effectOf(kind: Inhibitor): { km: Move; vmax: Move } {
  const now = withInhibitor(kind, 1);
  return { km: move(now.km, NORMAL.km), vmax: move(now.vmax, NORMAL.vmax) };
}

export const WHY: Record<Exclude<Inhibitor, 'none'>, { where: string; km: string; vmax: string; line: string; example: string }> = {
  competitive: {
    where: 'It looks like the substrate and sits in the active site, so the two compete for the same place.',
    km: 'Km rises: more substrate is needed to reach half of Vmax, because some of it has to push the inhibitor out.',
    vmax: 'Vmax stays the same: with enough substrate, the substrate wins every active site.',
    line: 'On the double reciprocal plot the lines meet on the y-axis, at the same 1/Vmax.',
    example: 'Statins on HMG-CoA reductase, methotrexate on dihydrofolate reductase, malonate on succinate dehydrogenase.',
  },
  noncompetitive: {
    where: 'It binds somewhere else on the enzyme, with or without substrate there, and changes the enzyme’s shape.',
    km: 'Km stays the same: the enzymes that still work hold the substrate as well as before.',
    vmax: 'Vmax falls: it is as if some of the enzyme had been taken away, and no amount of substrate brings it back.',
    line: 'On the double reciprocal plot the lines meet on the x-axis, at the same −1/Km.',
    example: 'It does not look like the substrate, so more substrate cannot push it out.',
  },
  uncompetitive: {
    where: 'It binds only when the substrate is already on the enzyme (the ES complex).',
    km: 'Km falls: the inhibitor holds substrate on the enzyme, so half of the new, lower Vmax is reached sooner.',
    vmax: 'Vmax falls: the trapped complex cannot make product.',
    line: 'On the double reciprocal plot the two lines are parallel.',
    example: 'More substrate makes more ES complex, which gives this inhibitor more to bind.',
  },
};
