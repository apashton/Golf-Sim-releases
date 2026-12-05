// The parts the club's buildings are made of (look/clubhouse.js: the
// clubhouse; look/clubgrounds.js: the pro shop and the starter's hut):
// faces coloured corner by corner, walls with their windows and doors let
// into them, slopes of slates, stone flags, and what stands on a terrace.
// Each goes into a Kit (look/club.js) - or two, where its fine parts and
// its glass are kept apart from its masses.
//
// In the club's family (look/signs.js): painted timber, cream and dark
// green, a little metal - nothing black, nothing pure white.

import * as THREE from "three";
import { PALETTE } from "./palette.js";
import { HOUSE, wallCells, slateRows } from "../sim/clubhouse.mjs";

const P = PALETTE;
// How far a building's walls reach below the ground, how far a window's
// glass stands back from the wall's face, and a plinth's top
// (sim/clubhouse.mjs HOUSE).
const SUNK = HOUSE.sunk;
const REVEAL = HOUSE.reveal;
const PLINTH = HOUSE.plinth;

export const tone = (hex, k = 1) => new THREE.Color(hex).multiplyScalar(k);
export function seeded(seed) {
  let r = (Math.abs(Math.round(seed)) * 9301 + 49297) % 233280;
  return () => (r = (r * 9301 + 49297) % 233280) / 233280;
}

// ---- Faces coloured corner by corner ------------------------------------------------

// Flat faces, each corner its own colour: a wall darker up under its
// eaves, a roof's slates, the terrace's flags. Its geometry goes into a
// Kit as it is (Kit.add with no colour).
export class Sheet {
  constructor() {
    this.pos = [];
    this.col = [];
  }

  tri(a, b, c, ca, cb = ca, cc = ca) {
    this.pos.push(a[0], a[1], a[2], b[0], b[1], b[2], c[0], c[1], c[2]);
    this.col.push(ca.r, ca.g, ca.b, cb.r, cb.g, cb.b, cc.r, cc.g, cc.b);
  }

  // A triangle turned to face `facing`, whichever way its corners came.
  tri3(a, b, c, col, facing) {
    const n = normalOf(a, b, c);
    if (n[0] * facing[0] + n[1] * facing[1] + n[2] * facing[2] < 0) this.tri(a, c, b, col);
    else this.tri(a, b, c, col);
  }

  // A four-sided face a, b, c, d (round it), one colour or one a corner
  // ([ca, cb, cc, cd]); turned to face `facing` if that's given.
  quad(a, b, c, d, cols, facing = null) {
    let [ca, cb, cc, cd] = Array.isArray(cols) ? cols : [cols, cols, cols, cols];
    if (facing) {
      const n = normalOf(a, b, d);
      if (n[0] * facing[0] + n[1] * facing[1] + n[2] * facing[2] < 0) {
        [b, d] = [d, b];
        [cb, cd] = [cd, cb];
      }
    }
    this.tri(a, b, c, ca, cb, cc);
    this.tri(a, c, d, ca, cc, cd);
  }

  get empty() {
    return this.pos.length === 0;
  }

  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute("position", new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute("color", new THREE.Float32BufferAttribute(this.col, 3));
    g.computeVertexNormals();
    return g;
  }
}
function normalOf(a, b, c) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  return [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx];
}

// A shape on plan ([[x, z], ...]) standing from y0 to y1.
export function prism(pts, y0, y1) {
  const shape = new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z)));
  return new THREE.ExtrudeGeometry(shape, { depth: y1 - y0, bevelEnabled: false }).rotateX(-Math.PI / 2).translate(0, y0, 0);
}

// A pane of glass, w x h, facing +z: the deep blue-grey at its foot, paler
// towards its top, as glass with the sky in it.
export function pane(w, h) {
  const g = new THREE.PlaneGeometry(w, h);
  const lo = tone(P.window, 0.95);
  const hi = new THREE.Color(P.window).lerp(new THREE.Color(P.windowSky), 0.45);
  const y = g.attributes.position;
  const col = new Float32Array(y.count * 3);
  for (let i = 0; i < y.count; i++) {
    const c = y.getY(i) > 0 ? hi : lo;
    col.set([c.r, c.g, c.b], i * 3);
  }
  g.setAttribute("color", new THREE.BufferAttribute(col, 3));
  return g;
}

// ---- Walls and what's let into them ----------------------------------------------------
// Each in a wall's own frame (Kit.place): x along the wall as it's looked
// at from outside, y up from the ground, z out of it, the wall's face at
// z = 0.

// A wall from x0 to x1 and y0 to y1 with openings in it ([{ x0, x1, y0,
// y1 }]), each opening's sides and head let back `deep` and darker than
// the wall (they're in its shade); its top `band` darker (`under`: how
// dark, up under the eaves). lit: the whole wall's shade (under a balcony).
export function wall(k, x0, x1, y0, y1, hex, holes = [], { deep = REVEAL, under = 0.8, band = 0.7, lit = 1 } = {}) {
  const s = new Sheet();
  const c = tone(hex, lit);
  const at = (y) => c.clone().multiplyScalar(y > y1 - band + 1e-6 ? 1 - (1 - under) * ((y - (y1 - band)) / band) : 1);
  // (Cut round its openings, and where its top band's shade begins:
  // sim/clubhouse.mjs wallCells.)
  for (const [a, lo, b, hi] of wallCells(x0, x1, y0, y1, holes, [y1 - band])) {
    const [cl, ch] = [at(lo), at(hi)];
    s.quad([a, lo, 0], [b, lo, 0], [b, hi, 0], [a, hi, 0], [cl, cl, ch, ch]);
  }
  for (const h of holes) {
    const side = c.clone().multiplyScalar(0.8);
    const head = c.clone().multiplyScalar(0.66);
    s.quad([h.x0, h.y0, -deep], [h.x0, h.y0, 0], [h.x0, h.y1, 0], [h.x0, h.y1, -deep], side, [1, 0, 0]);
    s.quad([h.x1, h.y0, -deep], [h.x1, h.y0, 0], [h.x1, h.y1, 0], [h.x1, h.y1, -deep], side, [-1, 0, 0]);
    s.quad([h.x0, h.y1, -deep], [h.x1, h.y1, -deep], [h.x1, h.y1, 0], [h.x0, h.y1, 0], head, [0, -1, 0]);
    // (A doorway's step; a window has its sill.)
    if (h.step) s.quad([h.x0, h.y0, -deep], [h.x1, h.y0, -deep], [h.x1, h.y0, 0], [h.x0, h.y0, 0], tone(P.flagstone, 0.8), [0, 1, 0]);
  }
  k.add(s.geometry(), null);
}

// The triangle of wall under a gable: from (x0, y0) and (x1, y0) up to its
// peak at (xp, y1).
export function gableWall(k, x0, x1, xp, y0, y1, hex, lit = 1) {
  const s = new Sheet();
  const lo = tone(hex, lit);
  const hi = tone(hex, lit * 0.86);
  s.tri([x0, y0, 0], [x1, y0, 0], [xp, y1, 0], lo, lo, hi);
  k.add(s.geometry(), null);
}

// A window in its opening `h`: a painted frame, its glass (into the glass's
// own kit `g`), `lights` of them side by side with mullions between, each
// `across` panes wide and the whole `up` panes high, a meeting rail across
// its middle (a sash); a stone sill under it and a stone head over it.
export function windowIn(k, g, h, { deep = REVEAL, lights = 1, across = 2, up = 2, frame = P.paint, sill = true, head = true, rail = true, fine = true } = {}) {
  const w = h.x1 - h.x0;
  const tall = h.y1 - h.y0;
  const cx = (h.x0 + h.x1) / 2;
  const cy = (h.y0 + h.y1) / 2;
  const z = -deep + 0.07;
  const f = 0.07;
  for (const x of [h.x0 + f / 2, h.x1 - f / 2]) k.box(f, tall, 0.1, frame, { at: [x, cy, z] });
  for (const y of [h.y0 + f / 2, h.y1 - f / 2]) k.box(w, f, 0.1, frame, { at: [cx, y, z] });
  g.add(pane(w - f, tall - f), null, { at: [cx, cy, -deep + 0.01] });
  for (let i = 1; i < lights; i++) k.box(0.09, tall, 0.1, frame, { at: [h.x0 + (w * i) / lights, cy, z] });
  if (rail) k.box(w, 0.07, 0.1, frame, { at: [cx, cy, z] });
  if (fine) {
    const n = lights * across;
    for (let i = 1; i < n; i++) if (i % across) k.box(0.04, tall, 0.08, frame, { at: [h.x0 + (w * i) / n, cy, z] });
    for (let j = 1; j < up; j++) if (!(rail && j * 2 === up)) k.box(w, 0.04, 0.08, frame, { at: [cx, h.y0 + (tall * j) / up, z] });
  }
  if (sill) k.box(w + 0.26, 0.1, deep + 0.12, P.dressedStone, { at: [cx, h.y0 - 0.05, (0.12 - deep) / 2] });
  if (head) k.box(w + 0.3, 0.2, 0.14, P.dressedStone, { at: [cx, h.y1 + 0.13, 0] });
}

// A pair of doors in their opening `h`: a painted frame, each leaf glazed
// above a solid panel (`glazed`: the share of its height that's glass), a
// fanlight `fan` high over them (none: 0), brass knobs.
export function doorIn(k, g, h, { deep = REVEAL, hex = P.signBoard, frame = P.paint, fan = 0.42, glazed = 0.6, fine = true } = {}) {
  const w = h.x1 - h.x0;
  const cx = (h.x0 + h.x1) / 2;
  const z = -deep + 0.07;
  const f = 0.09;
  for (const x of [h.x0 + f / 2, h.x1 - f / 2]) k.box(f, h.y1 - h.y0, 0.12, frame, { at: [x, (h.y0 + h.y1) / 2, z] });
  k.box(w, f, 0.12, frame, { at: [cx, h.y1 - f / 2, z] });
  const top = fan ? h.y1 - fan : h.y1 - f;
  if (fan) {
    k.box(w, f, 0.12, frame, { at: [cx, top + f / 2, z] });
    g.add(pane(w - 2 * f, fan - 2 * f), null, { at: [cx, top + fan / 2, -deep + 0.01] });
    if (fine) for (const x of [-0.25, 0, 0.25]) k.box(0.04, fan - 2 * f, 0.08, frame, { at: [cx + x * w, top + fan / 2, z] });
  }
  const lw = (w - 2 * f) / 2;
  const tall = top - h.y0;
  const kick = tall * (1 - glazed);
  for (const s of [-1, 1]) {
    const lx = cx + (s * lw) / 2;
    for (const x of [lx - lw / 2 + 0.05, lx + lw / 2 - 0.05]) k.box(0.1, tall, 0.08, hex, { at: [x, h.y0 + tall / 2, z] });
    k.box(lw, 0.12, 0.08, hex, { at: [lx, top - 0.06, z] });
    k.box(lw, kick, 0.08, hex, { at: [lx, h.y0 + kick / 2, z] });
    const gh = tall - kick - 0.12;
    g.add(pane(lw - 0.2, gh), null, { at: [lx, h.y0 + kick + gh / 2, -deep + 0.01] });
    if (fine) {
      k.box(0.04, gh, 0.07, hex, { at: [lx, h.y0 + kick + gh / 2, z] });
      for (const t of [1 / 3, 2 / 3]) k.box(lw - 0.2, 0.04, 0.07, hex, { at: [lx, h.y0 + kick + gh * t, z] });
      // (A brass knob by where the leaves meet.)
      k.box(0.05, 0.05, 0.08, P.gilt, { at: [cx + s * 0.07, h.y0 + kick + 0.08, z + 0.05] });
    }
  }
}

// Dressed stone up a corner at `x`, the wall running off it towards `dir`
// (+1 or -1): long and short turn about (`odd` starts on a short one, as
// the corner's other face does where this starts long).
export function quoins(k, x, dir, y0, y1, seed, odd = false) {
  const rand = seeded(seed);
  const h = 0.3;
  const n = Math.floor((y1 - y0) / h);
  for (let i = 0; i < n; i++) {
    const len = (i % 2 === 1) !== odd ? 0.26 : 0.48;
    k.box(len, h - 0.025, 0.12, tone(P.dressedStone, 0.93 + rand() * 0.13), { at: [x + (dir * len) / 2, y0 + h * (i + 0.5), 0] });
  }
}

// The stone plinth along a wall's foot from x0 to x1.
export function plinth(k, x0, x1, top = PLINTH) {
  k.box(x1 - x0, top + SUNK, 0.16, P.stone, { at: [(x0 + x1) / 2, (top - SUNK) / 2, 0] });
  k.box(x1 - x0, 0.08, 0.22, tone(P.dressedStone, 0.96), { at: [(x0 + x1) / 2, top, 0] });
}

// ---- The roof ------------------------------------------------------------------------------

// The slates: lifted a little from the palette's (the front slope's turned
// from an afternoon's sun), and how far one's tone may stray from the next.
export const SLATE = { lift: 1.45, vary: 0.3 };

// A slope of slates: from `o` (an end of its eaves) `len` along `ax` and
// `run` up `up` (unit vectors: it faces ax x up), laid in courses, each
// slate a touch its own tone, a few weathered pale or dark, and each
// course darker towards its top, in the shade of the course over it.
// fine false: the whole slope one face. span(v): the stretch along the
// eaves that's laid at `v` up the slope ([from, to]: a wing's slope stops
// where it runs in under the main roof).
export function slates(s, o, ax, up, len, run, { hex = P.roofSlate, fine = true, seed = 1, course = 0.3, wide = 0.42, span = null } = {}) {
  const pt = (u, v) => [o[0] + ax[0] * u + up[0] * v, o[1] + ax[1] * u + up[1] * v, o[2] + ax[2] * u + up[2] * v];
  const base = new THREE.Color(hex);
  const rand = seeded(seed);
  // (Standard: a dozen broad bands in place of the slates, so a slope
  // that's cut short still is. The laying is sim/clubhouse.mjs slateRows.)
  const rows = fine ? slateRows(len, run, { course, wide, span }) : slateRows(len, run, { course: run / 12, wide: len, stagger: false, span });
  for (const [u0, u1, v0, v1] of rows) {
    let t = fine ? SLATE.lift * (1 + (rand() - 0.5) * SLATE.vary) : SLATE.lift;
    const odd = rand();
    if (fine && odd < 0.06) t *= 1.2;
    else if (fine && odd > 0.95) t *= 0.82;
    const lo = base.clone().multiplyScalar(t * (fine ? 1.06 : 1));
    const hi = base.clone().multiplyScalar(t * (fine ? 0.78 : 1));
    s.quad(pt(u0, v0), pt(u1, v0), pt(u1, v1), pt(u0, v1), [lo, lo, hi, hi]);
  }
}

// A slope's underside (what's seen of it from under its overhang), from
// u0 to u1 along its eaves.
export function soffit(s, o, ax, up, u0, u1, run) {
  const pt = (u, v) => [o[0] + ax[0] * u + up[0] * v, o[1] + ax[1] * u + up[1] * v, o[2] + ax[2] * u + up[2] * v];
  s.quad(pt(u0, 0), pt(u0, run), pt(u1, run), pt(u1, 0), tone(P.paint, 0.8));
}

// A four-sided cap: from a square `a` half-wide at y0 in to one `b`
// half-wide at y1, about (x, z).
export function taper(s, x, z, a, y0, b, y1, hex) {
  const lo = tone(hex);
  const hi = tone(hex, 0.92);
  const sq = (h, y) => [[x - h, y, z + h], [x + h, y, z + h], [x + h, y, z - h], [x - h, y, z - h]];
  const p = sq(a, y0);
  const q = sq(b, y1);
  const out = [[0, 0.5, 1], [1, 0.5, 0], [0, 0.5, -1], [-1, 0.5, 0]];
  for (let i = 0; i < 4; i++) s.quad(p[i], p[(i + 1) % 4], q[(i + 1) % 4], q[i], [lo, lo, hi, hi], out[i]);
}

// ---- What stands on the terrace and in the garden -----------------------------------
// Each in its own frame (Kit.place), standing on y = 0.

export const STUFF = {
  // A round table under a parasol, its panels the club's green and canvas
  // turn about, and four chairs.
  table(k) {
    k.cyl(0.5, 0.5, 0.05, 14, P.timber, { at: [0, 0.74, 0] });
    k.cyl(0.05, 0.05, 0.72, 6, P.signBoard, { at: [0, 0.36, 0] });
    k.cyl(0.26, 0.3, 0.05, 10, P.signBoard, { at: [0, 0.025, 0] });
    k.cyl(0.025, 0.025, 1.75, 6, P.timberGrain, { at: [0, 1.62, 0] });
    const s = new Sheet();
    const n = 8;
    const r = 1.15;
    const rim = 2.08;
    const peak = [0, 2.5, 0];
    for (let i = 0; i < n; i++) {
      const a0 = (i / n) * Math.PI * 2;
      const a1 = ((i + 1) / n) * Math.PI * 2;
      const p0 = [Math.cos(a0) * r, rim, Math.sin(a0) * r];
      const p1 = [Math.cos(a1) * r, rim, Math.sin(a1) * r];
      const hex = i % 2 ? P.signBoard : P.canvas;
      s.tri3(p0, p1, peak, tone(hex), [0, 1, 0]);
      s.tri3(p0, p1, peak, tone(hex, 0.72), [0, -1, 0]);
      // (Its valance, hanging from the rim.)
      const q0 = [p0[0], rim - 0.14, p0[2]];
      const q1 = [p1[0], rim - 0.14, p1[2]];
      const out = [Math.cos((a0 + a1) / 2), 0, Math.sin((a0 + a1) / 2)];
      s.quad(q0, q1, p1, p0, tone(hex, 0.94), out);
      s.quad(q0, q1, p1, p0, tone(hex, 0.7), [-out[0], 0, -out[2]]);
    }
    k.add(s.geometry(), null);
    k.add(new THREE.SphereGeometry(0.05, 6, 4), P.gilt, { at: [0, 2.53, 0] });
    for (let i = 0; i < 4; i++) {
      const a = Math.PI / 4 + (i * Math.PI) / 2;
      const [x, z] = [Math.sin(a) * 0.86, Math.cos(a) * 0.86];
      // (Each facing the table.)
      const turn = a + Math.PI;
      const at = (dx, y, dz) => [x + dx * Math.cos(turn) + dz * Math.sin(turn), y, z - dx * Math.sin(turn) + dz * Math.cos(turn)];
      k.box(0.44, 0.05, 0.44, P.timber, { at: at(0, 0.45, 0), turn });
      k.box(0.44, 0.5, 0.05, P.timber, { at: at(0, 0.72, -0.2), turn });
      for (const [dx, dz] of [[-0.19, -0.19], [0.19, -0.19], [-0.19, 0.19], [0.19, 0.19]]) k.box(0.05, 0.45, 0.05, P.timberGrain, { at: at(dx, 0.225, dz), turn });
    }
  },
  // A planter: a dark green painted box with a clipped ball of box in it.
  planter(k) {
    k.box(0.56, 0.5, 0.56, P.signBoard, { at: [0, 0.25, 0] });
    k.box(0.62, 0.06, 0.62, P.paint, { at: [0, 0.5, 0] });
    k.add(new THREE.SphereGeometry(0.36, 10, 7), P.hedge, { at: [0, 0.86, 0] });
  },
  // A lantern on a post: dark green, its glass a warm cream.
  lantern(k, high = 1.5) {
    k.cyl(0.04, 0.055, high, 8, P.signBoard, { at: [0, high / 2, 0] });
    k.box(0.2, 0.05, 0.2, P.signBoard, { at: [0, high + 0.02, 0] });
    k.box(0.17, 0.26, 0.17, P.canvas, { at: [0, high + 0.17, 0] });
    for (const [x, z] of [[-0.09, -0.09], [0.09, -0.09], [-0.09, 0.09], [0.09, 0.09]]) k.box(0.03, 0.26, 0.03, P.signBoard, { at: [x, high + 0.17, z] });
    const s = new Sheet();
    taper(s, 0, 0, 0.15, high + 0.3, 0.02, high + 0.46, P.signBoard);
    k.add(s.geometry(), null);
  },
  // A basket of flowers hanging from a bracket.
  basket(k, rand) {
    k.box(0.04, 0.04, 0.42, P.signBoard, { at: [0, 0.42, 0.21] });
    k.cyl(0.012, 0.012, 0.36, 4, P.signBoard, { at: [0, 0.24, 0.38] });
    k.add(new THREE.SphereGeometry(0.2, 8, 6), P.hedge, { at: [0, 0, 0.38] });
    const head = new THREE.OctahedronGeometry(0.08, 0);
    for (let i = 0; i < 9; i++) {
      const a = rand() * Math.PI * 2;
      const up = 0.02 + rand() * 0.2;
      k.add(head, P.flowers[i % 2 ? 0 : 4], { at: [Math.cos(a) * 0.19, up, 0.38 + Math.sin(a) * 0.19] });
    }
  },
};

// Stone flags from (x0, z0) to (x1, z1) at height y: in rows, each flag its
// own width and a touch its own tone. fine false: one face.
export function paving(s, x0, x1, z0, z1, y, { seed = 1, fine = true, deep = 0.75, hex = P.flagstone } = {}) {
  if (!fine) {
    s.quad([x0, y, z1], [x1, y, z1], [x1, y, z0], [x0, y, z0], tone(hex), [0, 1, 0]);
    return;
  }
  const rand = seeded(seed);
  const rows = Math.max(1, Math.round((z1 - z0) / deep));
  const dz = (z1 - z0) / rows;
  for (let j = 0; j < rows; j++) {
    let x = x0 - rand() * 0.5;
    while (x < x1 - 1e-6) {
      const w = 0.6 + rand() * 0.6;
      const a = Math.max(x0, x);
      const b = Math.min(x1, x + w);
      if (b - a > 0.02) s.quad([a, y, z0 + (j + 1) * dz], [b, y, z0 + (j + 1) * dz], [b, y, z0 + j * dz], [a, y, z0 + j * dz], tone(hex, 0.89 + rand() * 0.2), [0, 1, 0]);
      x += w;
    }
  }
}

// ---- Glass -------------------------------------------------------------------------------

// The glass's one material: dark, a little of the sky in it (skyGlass).
let glassMat = null;
export function glassMaterial() {
  glassMat ??= new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.12, metalness: 0.3, envMapIntensity: 0.36 });
  glassMat.userData.shared = true;
  return glassMat;
}

// A sheet of glass takes the sky of the scene it's drawn in (each scene
// keeps its own once its weather changes; golf pong's green hands none
// out): taken as it's drawn. Only ever from a scene that has one - a pass
// drawn without one leaves the glass as it is, rather than have its
// program made again and again.
export function skyGlass(mesh) {
  mesh.onBeforeRender = (renderer, scene) => {
    const sky = scene.userData?.envMap;
    const m = mesh.material;
    if (!sky || m.envMap === sky) return;
    // (From none to one, the material's program is made again; one sky to
    // another is the same program.)
    if (!m.envMap) m.needsUpdate = true;
    m.envMap = sky;
  };
  return mesh;
}
