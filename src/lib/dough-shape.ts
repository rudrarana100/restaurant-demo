/* Geometry for the dough cross-section, in an 800 x 360 drawing.
   Input is the scrubber value: 0 to 48 are hours, 48 to 57 are 90 seconds in the oven. */
export const BAKE_START = 48;
export const DOUGH_END = 57;
export const FLOOR = 300;
const CENTER = 400;

const clamp = (n: number) => Math.max(0, Math.min(1, n));
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const ease = (t: number) => t * t * (3 - 2 * t);
/* rounded, so server and browser print the same path */
const f = (n: number) => n.toFixed(1);

export function doughAt(value: number) {
  const rise = ease(clamp(value / 46));
  const flat = ease(clamp((value - 46.5) / 3));
  const bake = ease(clamp((value - 49) / 7.5));

  const width = mix(mix(120, 196, rise), 330, flat);
  const ballHeight = mix(84, 208, rise);
  const rim = mix(16, 62, bake);

  const height = (u: number) => {
    const ball = ballHeight * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 2.4));
    /* a flat-topped bump, so the rim reads as a round cushion of air */
    const base = 18 + rim * Math.exp(-(((Math.abs(u) - 0.86) / 0.13) ** 4));
    const pizza = base * Math.sqrt(Math.max(0, 1 - Math.abs(u) ** 9));
    return mix(ball, pizza, flat);
  };
  /* the underside curls up at the edge, where the dough leaves the table */
  const edge = mix(ballHeight * 0.2, 20, flat);
  const under = (u: number) => edge * (1 - Math.sqrt(Math.max(0, 1 - Math.abs(u) ** mix(5, 12, flat))));
  const top = (u: number) => Math.max(under(u), height(u) * (1 - edge / 260) + under(u) * 0.5);

  const steps = 88;
  const us = Array.from({ length: steps + 1 }, (_, i) => -Math.cos((Math.PI * i) / steps));
  const at = (u: number, h: number) => `${f(CENTER + u * width)} ${f(FLOOR - h)}`;
  const outline = `M${us.map((u) => at(u, top(u))).join("L")}L${[...us].reverse().map((u) => at(u, under(u))).join("L")}Z`;

  const inner = us.filter((u) => Math.abs(u) < 0.7);
  const sauce = `M${inner.map((u) => at(u, top(u) + 5)).join("L")}L${[...inner].reverse().map((u) => at(u, top(u) - 3)).join("L")}Z`;

  const bubbles = SEEDS.map((s) => {
    const grown = clamp((Math.max(rise, flat) - s.birth) / (1 - s.birth));
    const low = under(s.u);
    const room = top(s.u) - low;
    const r = Math.min(s.size * grown * mix(1, 0.8, flat), room * 0.2);
    return { cx: f(CENTER + s.u * width), cy: f(FLOOR - low - room * s.v), rx: f(r * s.stretch), ry: f(r) };
  });

  const blisters = BLISTERS.map((u, i) => ({
    cx: f(CENTER + u * width),
    cy: f(FLOOR - top(u) + 1),
    rx: f((10 + (i % 3) * 5) * bake),
    ry: f((6 + (i % 2) * 3) * bake),
  }));

  const cheese = CHEESE.map((u, i) => ({ cx: f(CENTER + u * width), cy: f(FLOOR - top(u) - 5), rx: f(24 + (i % 2) * 10), ry: f(5 + (i % 3)) }));

  return { outline, sauce, bubbles, blisters, cheese, flat, bake };
}

/* golden-ratio spread: looks random, never clumps, always the same */
const spread = (i: number, step: number) => (i * step) % 1;
const SEEDS = Array.from({ length: 72 }, (_, i) => ({
  u: (spread(i + 1, 0.618034) * 2 - 1) * 0.9,
  v: 0.14 + spread(i + 1, 0.754878) * 0.7,
  size: 4 + spread(i + 1, 0.569841) ** 2 * 15,
  stretch: 1 + spread(i + 1, 0.324718) * 0.5,
  birth: spread(i + 1, 0.445041) * 0.7,
}));
const BLISTERS = [-0.96, -0.89, -0.8, 0.77, 0.85, 0.93];
const CHEESE = [-0.58, -0.3, -0.05, 0.24, 0.52];
