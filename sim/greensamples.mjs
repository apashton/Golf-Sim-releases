// The green's heights and slopes, sampled once a hole (docs/STEADY-FRAMES-
// PLAN.md, 1.2a): one lattice over the green's box, the slope shading's and
// the grid's both, so a set-up on the green lays its grid from numbers
// already there rather than asking the hole for tens of thousands of them.
//
// Today's cost, read from the code and the reports: the grid asked the
// hole's heightAt every 10 cm along every line on the green (40,000 - 58,000
// times on a mapped green, a few microseconds each), and on a mapped green
// each marker read its slope smoothed over 25 points at 9 places (up to
// 315,000 slopes); the shading 14,600 heights and slopes the first time it
// was wanted on a hole. The owner's mapped course: the grid 60 ms a set-up
// (331 at most), the shading about 375 ms a hole, all in the set-up's frame.
//
// So, once a hole, in the quiet moments (course/putting.js greenSamples):
//
// - The shading's own points (greenShadeBox: the same box and cell it has
//   always had), asked of the hole exactly as before - so the shading made
//   from them is the same to the last number (greengrid.js slopeShade's
//   `samples`).
// - Between them, finer (each of the shading's cells cut in `k`, so no
//   lattice cell is over SAMPLE_CELL), the same heights and slopes, for the
//   grid: read between the four round it (heightAt, gradientAt), within a
//   millimetre or so of the hole's own on its greens (a few at the sharpest
//   tier) - finer than the green drawn, whose own ground is joined straight
//   between heights half a metre apart. Outside the box, the hole's own.
//
// Only where a green can be (greenReach) is the hole asked whether a spot's
// on its green: on a mapped hole a spot past the edge of its lies' raster
// was worked out from every shape on the hole (sim/course.mjs
// mappedSurfaceAt), and the grid's square reaches well past the green -
// 450,000 asks, a quarter of a second, on Auld Grey Links' 2nd.
//
// Pure: no three.js. Hole frame (x down the hole, z right) for greenReach;
// world terms (x, z: course.js toWorld) for the rest, as the grid and the
// shading work in.

import { blobReach } from "./course.mjs";
import { polygonBounds } from "./terrain.mjs";
import { stepDue } from "./idlework.mjs";

// No lattice cell bigger than this (metres).
export const SAMPLE_CELL = 0.25;
// Lattice points asked of the hole in one step of the quiet moments' work:
// each is a height and a slope (a few microseconds each on a mapped green),
// so a step stays a few milliseconds.
export const SAMPLE_STEP = 300;

// The slope shading's box (world { x0, x1, z0, z1 }) and its cell, from the
// hole's green (layout.green: middle x, z and half-widths rx, rz, hole
// frame) - the numbers course/putting.js showShade has always used.
export function greenShadeBox(green) {
  const r = Math.max(green.rx ?? 0, green.rz ?? 0, 8) + 1.5;
  // The green's box, world terms (hole frame x down, z right -> world z, -x).
  const bounds = { x0: green.z - r, x1: green.z + r, z0: -green.x - r, z1: -green.x + r };
  const cell = Math.max(0.3, (2 * r) / 120);
  return { bounds, cell };
}

// The lattice's shape for a shading box: the shading's own points
// (nx + 1 by nz + 1, as greengrid.js slopeShade lays them) and the finer
// lattice's (NX + 1 by NZ + 1, k to a shading cell).
export function sampleGrid({ bounds, cell }, fine = SAMPLE_CELL) {
  const { x0, x1, z0, z1 } = bounds;
  const nx = Math.max(1, Math.ceil((x1 - x0) / cell));
  const nz = Math.max(1, Math.ceil((z1 - z0) / cell));
  const k = Math.max(1, Math.ceil(Math.max((x1 - x0) / nx, (z1 - z0) / nz) / fine - 1e-9));
  return { x0, x1, z0, z1, nx, nz, k, NX: nx * k, NZ: nz * k };
}

// A lattice point's place: every k-th the very number the shading works
// out for its own point (x0 + (x1 - x0) * i / nx), so those are asked at
// exactly the same spot.
function along(a0, a1, n, k, I) {
  return I % k === 0 ? a0 + ((a1 - a0) * (I / k)) / n : a0 + ((a1 - a0) * I) / (n * k);
}

// Where a hole's green can be: boxes (hole frame { x0, x1, z0, z1 }), one
// a green outline, and nowhere outside them does hole.onGreen say yes. A
// mapped hole's green is its lies' raster's green cells and its green
// outlines past the raster (sim/course.mjs lieRaster, mappedSurfaceAt) -
// each outline's box and a cell more (a links hole lists the course's other
// greens too: a box each, not one round them all); a made one's, its blob
// (insideBlob: its outline's box, or as far as its edge can reach). Null
// where there's no telling (a wild blob).
export function greenReach(layout, { margin = 1 } = {}) {
  const g = layout?.green;
  if (!g) return null;
  const grow = (b) => ({ x0: b.x0 - margin, x1: b.x1 + margin, z0: b.z0 - margin, z1: b.z1 + margin });
  if (layout.source === "map") {
    const polys = [g.poly, ...(layout.greens ?? [])].filter((p) => p?.length > 2);
    return polys.length ? polys.map((p) => grow(polygonBounds(p))) : null;
  }
  if (g.poly?.length > 2) return [grow(polygonBounds(g.poly))];
  const reach = blobReach(g);
  if (!(reach < Infinity)) return null;
  return [grow({ x0: g.x - reach, x1: g.x + reach, z0: g.z - reach, z1: g.z + reach })];
}

// The same in world terms (course.js toWorld: world x = hole z, world z =
// -hole x) - only those within `r` of `near` ([x, z], world) if it's given.
export function worldReach(boxes, near = null, r = Infinity) {
  if (!boxes) return null;
  const out = boxes.map((b) => ({ x0: b.z0, x1: b.z1, z0: -b.x1, z1: -b.x0 }));
  if (!near) return out;
  const gap = (b) => Math.hypot(Math.max(b.x0 - near[0], 0, near[0] - b.x1), Math.max(b.z0 - near[1], 0, near[1] - b.z1));
  return out.filter((b) => gap(b) <= r);
}

// onGreen(wx, wz) asked only inside one of `boxes` (world terms): no
// outside them, without asking. The same answers where they're
// greenReach's.
export function guardedInside(onGreen, boxes) {
  if (!boxes) return onGreen;
  return (x, z) => {
    for (const b of boxes) if (x >= b.x0 && x <= b.x1 && z >= b.z0 && z <= b.z1) return onGreen(x, z);
    return false;
  };
}

// Of a line's points 0 - n, evenly from `a` to `b` ([x, z]), the first and
// last that can fall in `box` ({ x0, x1, z0, z1 }), a point to spare each
// end - [from, to], from > to if none can. (The grid walks only those: the
// rest are outside the green and only end a run, as the first outside
// would.)
function spanOne(a, b, n, box) {
  let lo = 0;
  let hi = 1;
  for (const [p, d, m0, m1] of [
    [a[0], b[0] - a[0], box.x0, box.x1],
    [a[1], b[1] - a[1], box.z0, box.z1],
  ]) {
    if (Math.abs(d) < 1e-12) {
      if (p < m0 || p > m1) return [1, 0];
      continue;
    }
    const t0 = (m0 - p) / d;
    const t1 = (m1 - p) / d;
    lo = Math.max(lo, Math.min(t0, t1));
    hi = Math.min(hi, Math.max(t0, t1));
  }
  if (lo > hi) return [1, 0];
  return [Math.max(0, Math.floor(lo * n) - 1), Math.min(n, Math.ceil(hi * n) + 1)];
}

// The same for a list of boxes: from the first point that can fall in any
// to the last (the points between two are outside both, and only end a run).
export function spanWithin(a, b, n, boxes) {
  let from = Infinity;
  let to = -Infinity;
  for (const box of boxes) {
    const [f, t] = spanOne(a, b, n, box);
    if (f > t) continue;
    from = Math.min(from, f);
    to = Math.max(to, t);
  }
  return from <= to ? [from, to] : [1, 0];
}

// The samples, a lattice row at a time: yields after each SAMPLE_STEP
// points asked, returns the GreenSamples. heightAt, gradientAt, inside:
// the hole's own, world terms (course.js worldHeight, worldGradient and
// onGreen turned to world).
export function* greenSampleSteps({ heightAt, gradientAt, inside, box, fine = SAMPLE_CELL, step = SAMPLE_STEP }) {
  const L = sampleGrid(box, fine);
  const { x0, x1, z0, z1, nx, nz, k, NX, NZ } = L;
  const W = NX + 1;
  const h = new Float32Array(W * (NZ + 1));
  const gx = new Float32Array(h.length);
  const gz = new Float32Array(h.length);
  // The shading's own points, as asked (not rounded to 32 bits): it's made
  // from these to the last number.
  const sw = nx + 1;
  const shade = { nx, nz, h: new Float64Array(sw * (nz + 1)), gx: new Float64Array(sw * (nz + 1)), gz: new Float64Array(sw * (nz + 1)), on: new Uint8Array(sw * (nz + 1)) };
  let asked = 0;
  for (let J = 0; J <= NZ; J++) {
    const z = along(z0, z1, nz, k, J);
    const own = J % k === 0;
    for (let I = 0; I <= NX; I++) {
      const x = along(x0, x1, nx, k, I);
      const H = heightAt(x, z);
      const [GX, GZ] = gradientAt(x, z);
      const at = J * W + I;
      h[at] = H;
      gx[at] = GX;
      gz[at] = GZ;
      if (own && I % k === 0) {
        const s = (J / k) * sw + I / k;
        shade.h[s] = H;
        shade.gx[s] = GX;
        shade.gz[s] = GZ;
        shade.on[s] = inside(x, z) ? 1 : 0;
      }
      // (Sooner as the step's clock says: on a mapped green `step` points
      // were up to 86 ms on a slow machine - a step on the trickle while a
      // recording's made, docs/STEADY-FRAMES-PLAN.md 1.9.)
      if (++asked % step === 0 || ((asked & 15) === 0 && stepDue())) yield { did: "the green's heights and slopes", row: J, of: NZ };
    }
  }
  return new GreenSamples({ ...L, h, gx, gz, shade, heightAt, gradientAt });
}

// All at once (tests, and a set-up that came before the quiet moments got
// to it - course/putting.js asks the hole itself then, as it always did).
export function greenSamples(opts) {
  const it = greenSampleSteps(opts);
  for (;;) {
    const r = it.next();
    if (r.done) return r.value;
  }
}

export class GreenSamples {
  constructor({ x0, x1, z0, z1, nx, nz, k, NX, NZ, h, gx, gz, shade, heightAt, gradientAt }) {
    Object.assign(this, { x0, x1, z0, z1, nx, nz, k, NX, NZ, h, gx, gz, shade });
    this.exactHeight = heightAt;
    this.exactGradient = gradientAt;
    const sx = NX / (x1 - x0);
    const sz = NZ / (z1 - z0);
    const W = NX + 1;
    // (Arrow functions: handed to the grid as its heightAt and gradientAt.)
    // Where (x, z) falls in the lattice: its cell's first point and how far
    // across it; null outside.
    const cellOf = (x, z) => {
      if (!(x >= x0 && x <= x1 && z >= z0 && z <= z1)) return null;
      const fx = (x - x0) * sx;
      const fz = (z - z0) * sz;
      const i = Math.min(NX - 1, Math.floor(fx));
      const j = Math.min(NZ - 1, Math.floor(fz));
      return [j * W + i, fx - i, fz - j];
    };
    const mix = (a, at, u, v) => a[at] * (1 - u) * (1 - v) + a[at + 1] * u * (1 - v) + a[at + W] * (1 - u) * v + a[at + W + 1] * u * v;
    this.heightAt = (x, z) => {
      const c = cellOf(x, z);
      return c ? mix(h, c[0], c[1], c[2]) : heightAt(x, z);
    };
    this.gradientAt = (x, z) => {
      const c = cellOf(x, z);
      return c ? [mix(gx, c[0], c[1], c[2]), mix(gz, c[0], c[1], c[2])] : gradientAt(x, z);
    };
  }

  // What it holds, in bytes (for the memory ledger's reading of a hole).
  get bytes() {
    const s = this.shade;
    return this.h.byteLength * 3 + s.h.byteLength * 3 + s.on.byteLength;
  }
}
