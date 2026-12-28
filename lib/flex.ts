/**
 * Bends Carter's figure. Every point in the artwork moves by the same rules, so the
 * outline, the shading and the muscle lines stay together.
 *
 * flex: -1 arms opened out, 0 as drawn, 1 full squeeze. pump: how high the biceps peak climbs.
 * Positions are in the artwork's own units (see the viewBox in public/brand/figure.svg).
 */
export type Shape = { d: string[]; xy: number[] };

const arms = [
  { side: 1, crease: [280, 425], elbow: [165, 490], peak: 350 },
  { side: -1, crease: [1293, 460], elbow: [1405, 525], peak: 1225 },
] as const;
const CENTRE = 787;
const CURL = 0.12; // radians the forearm travels at full squeeze

const ramp = (from: number, to: number, v: number) => {
  const t = Math.min(1, Math.max(0, (v - from) / (to - from)));
  return t * t * (3 - 2 * t);
};
const bell = (v: number, width: number) => Math.exp(-((v / width) ** 2) / 2);

export function bend(x: number, y: number, flex: number, pump: number): [number, number] {
  const squeeze = Math.max(0, flex);
  const arm = arms[x < CENTRE ? 0 : 1];
  const inward = (x - arm.crease[0]) * arm.side; // positive towards the head
  const down = y - arm.crease[1];

  // The forearm turns around the elbow. The biceps sits beside it and must not turn with it.
  let forearm = inward > 220 ? 0 : ramp(75, -85, down + 0.45 * inward);
  if (inward > 5 && down > -125) forearm *= 1 - ramp(5, 70, inward);
  const turn = CURL * (flex < 0 ? flex * 1.5 : flex) * arm.side * forearm;
  const dx = x - arm.elbow[0], dy = y - arm.elbow[1];
  let nx = arm.elbow[0] + dx * Math.cos(turn) - dy * Math.sin(turn);
  let ny = arm.elbow[1] + dx * Math.sin(turn) + dy * Math.cos(turn);

  // Biceps: swells up and out like a ball on the squeeze, flatter when the arm opens.
  const along = (x - arm.peak) * arm.side;
  const biceps = bell(along, along < 0 ? 46 : 62) * (1 - forearm) * ramp(130, -10, down) * ramp(-125, -70, down);
  const swell = biceps * (squeeze * pump + Math.min(0, flex) * 22);
  ny -= swell;
  nx += swell * arm.side * 0.2 * Math.tanh(along / 45);

  // Triceps drop, shoulders rise, lats flare, waist pulls in.
  const reach = Math.abs(x - CENTRE);
  ny += squeeze * 16 * bell(reach - 480, 90) * ramp(560, 660, y) * (1 - ramp(690, 740, y));
  ny -= squeeze * 20 * bell(reach - 260, 80) * ramp(390, 440, y) * ramp(600, 470, y);
  nx += squeeze * (x - CENTRE) * (0.07 * bell(y - 740, 75) * ramp(440, 340, reach) - 0.05 * ramp(860, 1000, y));
  return [nx, ny];
}

/** Reads the simple paths in the artwork (m, l, h, v and z only) into absolute points. */
export function readPath(d: string): Shape {
  const out: Shape = { d: [], xy: [] };
  let x = 0, y = 0, sx = 0, sy = 0;
  for (const [, code, args] of d.matchAll(/([a-zA-Z])([^a-zA-Z]*)/g)) {
    const n = (args.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
    const kind = code.toLowerCase(), rel = code === kind;
    if (kind === "z") { out.d[out.d.length - 1] += "Z"; x = sx; y = sy; continue; }
    if (!"mlhv".includes(kind)) throw new Error(`Unexpected path command ${code}`);
    const step = kind === "h" || kind === "v" ? 1 : 2;
    for (let i = 0; i < n.length; i += step) {
      if (kind === "h") x = rel ? x + n[i] : n[i];
      else if (kind === "v") y = rel ? y + n[i] : n[i];
      else { x = rel ? x + n[i] : n[i]; y = rel ? y + n[i + 1] : n[i + 1]; }
      const start = kind === "m" && i === 0;
      if (start) { sx = x; sy = y; }
      out.d.push(start ? "M" : "L");
      out.xy.push(x, y);
    }
  }
  return out;
}

/**
 * The top edge of each biceps, taken from the white shape. Stretching thins the outline
 * there, so the page draws this edge again with a line that thickens on the squeeze.
 */
export function bicepsEdges(white: Shape): Shape[] {
  return arms.map((arm) => {
    let best: number[] = [], run: number[] = [];
    for (let i = 0; i < white.d.length; i++) {
      const x = white.xy[i * 2], y = white.xy[i * 2 + 1];
      const inward = (x - arm.crease[0]) * arm.side, down = y - arm.crease[1];
      if (inward > -6 && inward < 185 && down > -60 && down < 50) run.push(x, y);
      else run = [];
      if (run.length > best.length) best = run;
    }
    return { d: best.filter((_, i) => i % 2 === 0).map((_, i) => (i ? "L" : "M")), xy: best };
  });
}

export function drawPath(shape: Shape, flex: number, pump: number): string {
  let s = "";
  for (let i = 0; i < shape.d.length; i++) {
    const [x, y] = bend(shape.xy[i * 2], shape.xy[i * 2 + 1], flex, pump);
    const c = shape.d[i];
    s += c[0] + Math.round(x * 10) / 10 + " " + Math.round(y * 10) / 10 + (c.length > 1 ? "Z" : "");
  }
  return s;
}

/** One rep, in milliseconds: open the arms, squeeze past full, hold, ease off. */
export const REP = 1750;
export function repAt(ms: number, from: number, rest: number): number {
  const go = (a: number, b: number, t0: number, t1: number) => a + (b - a) * ramp(t0, t1, ms);
  if (ms < 190) return go(from, -1, 0, 190);
  if (ms < 430) return go(-1, 1.14, 190, 430);
  if (ms < 560) return go(1.14, 1, 430, 560);
  if (ms < 1200) return 1;
  return go(1, rest, 1200, REP);
}
