// The clubhouse's own sums (look/clubhouse.js draws it; sim/buildings.mjs
// says where it stands and how big its plot is): its floors, wings and
// roof lines, a wall divided round its openings, a slope laid in slates,
// and where its clock's hands point. Pure.

import { CLUBHOUSE } from "./buildings.mjs";

const C = CLUBHOUSE;

// The building (metres; its own frame: the front wall's middle on the
// ground at the origin, x along the front, z out from it).
//   sunk: how far its walls reach below the ground (it stands on a slope
//     without a gap under it)
//   floor, first: the ground floor (the terrace's top) and the first (the
//     balcony's)
//   over: how far the roof overhangs the walls, at its eaves and gables;
//     slates: how far above a wall's top the slates' plane crosses its face
//   reveal: how far a window's glass stands back from the wall's face
//   plinth: the stone plinth's top
//   wing: the gabled wing at each end of the front - how wide, how far out
//     from the front wall, how far its gable rises over the eaves
//   deck: the balcony's depth, out from the front wall
//   turret: the clock turret on the ridge - its stage's half-width, where
//     the stage starts and ends over the ridge, how far its cap rises, and
//     its clock faces' radius
export const HOUSE = Object.freeze({
  sunk: 1.5,
  floor: 0.35,
  first: 3.05,
  over: 0.45,
  slates: 0.2,
  reveal: 0.16,
  plinth: 0.75,
  wing: Object.freeze({ wide: 5.4, out: 1.5, rise: 2.5 }),
  deck: 2.3,
  turret: Object.freeze({ half: 0.9, from: 0.5, to: 2.05, cap: 1.75, clock: 0.6 }),
});

// Its roof's lines, from those and CLUBHOUSE: where the slates' plane
// crosses the walls (`at`), the main roof's slope (`tan`: rise over run,
// its ridge at CLUBHOUSE.ridge along the middle), each wing's (`wingTan`),
// the wings' middles (+-`wingX`), their ridge's height and how far back it
// runs before the main roof comes down over it (`wingBack`: z), the middle
// bay's half-width between the wings (`bay`), the turret's cap's peak and
// its vane's top (CLUBHOUSE.top: what the camera keeps clear of).
export function roofLines(h = HOUSE, c = C) {
  const at = c.eaves + h.slates;
  const tan = (c.ridge - at) / (c.depth / 2);
  const hw = h.wing.wide / 2;
  const wingRidge = at + h.wing.rise;
  return {
    at,
    tan,
    wingTan: h.wing.rise / hw,
    wingX: c.width / 2 - hw,
    wingRidge,
    wingBack: -(h.wing.rise / tan),
    bay: c.width / 2 - h.wing.wide,
    peak: c.ridge + h.turret.to + h.turret.cap,
    vane: c.top,
  };
}

// How far back (z) a wing's slope is laid at height `y`: to where the main
// roof comes down over it, or - lower than the main roof's eaves - to
// those. (What's behind is under the main roof's slates, and beyond the
// end wall stood out through it as a strip of slates in the air.)
export function wingUnder(y, h = HOUSE, c = C) {
  const r = roofLines(h, c);
  const mainEave = r.at - h.over * r.tan;
  return y <= mainEave ? h.over : -(y - r.at) / r.tan;
}

// A wall from x0 to x1 and y0 to y1 with openings in it ([{ x0, x1, y0,
// y1 }]), divided into the oblongs that cover all of it but the openings:
// [[x0, y0, x1, y1], ...], cut along every opening's edges (and at each
// height in `lines` besides: where a wall's colour changes).
export function wallCells(x0, x1, y0, y1, holes = [], lines = []) {
  const cuts = (v, lo, hi) => [...new Set(v.filter((n) => n >= lo - 1e-6 && n <= hi + 1e-6).map((n) => Math.round(n * 1000) / 1000))].sort((a, b) => a - b);
  const xs = cuts([x0, x1, ...holes.flatMap((o) => [o.x0, o.x1])], x0, x1);
  const ys = cuts([y0, y1, ...lines, ...holes.flatMap((o) => [o.y0, o.y1])], y0, y1);
  const out = [];
  for (let j = 0; j < ys.length - 1; j++) {
    for (let i = 0; i < xs.length - 1; i++) {
      const mx = (xs[i] + xs[i + 1]) / 2;
      const my = (ys[j] + ys[j + 1]) / 2;
      if (holes.some((o) => mx > o.x0 && mx < o.x1 && my > o.y0 && my < o.y1)) continue;
      out.push([xs[i], ys[j], xs[i + 1], ys[j + 1]]);
    }
  }
  return out;
}

// A slope `len` along its eaves and `run` up it, laid in slates: [[u0, u1,
// v0, v1], ...] (u along the eaves, v up the slope), in courses `course`
// high, each slate `wide`, every other course set half a slate along (the
// ends cut to fit). span(v): the stretch along the eaves that's laid at
// `v` up the slope ([from, to]) - all of it by default.
export function slateRows(len, run, { course = 0.3, wide = 0.42, stagger = true, span = null } = {}) {
  const out = [];
  const rows = Math.ceil(run / course - 1e-6);
  for (let j = 0; j < rows; j++) {
    const v0 = j * course;
    const v1 = Math.min(run, v0 + course);
    const [from, to] = span ? span(v1) : [0, len];
    const a = Math.max(0, from);
    const b = Math.min(len, to);
    if (b - a < 0.02) continue;
    for (let u = stagger ? -(j % 2) * (wide / 2) : 0; u < len - 1e-6; u += wide) {
      const u0 = Math.max(a, u);
      const u1 = Math.min(b, u + wide);
      if (u1 - u0 < 0.02) continue;
      out.push([u0, u1, v0, v1]);
    }
  }
  return out;
}

// Where a clock's hands point at `minutes` past midnight: each its turn
// clockwise from twelve, radians - the hour hand moving on between the
// hours as the minutes pass.
export function handTurns(minutes) {
  const m = ((minutes % 720) + 720) % 720;
  return { hour: (m / 720) * Math.PI * 2, minute: ((m % 60) / 60) * Math.PI * 2 };
}
