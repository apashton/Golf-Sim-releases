// The club's grounds round the practice greens' clubhouse, drawn
// (sim/clubgrounds.mjs says what stands where and why): the pro shop and
// the starter's hut, made of the clubhouse's own parts (look/clubparts.js);
// the buggies drawn up on their gravel; the 1st tee with its sign, markers
// and furniture, its fairway running away between the trees to its green
// and its bunkers; the gravel walk along the front and the path out to the
// practice green; the car park behind its hedge and the drive away;
// lanterns, a fingerpost and the shop's board. (Its trees are grown with
// the green's own: greenscene.js.)
//
// What the game already makes is made by what makes it: the paths by
// look/paths.js, the car park and its cars by look/carpark.js, the tee's
// sign and markers and the fingerpost by look/signs.js, the bunkers by
// scenery.js, the mown grass by look/grass.js.
//
// The built pieces - the shop, the hut, a buggy, a length of hedge, a
// lantern, the tee's furniture - are each made once, standing on flat
// ground at the origin, and kept; a green's grounds are those stamped
// where they stand on its ground (a practice green is built again for each
// new putt). Three merged shapes, as the clubhouse has: the masses (they
// cast the sun's shadows), the trim (too fine to) and the glass.

import * as THREE from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { PALETTE } from "./palette.js";
import { Kit, PIECES, kitMaterial } from "./club.js";
import { tone, Sheet, pane, wall, gableWall, windowIn, doorIn, plinth, SLATE, slates, soffit, taper, paving, STUFF, glassMaterial, skyGlass } from "./clubparts.js";
import { makeSign, makeSignage } from "./signs.js";
import { makePaths } from "./paths.js";
import { makeCarparks } from "./carpark.js";
import { grassMaterial, GRASS, edgeStrip, edgeMesh, LAYER } from "./grass.js";
import { makeBunker } from "../scenery.js";
import { GROUNDS } from "../sim/clubgrounds.mjs";
import { HOUSE } from "../sim/clubhouse.mjs";
import { carparkFor } from "../sim/carparks.mjs";
import { stepDue, stepsThrough } from "../sim/idlework.mjs";

const P = PALETTE;
const SUNK = HOUSE.sunk;

// ---- The built pieces, each made once -------------------------------------------------

const pieces = new Map();
const piece = (name, make) => {
  if (!pieces.has(name)) pieces.set(name, make());
  return pieces.get(name);
};
const shapeOf = (kit) => (kit.empty ? null : kit.mesh().geometry);

// The pro shop: a low cousin of the clubhouse - rendered walls on a stone
// plinth, a slate roof with timbered gables, its door and two shop windows
// under a canopy on posts along its front. Its own frame: its middle on
// the ground at the origin, its front towards +z.
function shopPiece(fine) {
  const S = GROUNDS.shop;
  const k = new Kit();
  const t = new Kit();
  const g = new Kit();
  const at = (x, y, z, turn = 0) => {
    for (const kit of [k, t, g]) kit.place(x, y, z, turn);
  };
  const hw = S.wide / 2;
  const hd = S.deep / 2;
  const E = S.eaves;
  const top = E + 0.15;
  const R = S.ridge;
  // Its front: the door, a shop window each side.
  at(0, 0, hd);
  const door = { x0: -0.75, x1: 0.75, y0: 0.14, y1: 2.38, step: true };
  const wins = [-2.55, 2.55].map((x) => ({ x0: x - 1.05, x1: x + 1.05, y0: 0.9, y1: 2.3 }));
  wall(k, -hw, hw, -SUNK, E, P.render, [door, ...wins], { lit: 0.88, under: 0.8, band: 0.5 });
  doorIn(t, g, door, { fine, fan: 0.34, glazed: 0.64 });
  for (const h of wins) windowIn(t, g, h, { fine, lights: 2, rail: false });
  plinth(k, -hw, door.x0, 0.5);
  plinth(k, door.x1, hw, 0.5);
  // Its back: one small window.
  at(0, 0, -hd, Math.PI);
  const rear = { x0: -0.5, x1: 0.5, y0: 1.2, y1: 2.2 };
  wall(k, -hw, hw, -SUNK, E, P.render, [rear], { under: 0.85 });
  windowIn(t, g, rear, { fine });
  plinth(k, -hw, hw, 0.5);
  // Its ends: a window under a gable with a few timbers in it.
  for (const s of [-1, 1]) {
    at(s * hw, 0, 0, (s * Math.PI) / 2);
    const h = { x0: -0.55, x1: 0.55, y0: 0.95, y1: 2.25 };
    wall(k, -hd, hd, -SUNK, top, P.render, [h], { under: 1 });
    windowIn(t, g, h, { fine });
    gableWall(k, -hd, hd, 0, top, R, P.render);
    plinth(k, -hd, hd, 0.5);
    t.box(2 * hd, 0.2, 0.16, P.oak, { at: [0, top + 0.1, 0] });
    for (const x of [-1.15, 0, 1.15]) {
      const peak = top + (R - top) * (1 - Math.abs(x) / hd) - 0.16;
      if (peak - top > 0.5) t.box(0.13, peak - top - 0.2, 0.14, P.oak, { at: [x, (peak + top + 0.2) / 2, 0] });
    }
  }
  at(0, 0, 0);
  // Its roof: two slopes of slates under a terracotta ridge, bargeboards
  // and a finial at each gable.
  const over = 0.4;
  const tan = (R - top) / hd;
  const cos = 1 / Math.hypot(1, tan);
  const sin = tan * cos;
  const eave = top - over * tan;
  const run = (hd + over) / cos;
  const len = S.wide + 2 * over;
  const roof = new Sheet();
  const slopes = [
    [[-hw - over, eave, hd + over], [1, 0, 0], [0, sin, -cos], 31],
    [[hw + over, eave, -hd - over], [-1, 0, 0], [0, sin, cos], 32],
  ];
  for (const [o, ax, up, seed] of slopes) {
    slates(roof, o, ax, up, len, run, { fine, seed });
    soffit(roof, o, ax, up, 0, len, run);
  }
  // The canopy: the front slope run on down over the walk before the door.
  const C = S.canopy;
  const low = 2.42;
  const fall = [0, E - 0.1 - low, -(C + 0.25)];
  const reach = Math.hypot(fall[1], fall[2]);
  const up = [0, fall[1] / reach, fall[2] / reach];
  slates(roof, [-hw - 0.2, low, hd + C + 0.25], [1, 0, 0], up, S.wide + 0.4, reach, { fine, seed: 33 });
  soffit(roof, [-hw - 0.2, low, hd + C + 0.25], [1, 0, 0], up, 0, S.wide + 0.4, reach);
  // (Stone flags under it, on a low base.)
  paving(roof, -hw - 0.2, hw + 0.2, hd, hd + C + 0.3, 0.09, { seed: 34, fine });
  k.add(roof.geometry(), null);
  k.box(S.wide + 0.4, SUNK + 0.07, C + 0.3, tone(P.stone, 0.9), { at: [0, (0.07 - SUNK) / 2, hd + (C + 0.3) / 2] });
  const n = fine ? Math.round(len / 0.46) : 1;
  for (let i = 0; i < n; i++) k.box(len / n, 0.17, 0.34, tone(P.roofTile, i % 2 ? 0.94 : 1.04), { at: [-len / 2 + (len * (i + 0.5)) / n, R + 0.05, 0] });
  const ang = Math.atan(tan);
  for (const s of [-1, 1]) {
    for (const f of [1, -1]) k.box(0.08, 0.26, run, P.paint, { at: [s * (hw + over - 0.04), (eave + R) / 2 - 0.17, (f * (hd + over)) / 2], tilt: [f * ang, 0] });
    k.box(0.12, 0.8, 0.12, P.paint, { at: [s * (hw + over - 0.04), R - 0.1, 0] });
    k.add(new THREE.SphereGeometry(0.1, 8, 5), P.paint, { at: [s * (hw + over - 0.04), R + 0.38, 0] });
  }
  k.box(len, 0.2, over - 0.04, P.paint, { at: [0, eave - 0.13, -hd - (over - 0.04) / 2] });
  t.box(len, 0.09, 0.09, P.signBoard, { at: [0, eave - 0.05, -hd - over - 0.03] });
  // The canopy's posts and its beam, a gutter along it.
  for (const x of [-hw + 0.12, -1.45, 1.45, hw - 0.12]) {
    k.box(0.13, low + 0.5, 0.13, P.paint, { at: [x, (low - 0.5) / 2, hd + C] });
    k.box(0.22, 0.26, 0.22, P.paint, { at: [x, 0.22, hd + C] });
  }
  k.box(S.wide + 0.4, 0.14, 0.1, P.paint, { at: [0, low - 0.08, hd + C + 0.02] });
  t.box(S.wide + 0.4, 0.09, 0.09, P.signBoard, { at: [0, low - 0.02, hd + C + 0.3] });
  // (A bench by the door, a planter each side of it.)
  k.place(-2.55, 0.09, hd + 0.42, 0);
  PIECES.bench(k);
  if (fine) {
    for (const x of [-1.15, 1.15]) {
      k.place(x, 0.09, hd + 0.4, 0);
      STUFF.planter(k);
    }
  }
  return { body: shapeOf(k), trim: shapeOf(t), glass: shapeOf(g) };
}

// The starter's hut: dark green boards between cream corner posts under a
// slate cap with a gilt ball, a hatch towards the tee (-x) with a shelf
// under it, a door and a notice board on its front (+z).
function hutPiece() {
  const H = GROUNDS.hut;
  const h = H.size / 2;
  const k = new Kit();
  const g = new Kit();
  k.place(0, 0, 0, 0);
  k.box(H.size, H.eaves + SUNK, H.size, tone(P.signBoard, 1.35), { at: [0, (H.eaves - SUNK) / 2, 0] });
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.box(0.18, H.eaves + SUNK, 0.18, P.paint, { at: [x * h, (H.eaves - SUNK) / 2, z * h] });
  k.box(H.size + 0.56, 0.12, H.size + 0.56, P.paint, { at: [0, H.eaves + 0.06, 0] });
  const cap = new Sheet();
  taper(cap, 0, 0, h + 0.42, H.eaves + 0.12, 0.1, H.top, tone(P.roofSlate, SLATE.lift));
  k.add(cap.geometry(), null);
  k.add(new THREE.SphereGeometry(0.11, 8, 5), P.gilt, { at: [0, H.top + 0.06, 0] });
  // The hatch.
  for (const kit of [k, g]) kit.place(-h - 0.07, 0, 0, -Math.PI / 2);
  g.add(pane(1.3, 0.8), null, { at: [0, 1.55, 0] });
  for (const y of [1.1, 2.0]) k.box(1.5, 0.1, 0.12, P.paint, { at: [0, y, 0] });
  for (const x of [-0.7, 0.7]) k.box(0.1, 0.9, 0.12, P.paint, { at: [x, 1.55, 0] });
  k.box(1.6, 0.05, 0.34, P.timber, { at: [0, 1.04, 0.16] });
  // The door, and the notice board beside it.
  k.place(0, 0, h + 0.02, 0);
  k.box(0.86, 1.95, 0.1, tone(P.signBoard, 2.1), { at: [0.45, 0.98, 0] });
  for (const x of [0, 0.9]) k.box(0.08, 2.0, 0.14, P.paint, { at: [x, 1.0, 0] });
  k.box(0.98, 0.08, 0.14, P.paint, { at: [0.45, 2.0, 0] });
  k.box(0.05, 0.05, 0.12, P.gilt, { at: [0.78, 1.0, 0.04] });
  k.box(0.84, 0.66, 0.1, P.paint, { at: [-0.72, 1.5, 0] });
  k.box(0.7, 0.52, 0.22, P.timberWeathered, { at: [-0.72, 1.5, 0] });
  return { body: shapeOf(k), trim: null, glass: shapeOf(g) };
}

// A buggy standing: the cart the players ride (look/buggy.js) in plain
// shapes - cream body, dark green roof and seat, two bags on the back.
// Its own frame as that one's: its front towards -z.
function cartPiece() {
  const k = new Kit();
  k.place(0, 0, 0, 0);
  k.box(1.04, 0.14, 2.3, P.cartTrim, { at: [0, 0.34, 0.02] });
  k.box(1.16, 0.46, 0.62, P.cartBody, { at: [0, 0.6, -0.92] });
  k.box(1.1, 0.12, 0.5, P.cartBody, { at: [0, 0.88, -0.98], tilt: [-0.28, 0] });
  k.box(1.14, 0.36, 0.62, P.cartBody, { at: [0, 0.6, 0.32] });
  k.box(1.14, 0.42, 0.5, P.cartBody, { at: [0, 0.62, 0.92] });
  k.box(1.06, 0.1, 0.54, P.cartSeat, { at: [0, 0.83, 0.3] });
  k.box(1.06, 0.48, 0.09, P.cartSeat, { at: [0, 1.12, 0.6], tilt: [-0.16, 0] });
  for (const x of [-0.54, 0.54]) {
    k.box(0.05, 1.3, 0.05, P.metal, { at: [x, 1.36, -0.66], tilt: [0.12, 0] });
    k.box(0.05, 1.12, 0.05, P.metal, { at: [x, 1.4, 0.84] });
  }
  k.box(1.24, 0.06, 1.86, P.cartTrim, { at: [0, 1.98, 0.08] });
  P.bags.slice(0, 2).forEach((c, i) => k.cyl(0.12, 0.12, 0.9, 8, c, { at: [i ? 0.24 : -0.24, 1.05, 1.12], tilt: [-0.25, 0] }));
  for (const [x, z] of [[-0.56, -0.86], [0.56, -0.86], [-0.56, 0.86], [0.56, 0.86]]) k.cyl(0.24, 0.24, 0.2, 10, P.tyre, { at: [x, 0.24, z], tilt: [0, Math.PI / 2] });
  return { body: shapeOf(k), trim: null, glass: null };
}

// A metre of hedge, along x: clipped square, its top a lighter green.
function hedgePiece() {
  const H = GROUNDS.hedge;
  const k = new Kit();
  k.place(0, 0, 0, 0);
  k.box(1, H.high - 0.25 + 0.5, H.thick, tone(P.hedge, 1.3), { at: [0, (H.high - 0.25 - 0.5) / 2, 0] });
  k.box(1, 0.25, H.thick * 0.74, tone(P.hedge, 1.7), { at: [0, H.high - 0.125, 0] });
  return { body: shapeOf(k), trim: null, glass: null };
}

const small = (make) => () => {
  const k = new Kit();
  k.place(0, 0, 0, 0);
  make(k);
  return { body: shapeOf(k), trim: null, glass: null };
};
const SMALL = {
  lamp: small((k) => STUFF.lantern(k, 2.5)),
  bench: small((k) => PIECES.bench(k)),
  washer: small((k) => PIECES.washer(k)),
  bin: small((k) => PIECES.bin(k)),
  divots: small((k) => PIECES.divots(k)),
  // The 1st green's flag, seen from a long way off: a stout stick, its
  // cloth out.
  flag: small((k) => {
    k.cyl(0.035, 0.035, 2.4, 6, P.paint, { at: [0, 1.2, 0] });
    k.box(0.56, 0.38, 0.03, P.flag, { at: [0.3, 2.18, 0] });
  }),
};

// Every built piece as it's kept ({ body, trim, glass }, each a shape or
// null), by name: what a green's grounds are stamped from.
export function builtPieces(fine = true) {
  return {
    shop: piece(`shop-${fine}`, () => shopPiece(fine)),
    hut: piece("hut", hutPiece),
    cart: piece("cart", cartPiece),
    hedge: piece("hedge", hedgePiece),
    ...Object.fromEntries(Object.keys(SMALL).map((name) => [name, piece(name, SMALL[name])])),
  };
}

// ---- Mown ground ------------------------------------------------------------------------

// A four-cornered patch laid on the ground as it lies: corners [[x, z],
// ...] round it, cut into cells about `step` across.
function patch(corners, step, heightAt, lift) {
  const [a, b, c, d] = corners;
  const nu = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) / step));
  const nv = Math.max(1, Math.ceil(Math.hypot(d[0] - a[0], d[1] - a[1]) / step));
  const pos = [];
  const index = [];
  for (let j = 0; j <= nv; j++) {
    for (let i = 0; i <= nu; i++) {
      const [s, t] = [i / nu, j / nv];
      const x = (a[0] * (1 - s) + b[0] * s) * (1 - t) + (d[0] * (1 - s) + c[0] * s) * t;
      const z = (a[1] * (1 - s) + b[1] * s) * (1 - t) + (d[1] * (1 - s) + c[1] * s) * t;
      pos.push(x, heightAt(x, z) + lift, z);
    }
  }
  for (let j = 0; j < nv; j++) {
    for (let i = 0; i < nu; i++) {
      const p = j * (nu + 1) + i;
      index.push(p, p + nu + 1, p + 1, p + 1, p + nu + 1, p + nu + 2);
    }
  }
  return faceUp(pos, index);
}
// (Whichever way its corners ran, its faces up.)
function faceUp(pos, index) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setIndex(index);
  geo.computeVertexNormals();
  if (geo.attributes.normal.getY(0) < 0) {
    for (let i = 0; i < index.length; i += 3) [index[i + 1], index[i + 2]] = [index[i + 2], index[i + 1]];
    geo.setIndex(index);
    geo.computeVertexNormals();
  }
  return geo;
}

// A line as points every `step` along it: [[x, z, along], ...].
function along(line, step) {
  const out = [];
  let run = 0;
  for (let i = 0; i < line.length - 1; i++) {
    const [a, b] = [line[i], line[i + 1]];
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.round(len / step));
    for (let k = 0; k < n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n, run + (len * k) / n]);
    run += len;
  }
  const end = line[line.length - 1];
  out.push([end[0], end[1], run]);
  return out;
}

// A fairway along `line`, `half` wide each side, narrowing to a rounded
// end at its start and running full into its green: its sheet, and its
// outline for its soft edge.
function fairway(line, half, heightAt, lift) {
  const pts = along(line, 6);
  const total = pts[pts.length - 1][2];
  const pos = [];
  const index = [];
  const left = [];
  const right = [];
  pts.forEach(([x, z, s], i) => {
    const [p, q] = [pts[Math.max(0, i - 1)], pts[Math.min(pts.length - 1, i + 1)]];
    const l = Math.hypot(q[0] - p[0], q[1] - p[1]) || 1;
    const [nx, nz] = [-(q[1] - p[1]) / l, (q[0] - p[0]) / l];
    // (Rounded in over its first 30 m; a touch narrower into the green.)
    const k = Math.sin((Math.min(1, s / 30) * Math.PI) / 2) * (1 - 0.25 * Math.max(0, 1 - (total - s) / 40));
    const w = Math.max(1.5, half * k);
    for (const side of [-1, 0, 1]) {
      const [px, pz] = [x + nx * w * side, z + nz * w * side];
      pos.push(px, heightAt(px, pz) + lift, pz);
    }
    left.push([x - nx * w, z - nz * w]);
    right.push([x + nx * w, z + nz * w]);
    if (i) {
      const b = (i - 1) * 3;
      for (const c of [0, 1]) index.push(b + c, b + c + 3, b + c + 1, b + c + 1, b + c + 3, b + c + 4);
    }
  });
  return { geo: faceUp(pos, index), outline: [...left, ...right.reverse()] };
}

// A round of ground (a green) on the ground as it lies.
function round(cx, cz, r, heightAt, lift, rings = 4, segments = 36) {
  const pos = [cx, heightAt(cx, cz) + lift, cz];
  const index = [];
  const outline = [];
  for (let j = 1; j <= rings; j++) {
    for (let i = 0; i < segments; i++) {
      const a = (i / segments) * Math.PI * 2;
      const [x, z] = [cx + (Math.cos(a) * r * j) / rings, cz + (Math.sin(a) * r * j) / rings];
      pos.push(x, heightAt(x, z) + lift, z);
      if (j === rings) outline.push([x, z]);
    }
  }
  for (let i = 0; i < segments; i++) index.push(0, 1 + i, 1 + ((i + 1) % segments));
  for (let j = 1; j < rings; j++) {
    for (let i = 0; i < segments; i++) {
      const [p, q] = [1 + (j - 1) * segments + i, 1 + (j - 1) * segments + ((i + 1) % segments)];
      index.push(p, p + segments, q, q, p + segments, q + segments);
    }
  }
  return { geo: faceUp(pos, index), outline };
}

// ---- The grounds ------------------------------------------------------------------------

const M = new THREE.Matrix4();
const Q = new THREE.Quaternion();
const TURN = new THREE.Euler();

// A green's grounds (sim/clubgrounds.mjs clubGrounds), on the ground
// heightAt(x, z) (the world's). high: the finer things (the buildings'
// glazing bars and slates, planters). One group; nothing in it is in play.
export function makeClubGrounds(grounds, heightAt, opts = {}) {
  return stepsThrough(makeClubGroundsSteps(grounds, heightAt, opts));
}
// The same a part at a time (a yield when the step's clock says so: sim/
// idlework.mjs stepDue), for a practice green built a step at a time: 40 -
// 90 ms of one step on the laptop, its signs' lettering the first time
// (docs/WEEK-PLAN.md C3). The same group.
export function* makeClubGroundsSteps(grounds, heightAt, { high = true } = {}) {
  const group = new THREE.Group();
  group.name = "club grounds";
  const lists = { body: [], trim: [], glass: [] };
  const stamp = (p, [x, z], turn = 0, { y = heightAt(x, z), stretch = 1 } = {}) => {
    M.compose(new THREE.Vector3(x, y, z), Q.setFromEuler(TURN.set(0, turn, 0)), new THREE.Vector3(stretch, 1, 1));
    for (const name of ["body", "trim", "glass"]) if (p[name]) lists[name].push(p[name].clone().applyMatrix4(M));
  };
  // (A building stands on the lowest ground under it: its walls reach down
  // past the rest.)
  const lowest = ([x, z], turn, hw, hd) => {
    const [c, s] = [Math.cos(turn), Math.sin(turn)];
    return Math.min(heightAt(x, z), ...[[-hw, -hd], [hw, -hd], [hw, hd], [-hw, hd]].map(([u, v]) => heightAt(x + u * c + v * s, z - u * s + v * c)));
  };
  const { shop, hut } = grounds;
  stamp(piece(`shop-${high}`, () => shopPiece(high)), shop.at, shop.turn, { y: lowest(shop.at, shop.turn, shop.wide / 2, shop.deep / 2 + shop.canopy) });
  stamp(piece("hut", hutPiece), hut.at, hut.turn, { y: lowest(hut.at, hut.turn, hut.size / 2, hut.size / 2) });
  for (const c of grounds.carts) stamp(piece("cart", cartPiece), c.at, c.turn, { y: heightAt(...c.at) + 0.06 });
  for (const at of grounds.lamps) stamp(piece("lamp", SMALL.lamp), at);
  for (const f of grounds.tee.furniture) stamp(piece(f.kind, SMALL[f.kind]), f.at, f.turn);
  if (stepDue()) yield "the club's grounds";
  // The hedge, a few metres at a time, each on its own ground.
  for (const [a, b] of grounds.hedges) {
    const len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    const n = Math.max(1, Math.round(len / 3));
    const turn = Math.atan2(-(b[1] - a[1]), b[0] - a[0]);
    for (let i = 0; i < n; i++) {
      const mid = [a[0] + ((b[0] - a[0]) * (i + 0.5)) / n, a[1] + ((b[1] - a[1]) * (i + 0.5)) / n];
      stamp(piece("hedge", hedgePiece), mid, turn, { stretch: len / n + 0.02 });
    }
  }
  if (stepDue()) yield "the club's grounds";
  // The 1st: its tee, its fairway away to its green, its bunkers, its flag.
  const hole = grounds.hole;
  const lie = (lift) => (x, z) => heightAt(x, z) + lift;
  const tee = { ...GRASS.tee };
  const teeMesh = new THREE.Mesh(patch(grounds.tee.corners, 1, heightAt, -0.012), grassMaterial(tee));
  teeMesh.receiveShadow = true;
  group.add(teeMesh);
  const teeEdge = [];
  grounds.tee.corners.forEach((p, i, all) => {
    const q = all[(i + 1) % all.length];
    for (let k = 0; k < 8; k++) teeEdge.push([p[0] + ((q[0] - p[0]) * k) / 8, p[1] + ((q[1] - p[1]) * k) / 8]);
  });
  group.add(edgeMesh(edgeStrip(teeEdge, 0.8, lie(-0.012)), grassMaterial({ ...tee, edge: true }), LAYER.tee));
  if (stepDue()) yield "the club's grounds";
  const fair = { ...GRASS.fairway, stripeWidth: 9 };
  const way = fairway(hole.fairway.line, hole.fairway.half, heightAt, -0.02);
  const wayMesh = new THREE.Mesh(way.geo, grassMaterial(fair));
  wayMesh.receiveShadow = true;
  group.add(wayMesh, edgeMesh(edgeStrip(way.outline, 3, lie(-0.02)), grassMaterial({ ...fair, edge: true }), LAYER.fairway));
  if (stepDue()) yield "the club's grounds";
  const green = { ...GRASS.green, stripeWidth: 2.4 };
  const disc = round(hole.green.at[0], hole.green.at[1], hole.green.r, heightAt, -0.004);
  const discMesh = new THREE.Mesh(disc.geo, grassMaterial(green));
  discMesh.receiveShadow = true;
  group.add(discMesh, edgeMesh(edgeStrip(disc.outline, 1.6, lie(-0.004)), grassMaterial({ ...GRASS.fringe, edge: true }), LAYER.fringe));
  hole.bunkers.forEach((b, i) => {
    const sand = makeBunker(b.rx, b.rz, { seed: 40 + i, y: 0 });
    sand.position.set(b.at[0], heightAt(...b.at) - 0.01, b.at[1]);
    sand.rotation.y = i * 1.3;
    group.add(sand);
  });
  {
    // (Its flag in the trim: it casts nothing from out there.)
    const [x, z] = hole.green.at;
    M.compose(new THREE.Vector3(x, heightAt(x, z), z), Q.setFromEuler(TURN.set(0, grounds.frame.turn + 0.5, 0)), new THREE.Vector3(1, 1, 1));
    lists.trim.push(piece("flag", SMALL.flag).body.clone().applyMatrix4(M));
  }
  if (stepDue()) yield "the club's grounds";
  // The paths and the car park, as a hole's are made (in a hole's frame: a
  // hole's [x, z] is the world's [-z, x]).
  const toHole = ([x, z]) => [-z, x];
  const groundAt = (hx, hz) => heightAt(hz, -hx);
  group.add(makePaths({ paths: grounds.paths.map((p) => ({ p: p.line.map(toHole), w: p.wide, m: p.m })) }, heightAt, { step: 2 }));
  if (stepDue()) yield "the club's grounds";
  const park = carparkFor(grounds.carPark.corners.map(toHole), { along: grounds.frame.holeWay([1, 0]), seed: 7 });
  const parked = makeCarparks({ carParks: [park] }, groundAt);
  if (parked) group.add(parked);
  if (stepDue()) yield "the club's grounds";
  // The tee's sign and markers, and the fingerpost where the path to the
  // green meets the walk, as a hole's signs are stood.
  const F = grounds.frame;
  const facing = (turn) => [-Math.cos(turn), Math.sin(turn)];
  const signs = {
    tee: { at: toHole(grounds.tee.sign.at), face: facing(grounds.tee.sign.face) },
    posts: [],
    plates: [],
    arrow: { at: toHole(grounds.post.at), along: F.holeWay([0, -1]), dir: F.holeWay([-1, 0]), text: "1st Tee" },
    markers: grounds.tee.markers.yellow.map(toHole),
    markerColour: "yellow",
    otherTees: [{ colour: "white", markers: grounds.tee.markers.white.map(toHole) }],
    aim: [],
  };
  group.add(makeSignage(signs, { number: 1, par: hole.par, yards: hole.yards }, groundAt));
  if (stepDue()) yield "the club's grounds";
  const board = makeSign("Pro Shop", { width: 2 });
  board.position.set(grounds.shopSign.at[0], heightAt(...grounds.shopSign.at), grounds.shopSign.at[1]);
  board.rotation.y = grounds.shopSign.turn;
  group.add(board);
  if (stepDue()) yield "the club's grounds";
  // The stamped pieces, as three shapes.
  const merged = (list) => {
    if (!list.length) return null;
    const geo = mergeGeometries(list);
    for (const g of list) g.dispose();
    return geo;
  };
  const body = new THREE.Mesh(merged(lists.body), kitMaterial());
  body.castShadow = true;
  body.receiveShadow = true;
  group.add(body);
  if (stepDue()) yield "the club's grounds";
  const trim = merged(lists.trim);
  if (trim) {
    const mesh = new THREE.Mesh(trim, kitMaterial());
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  const glass = merged(lists.glass);
  if (glass) {
    const mesh = skyGlass(new THREE.Mesh(glass, glassMaterial()));
    mesh.receiveShadow = true;
    group.add(mesh);
  }
  return group;
}
