// The club's grounds round the practice greens' clubhouse (the owner, 1
// December 2026, of the clubhouse alone: "it feels like a fantastic
// building in the middle of nowhere. Add in other features and make it
// feel like part of the whole golf ecosystem, ensure we visualise the whole
// width, even if some of it is trees"): what stands where, across the
// whole backdrop behind a practice green.
//
// From the green, left to right: the 1st tee with its sign, markers and
// furniture, the hole running away from it between trees to its green; the
// starter's hut; the buggies drawn up on their gravel before the pro shop;
// the clubhouse (sim/buildings.mjs, sim/clubhouse.mjs); a car park behind
// its hedge, the drive leaving through the trees. A gravel walk joins them
// along the front, with a path out to the practice green; and behind it
// all, and wherever nothing else stands, trees.
//
// Everything is laid out in the clubhouse's own frame - [u, v]: u along
// its front (left of it, as seen from the green, is -u), v out from its
// front wall towards the green - and handed out in the world's. Pure;
// look/clubgrounds.js draws it. None of it is in play.

import { CLUBHOUSE_PLOT } from "./buildings.mjs";
import { KIND } from "./treeshapes.mjs";
import { seededRand } from "./woods.mjs";

// The grounds (metres, the clubhouse's frame).
export const GROUNDS = Object.freeze({
  // The walk along the front: its line (v), from the 1st tee to the car
  // park's gate; how wide. And the path out to the practice green: it
  // stops this far short of the green's edge, at its collar.
  walk: { v: 9.2, wide: 2.2, from: -48.5, to: 24 },
  toGreen: { wide: 1.8, short: 4 },
  // The pro shop: its middle, its size, its eaves and ridge, how far its
  // canopy stands out over its front.
  shop: { u: -23, v: -1.5, wide: 8.4, deep: 6, eaves: 2.9, ridge: 4.75, canopy: 1.8 },
  // The buggies, drawn up in a row on a gravel pad before it: where the
  // first stands, how far apart, how many places (and the place left
  // empty).
  carts: { u: -36.6, v: 5.85, gap: 2.35, places: 5, out: 3, pad: 4 },
  // The starter's hut.
  hut: { u: -42.2, v: 5.9, size: 2.7, eaves: 2.3, top: 3.7 },
  // The 1st tee: its middle and size (deep along the line of play, which
  // runs away down -v), and the hole from it - its fairway's line and
  // half-width (and the carry's, from the tee to where the fairway
  // starts), its green, its bunkers ([u, v, rx, rz]). (All of it within
  // 340 m of the practice green: the ground's held level past that.)
  tee: { u: -53, v: 2.5, wide: 6.5, deep: 9 },
  hole: {
    par: 4,
    line: [[-53, -56], [-54, -102], [-51, -152], [-47, -205], [-46, -230]],
    half: 15,
    carry: 8,
    green: { u: -46, v: -250, r: 12 },
    bunkers: [[-72, -136, 6, 4], [-31.5, -172, 5, 3.5], [-61, -247, 4.6, 3], [-32.5, -256, 4.2, 3]],
  },
  // The car park, and its hedge (how far outside it, how high and thick,
  // the gate the walk comes in by and the gap the drive leaves through);
  // the drive away.
  carPark: { u0: 19, u1: 47, v0: -31, v1: -9 },
  hedge: { out: 2.2, high: 1.3, thick: 0.9, gate: [28.4, 33.2], gap: [-23.5, -16.5] },
  drive: { line: [[47, -20], [62, -22], [86, -15], [128, -2]], wide: 4 },
  // Lanterns along the walk, and the fingerpost where the path to the
  // green leaves it.
  lamps: [[-37.5, 10.9], [-15.5, 10.9], [15.5, 10.9], [28.2, 8.6]],
  post: [1.9, 10.9],
  // Its trees: a belt behind everything (how far back its first row
  // stands, the rows after it, how far apart along it, how far each way it
  // runs), and how far a tree keeps from what's built.
  belt: { v: -40, rows: 3, apart: 9, step: 6.2, reach: 104 },
  avenue: { from: -46, step: 8.5, near: 19.5, deep: 15 },
  // A clump at each end of the front, out to where the green's own ring
  // of trees takes up again (sim/woods.mjs CLUBHOUSE_GAP): the oblong
  // each grows in ([u0, v0, u1, v1]) and how many; and how near one tree
  // of the grounds stands to another.
  ends: { left: [-71.5, -36, -58.5, 13.5], right: [47, -38, 60.5, 15.5], count: 12, apart: 5.5 },
});

// A turn and a place as a frame: the clubhouse's own [u, v] out to the
// world's [x, z] and back (as sim/buildings.mjs plotCorners lays its plot
// out), and to the frame a hole's own pieces are drawn in (look/paths.js,
// look/carpark.js, look/signs.js: a hole's [x, z] is the world's [-z, x]).
export function groundsFrame(x, z, turn) {
  const c = Math.cos(turn);
  const s = Math.sin(turn);
  const out = ([u, v]) => [x + u * c + v * s, z - u * s + v * c];
  return {
    x,
    z,
    turn,
    out,
    in: (wx, wz) => [(wx - x) * c - (wz - z) * s, (wx - x) * s + (wz - z) * c],
    hole: (p) => {
      const [wx, wz] = out(p);
      return [-wz, wx];
    },
    // A direction [du, dv] in the hole's frame.
    holeWay: ([du, dv]) => [-(-du * s + dv * c), du * c + dv * s],
  };
}

// ---- What's built, as shapes to keep off -------------------------------------------

const r2 = (v) => Math.round(v * 100) / 100;
const toLine = (pts, u, v) => {
  let best = Infinity;
  for (let i = 0; i < pts.length - 1; i++) {
    const [ax, az] = pts[i];
    const [bx, bz] = pts[i + 1];
    const dx = bx - ax;
    const dz = bz - az;
    const t = Math.max(0, Math.min(1, ((u - ax) * dx + (v - az) * dz) / (dx * dx + dz * dz || 1)));
    best = Math.min(best, Math.hypot(u - ax - dx * t, v - az - dz * t));
  }
  return best;
};
const toRect = ([u0, v0, u1, v1], u, v) => Math.hypot(Math.max(u0 - u, 0, u - u1), Math.max(v0 - v, 0, v - v1));

// The grounds' paths, in the clubhouse's frame: [{ name, line, wide, m }]
// (m: sim/paths.mjs PATH_KINDS - 2 gravel, 0 asphalt). away: how far the
// clubhouse's front wall stands from the practice green's edge
// (greenscene.js CLUBHOUSE_OUT).
export function groundsPaths(away = 42, G = GROUNDS) {
  const w = G.walk;
  const gate = (G.hedge.gate[0] + G.hedge.gate[1]) / 2;
  const end = Math.max(w.v + 8, away - G.toGreen.short);
  return [
    { name: "walk", m: 2, wide: w.wide, line: [[w.from, w.v - 0.6], [w.from + 3.5, w.v], [-13, w.v], [0, w.v], [13, w.v], [w.to, w.v], [gate, 4], [gate, G.carPark.v1 - 0.5]] },
    { name: "green", m: 2, wide: G.toGreen.wide, line: [[0, w.v], [-0.7, w.v + (end - w.v) * 0.4], [0, w.v + (end - w.v) * 0.75], [0, end]] },
    { name: "pad", m: 2, wide: G.carts.pad, line: [[G.carts.u - 1.7, G.carts.v], [G.carts.u + G.carts.gap * (G.carts.places - 1) + 1.7, G.carts.v]] },
    { name: "drive", m: 0, wide: G.drive.wide, line: G.drive.line },
  ];
}

// The hedge round the car park, as runs ([[a, b], ...], each end [u, v]):
// along its front with the gate left open, down each side, the drive's gap
// left in the far one, and along its back.
export function hedgeRuns(G = GROUNDS) {
  const { u0, u1, v0, v1 } = G.carPark;
  const o = G.hedge.out;
  const [g0, g1] = G.hedge.gate;
  const [d0, d1] = G.hedge.gap;
  const [a, b, lo, hi] = [u0 - o, u1 + o, v0 - o, v1 + o];
  return [
    [[a, hi], [g0, hi]],
    [[g1, hi], [b, hi]],
    [[a, hi], [a, lo]],
    [[b, hi], [b, d1]],
    [[b, d0], [b, lo]],
    [[a, lo], [b, lo]],
  ];
}

// What's built on the grounds, as shapes in the clubhouse's frame, each
// with how far a tree's trunk keeps from it: the oblongs ([u0, v0, u1,
// v1]), the lines (each a half-width), the rounds.
export function groundsShapes(away = 42, G = GROUNDS) {
  const s = G.shop;
  const h = G.hut.size / 2;
  const t = G.tee;
  const c = G.carPark;
  const hole = G.hole;
  return {
    rects: [
      { name: "clubhouse", box: CLUBHOUSE_PLOT, tree: 5 },
      { name: "shop", box: [s.u - s.wide / 2, s.v - s.deep / 2, s.u + s.wide / 2, s.v + s.deep / 2 + s.canopy], tree: 5.5 },
      { name: "hut", box: [G.hut.u - h, G.hut.v - h, G.hut.u + h, G.hut.v + h], tree: 4.5 },
      { name: "tee", box: [t.u - t.wide / 2, t.v - t.deep / 2, t.u + t.wide / 2, t.v + t.deep / 2], tree: 6 },
      { name: "carpark", box: [c.u0, c.v0, c.u1, c.v1], tree: 4.2 },
    ],
    lines: [
      ...groundsPaths(away, G).map((p) => ({ name: p.name, line: p.line, half: p.wide / 2, tree: 2.6 })),
      // (The 1st: the carry from its tee, a chute between the trees, then
      // its fairway to its green.)
      { name: "carry", line: [[t.u, t.v - t.deep / 2], hole.line[0]], half: hole.carry, tree: 4.5 },
      { name: "fairway", line: [...hole.line, [hole.green.u, hole.green.v]], half: hole.half, tree: 4.5 },
      ...hedgeRuns(G).map((line) => ({ name: "hedge", line, half: G.hedge.thick / 2, tree: 2.2 })),
    ],
    rounds: [
      { name: "green", at: [hole.green.u, hole.green.v], r: hole.green.r, tree: 7 },
      ...hole.bunkers.map(([u, v, rx, rz]) => ({ name: "bunker", at: [u, v], r: Math.max(rx, rz) * 1.25, tree: 3.5 })),
      ...G.lamps.map((at) => ({ name: "lamp", at, r: 0.3, tree: 2.5 })),
    ],
  };
}

// How far [u, v] is from the nearest thing built there (0 or less: on it).
// forTree: each thing's own clearance for a tree's trunk taken off first.
export function groundsGap(shapes, u, v, forTree = false) {
  let best = Infinity;
  for (const r of shapes.rects) best = Math.min(best, toRect(r.box, u, v) - (forTree ? r.tree : 0));
  for (const l of shapes.lines) best = Math.min(best, toLine(l.line, u, v) - l.half - (forTree ? l.tree : 0));
  for (const c of shapes.rounds) best = Math.min(best, Math.hypot(u - c.at[0], v - c.at[1]) - c.r - (forTree ? c.tree : 0));
  return best;
}

// ---- Its trees --------------------------------------------------------------------------

// The grounds' trees, in the clubhouse's frame: { near: [[u, v, scale,
// kind], ...] - the ones that stand among what's built and along the
// belt's front, full trees - and far: the rest of the belt, the avenue
// down the 1st and the wood behind its green, only ever seen from a way
// off }. Seeded. dense: 1 on the higher settings, less on the lowest (the
// belt and the avenue thinner).
export function groundsTrees({ away = 42, seed = 5, dense = 1 } = {}, G = GROUNDS) {
  const rand = seededRand(seed * 977 + 31);
  const shapes = groundsShapes(away, G);
  const near = [];
  const far = [];
  // (Clear of what's built, and of the trees already standing.)
  const clear = (u, v) => groundsGap(shapes, u, v, true) > 0 && !near.some((t) => Math.hypot(t[0] - u, t[1] - v) < G.ends.apart);
  const kind = () => {
    const r = rand();
    return r < 0.22 ? KIND.oak : r < 0.3 ? KIND.scots : r < 0.34 ? KIND.spruce : undefined;
  };
  // Standing trees, each put there: an oak by the clubhouse's corner, one
  // behind the shop, a pair framing each end of the front.
  const standing = [
    [-15.5, -19, 1.15, KIND.oak, 1],
    [-34.5, -15, 1.25, undefined],
    [-39.5, -14.5, 1.1, KIND.scots],
    [-63, 12.5, 1.1, KIND.oak, 1],
    [-69.5, -1, 1.15, undefined],
    [-62.5, -17, 1.2, undefined],
    [40.5, 12.5, 1.05, KIND.oak, 1],
    [50.5, 1.5, 1.15, KIND.scots],
    [58, 13.5, 1.05, undefined],
    [56.5, 7.5, 1.1, undefined],
    [55.5, -9, 1.2, undefined],
    [8, -22, 1.3, undefined],
  ];
  for (const t of standing) if (clear(t[0], t[1])) near.push(t);
  // The clump at each end of the front.
  for (const [u0, v0, u1, v1] of [G.ends.left, G.ends.right]) {
    for (let i = 0, tries = 0; i < G.ends.count && tries < 80; tries++) {
      const [tu, tv] = [u0 + rand() * (u1 - u0), v0 + rand() * (v1 - v0)];
      if (!clear(tu, tv)) continue;
      near.push([r2(tu), r2(tv), r2(0.95 + rand() * 0.45), kind()]);
      i++;
    }
  }
  // The belt: rows of trees right across behind everything, the first row
  // full trees.
  const B = G.belt;
  const step = B.step / Math.max(0.4, dense);
  for (let row = 0; row < B.rows; row++) {
    for (let u = -B.reach + (row % 2) * (step / 2); u <= B.reach; u += step) {
      const tu = u + (rand() - 0.5) * step * 0.7;
      const tv = B.v - row * B.apart - rand() * B.apart * 0.7;
      const t = [r2(tu), r2(tv), r2(1.05 + rand() * 0.5 + row * 0.08), kind()];
      if (!clear(tu, tv)) continue;
      (row === 0 ? near : far).push(t);
    }
  }
  // The avenue: both sides of the 1st's fairway, all the way down, and a
  // wood round the back of its green.
  const A = G.avenue;
  const line = [[G.tee.u, G.tee.v], ...G.hole.line, [G.hole.green.u, G.hole.green.v]];
  const at = (v) => {
    for (let i = 0; i < line.length - 1; i++) {
      const [a, b] = [line[i], line[i + 1]];
      if (v <= a[1] && v >= b[1]) return a[0] + ((b[0] - a[0]) * (a[1] - v)) / (a[1] - b[1] || 1);
    }
    return line[line.length - 1][0];
  };
  const along = A.step / Math.max(0.4, dense);
  for (let v = A.from; v > G.hole.green.v - 4; v -= along) {
    for (const side of [-1, 1]) {
      if (rand() < 0.12) continue;
      const tv = v + (rand() - 0.5) * along * 0.8;
      const tu = at(tv) + side * (A.near + rand() * A.deep);
      if (clear(tu, tv)) far.push([r2(tu), r2(tv), r2(1 + rand() * 0.55), kind()]);
    }
  }
  const g = G.hole.green;
  for (let a = -0.25; a <= Math.PI + 0.25; a += 0.26 / Math.max(0.4, dense)) {
    const r = g.r + 16 + rand() * 12;
    const [tu, tv] = [g.u + Math.cos(a) * r, g.v - Math.sin(a) * r];
    if (clear(tu, tv)) far.push([r2(tu), r2(tv), r2(1.1 + rand() * 0.5), kind()]);
  }
  return { near, far };
}

// ---- The grounds for a green ------------------------------------------------------------

// The grounds for a clubhouse standing at (x, z) in the world, turned
// `turn`, its front wall `away` metres from the practice green's edge:
// everything in the world's frame ([x, z]; a turn about the upright as
// three.js turns an object), ready to draw.
//   frame       groundsFrame
//   paths       [{ name, line, wide, m }]
//   shop, hut   { at, turn, ... their measures }
//   carts       [{ at, turn }] (each facing the green)
//   tee         { corners, markers: { white, yellow } (pairs), sign: { at,
//               face }, furniture: [{ kind, at, turn }] }
//   hole        { par, yards, fairway: { line, half }, green: { at, r },
//               bunkers: [{ at, rx, rz }] }
//   carPark     its corners; along: the way its rows run
//   hedges      [[a, b], ...]
//   lamps, post, shopSign, trees: { near, far } ([x, z, scale, kind, ...])
//   gap(x, z)   metres to the nearest thing built (the long grass, the
//               heather and the gorse round the green keep off them)
export function clubGrounds({ x, z, turn, away = 42, seed = 5, dense = 1 }, G = GROUNDS) {
  const F = groundsFrame(x, z, turn);
  const out = F.out;
  const shapes = groundsShapes(away, G);
  const t = G.tee;
  const trees = groundsTrees({ away, seed, dense }, G);
  const tree = ([u, v, ...rest]) => [...out([u, v]).map(r2), ...rest];
  const hole = G.hole;
  const length = [[t.u, t.v], ...hole.line, [hole.green.u, hole.green.v]].reduce((sum, p, i, all) => (i ? sum + Math.hypot(p[0] - all[i - 1][0], p[1] - all[i - 1][1]) : 0), 0);
  const pair = (v, half = 2.3) => [out([t.u - half, v]), out([t.u + half, v])];
  const c = G.carPark;
  const places = [];
  for (let i = 0; i < G.carts.places; i++) if (i !== G.carts.out) places.push({ at: out([G.carts.u + i * G.carts.gap, G.carts.v]), turn: turn + Math.PI });
  const side = t.u + t.wide / 2 + 1.6;
  return {
    frame: F,
    paths: groundsPaths(away, G).map((p) => ({ ...p, line: p.line.map(out) })),
    shop: { ...G.shop, at: out([G.shop.u, G.shop.v]), turn },
    hut: { ...G.hut, at: out([G.hut.u, G.hut.v]), turn },
    carts: places,
    tee: {
      corners: [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => out([t.u + (a * t.wide) / 2, t.v + (b * t.deep) / 2])),
      markers: { white: pair(t.v + 2.2), yellow: pair(t.v - 1.4) },
      sign: { at: out([side + 0.2, t.v + 3.3]), face: turn + Math.PI / 4 },
      furniture: [
        { kind: "bench", at: out([side + 0.4, t.v + 0.4]), turn: turn - Math.PI / 2 },
        { kind: "washer", at: out([side, t.v - 1.9]), turn: turn - Math.PI / 2 },
        { kind: "bin", at: out([side + 0.9, t.v - 3]), turn },
        { kind: "divots", at: out([side - 0.4, t.v - 3.4]), turn: turn - Math.PI / 2 },
      ],
    },
    hole: {
      par: hole.par,
      yards: Math.round((length * 1.0936) / 5) * 5,
      fairway: { line: hole.line.map(out), half: hole.half },
      green: { at: out([hole.green.u, hole.green.v]), r: hole.green.r },
      bunkers: hole.bunkers.map(([u, v, rx, rz]) => ({ at: out([u, v]), rx, rz })),
    },
    carPark: { corners: [[c.u0, c.v0], [c.u1, c.v0], [c.u1, c.v1], [c.u0, c.v1]].map(out), along: [Math.cos(turn), -Math.sin(turn)] },
    hedges: hedgeRuns(G).map(([a, b]) => [out(a), out(b)]),
    lamps: G.lamps.map(out),
    post: { at: out(G.post), toTee: out([G.tee.u, G.walk.v]) },
    shopSign: { at: out([G.shop.u + G.shop.wide / 2 + 1.6, G.shop.v + G.shop.deep / 2 + 2.1]), turn },
    trees: { near: trees.near.map(tree), far: trees.far.map(tree) },
    gap: (wx, wz) => groundsGap(shapes, ...F.in(wx, wz)),
    onHole: (wx, wz) => {
      const [u, v] = F.in(wx, wz);
      return toLine([[t.u, t.v], ...hole.line, [hole.green.u, hole.green.v]], u, v);
    },
  };
}
