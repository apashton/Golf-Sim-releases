// The turf's edge round a dug bunker: the grass rolled over the rim and
// hanging a few centimetres over the sand, soil in the shade under it, and
// tufts spilling down off it here and there - real ground with a thickness,
// where the picture had a line painted on the sand (the owner, 16 December
// 2026: "Bunkers are one thing I still don't think we've perfected yet").
// Only the picture: the ball plays as it did.
//
// Pure: the shape alone, for look/turflip.js to draw.

import { outSide, outwardNormals } from "./bandline.mjs";
import { wallDistance, wallLine, wallViews } from "./walls.mjs";

// Across it, from the grass to the soil: how far out from the bunker's
// outline (metres; negative over the sand), how far up from the ground at
// the rim, how much of it's grass (1) rather than soil (0).
export const LIP = {
  rows: [
    { off: 0.035, up: 0.004, grass: 1 },
    { off: -0.015, up: 0.012, grass: 1 },
    { off: -0.045, up: -0.02, grass: 0.85 },
    { off: -0.035, up: -0.055, grass: 0.3 },
    { off: 0.01, up: -0.1, grass: 0 },
  ],
  // Its edge never quite even: in and out by this much (metres), over
  // about a metre along it, and thicker and thinner by this share.
  waver: 0.02,
  thick: 0.35,
  // Tufts spilling over it: a metre of edge has this many, each this wide
  // at its root, reaching this far down (least, most).
  tufts: 110,
  tuftWide: [0.002, 0.006],
  tuftDown: [0.025, 0.1],
  // Mown grass (a fairway or a fringe running to the edge) hangs this much
  // shorter than the rough does.
  mownShort: 0.65,
};

const RIM_OUT = 0.05;

function random(seed) {
  let s = seed | 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Whether a wall stands at (x, z) on the rim of s (the hole's frame), so no
// lip is laid there: but for LIP_LAP metres at each of its ends, where it's
// hardly out of the sand and a hairline of light showed along its top.
export const LIP_LAP = 0.5;
export function wallNoLip(s, x, z) {
  return wallViews(s).some((v) => {
    if (wallDistance(v, x, z, 0.6) >= 0.04) return false;
    const { pts, length } = wallLine(v);
    const lap = Math.min(LIP_LAP, length / 4);
    return [pts[0], pts[pts.length - 1]].every(([a, b]) => Math.hypot(a - x, b - z) > lap);
  });
}

// Soil standing behind a bunker's rim all the way round, out of sight: where
// a wall's end, the sand and the ground don't quite meet, it shows there
// rather than the sky. { position, index }.
export const LINER = { out: 0.05, under: 0.04, deep: 0.9, join: 0.06 };
// skip(wx, wz): none there (well inside another's sand). step: a point at
// least every so many metres along it, where the ground drops away between
// the outline's own (the corner where two bunkers meet).
export function rimLiner(points, heightAt, { deep = LINER.deep, skip = () => false, step = Infinity } = {}) {
  if (step < Infinity) {
    const own = points;
    points = own.flatMap(([x, z], i) => {
      const [qx, qz] = own[(i + 1) % own.length];
      if (skip(x, z) && skip(qx, qz)) return [[x, z]];
      const k = Math.max(1, Math.ceil(Math.hypot(qx - x, qz - z) / step));
      return Array.from({ length: k }, (_, j) => [x + ((qx - x) * j) / k, z + ((qz - z) * j) / k]);
    });
  }
  const n = points.length;
  const normals = outwardNormals(points, outSide(points));
  const position = [];
  const index = [];
  points.forEach(([x, z], i) => {
    const [ux, uz] = normals[i];
    const px = x + ux * LINER.out;
    const pz = z + uz * LINER.out;
    const y = heightAt(px, pz) - LINER.under;
    position.push(px, y, pz, px, y - deep, pz);
    const [a, b] = [i * 2, ((i + 1) % n) * 2];
    if (skip(x, z) && skip(...points[(i + 1) % n])) return;
    index.push(a, a + 1, b, b, a + 1, b + 1);
  });
  return { position: new Float32Array(position), index: new Uint32Array(index) };
}

// The ground laid again in a band round a walled bunker's rim, so none of
// what was cut away for its walls shows as a gap: from its edge (a little
// over it, at the height just outside: past a wall the ground's at its
// foot) out over COLLAR's metres. { position, index }.
export const COLLAR = [-0.03, 0.06, 0.4, 0.85, 1.3];
export function rimCollar(points, heightAt, lift = 0.003) {
  const n = points.length;
  const normals = outwardNormals(points, outSide(points));
  const position = [];
  const index = [];
  const R = COLLAR.length;
  points.forEach(([x, z], i) => {
    const [ux, uz] = normals[i];
    COLLAR.forEach((off) => {
      const at = Math.max(off, COLLAR[1]);
      position.push(x + ux * off, heightAt(x + ux * at, z + uz * at) + lift, z + uz * off);
    });
  });
  // (Facing up, whichever way round the outline runs.)
  const turn = outSide(points) > 0;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    for (let k = 0; k + 1 < R; k++) {
      const [a, b, c, d] = [i * R + k, i * R + k + 1, j * R + k, j * R + k + 1];
      if (turn) index.push(a, b, c, c, b, d);
      else index.push(a, c, b, c, d, b);
    }
  }
  return { position: new Float32Array(position), index: new Uint32Array(index) };
}

// points: the bunker's outline, [[wx, wz], ...] in order either way round,
// the points the ground is cut to; heightAt(wx, wz): the grass there;
// skip(wx, wz): no lip there (a wall, water, another's sand); ragged (0 - 1):
// how broken its edge; mown(wx, wz): how much the grass there is mown (0
// the rough, 1 a fringe or fairway). The lip as arrays, or null with none
// of it wanted: { position, normal, grass, mown, hang, index } - hang (three a corner): how far
// a tuft's tip is from where it lies flat, so it can be drawn in from afar.
export function turfLip(points, heightAt, { skip = () => false, ragged = 0, mown = () => 0, seed = 1 } = {}) {
  const n = points.length;
  if (n < 3) return null;
  const rand = random(seed);
  const normals = outwardNormals(points, outSide(points));
  const keep = points.map(([x, z]) => !skip(x, z));
  if (!keep.some(Boolean)) return null;
  const position = [];
  const normal = [];
  const grass = [];
  const hang = [];
  const cut = [];
  const index = [];
  const rows = LIP.rows;
  const phase = [rand() * 6.28, rand() * 6.28, rand() * 6.28];
  let along = 0;
  const lip = points.map(([x, z], i) => {
    const prev = points[(i + n - 1) % n];
    if (i) along += Math.hypot(x - prev[0], z - prev[1]);
    const wave = Math.sin(along * 5.1 + phase[0]) * 0.5 + Math.sin(along * 11.7 + phase[1]) * 0.3 + Math.sin(along * 2.3 + phase[2]) * 0.2;
    // (The grass's height a hand's breadth out: at the outline itself the
    // ground's already on its way down.)
    const [ux, uz] = normals[i];
    return { x, z, y: heightAt(x + ux * RIM_OUT, z + uz * RIM_OUT), in: wave * LIP.waver * (1 + 1.5 * ragged), thick: 1 + LIP.thick * wave, mown: mown(x + ux * 0.4, z + uz * 0.4) };
  });
  // (Its normals up on the grass, so it's lit as the turf it's part of, and
  // turned out over the sand as it rolls over.)
  const tilt = [0, 0.15, 0.75, 0.95, 1];
  lip.forEach((p, i) => {
    const [ux, uz] = normals[i];
    rows.forEach((r, k) => {
      const off = r.off + (k ? p.in : 0);
      const up = r.up < 0 ? r.up * p.thick : r.up;
      // (Out on the grass it lies on the ground there.)
      const base = k ? p.y : heightAt(p.x + ux * off, p.z + uz * off);
      position.push(p.x + ux * off, base + up, p.z + uz * off);
      const t = tilt[k];
      const l = Math.hypot(t, 1 - 0.8 * t) || 1;
      normal.push((-ux * t) / l, (1 - 0.8 * t) / l, (-uz * t) / l);
      grass.push(r.grass);
      cut.push(p.mown);
      hang.push(0, 0, 0);
    });
  });
  // Faced so the side over the sand and up is the front.
  const front = (a, b, c) => {
    const at = (v) => position.slice(v * 3, v * 3 + 3);
    const [A, B, C] = [at(a), at(b), at(c)];
    const u = B.map((v, k) => v - A[k]);
    const w = C.map((v, k) => v - A[k]);
    const x = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]];
    const m = [0, 1, 2].map((k) => normal[a * 3 + k] + normal[b * 3 + k] + normal[c * 3 + k]);
    if (x[0] * m[0] + x[1] * m[1] + x[2] * m[2] >= 0) index.push(a, b, c);
    else index.push(a, c, b);
  };
  const R = rows.length;
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n;
    if (!keep[i] || !keep[j]) continue;
    for (let k = 0; k + 1 < R; k++) {
      const [a, b, c, d] = [i * R + k, i * R + k + 1, j * R + k, j * R + k + 1];
      front(a, b, c);
      front(c, b, d);
    }
    // Its tufts, off the rolled edge (row 1), thicker in clumps.
    const [p, q] = [lip[i], lip[j]];
    const len = Math.hypot(q.x - p.x, q.z - p.z);
    const want = len * LIP.tufts * (0.35 + 1.3 * rand()) * (1 + 0.5 * ragged);
    const count = Math.floor(want + rand());
    for (let m = 0; m < count; m++) {
      const t = rand();
      const [ux, uz] = [normals[i][0] + (normals[j][0] - normals[i][0]) * t, normals[i][1] + (normals[j][1] - normals[i][1]) * t];
      const x = p.x + (q.x - p.x) * t;
      const z = p.z + (q.z - p.z) * t;
      const y = p.y + (q.y - p.y) * t;
      const inBy = rows[1].off + p.in + (q.in - p.in) * t;
      const [tx, tz] = [(q.x - p.x) / (len || 1), (q.z - p.z) / (len || 1)];
      const w = LIP.tuftWide[0] + (LIP.tuftWide[1] - LIP.tuftWide[0]) * rand();
      const down = (LIP.tuftDown[0] + (LIP.tuftDown[1] - LIP.tuftDown[0]) * rand() ** 2) * (1 + 0.6 * ragged) * (1 - LIP.mownShort * p.mown);
      const reach = 0.012 + rand() * 0.03;
      const side = (rand() - 0.5) * 0.035;
      const v = position.length / 3;
      // (Off the rolled edge or a little down its front.)
      const low = rand();
      const root = [x + ux * (inBy - 0.03 * low), y + rows[1].up - 0.03 * low, z + uz * (inBy - 0.03 * low)];
      const tip = [-ux * reach + tx * side, -down, -uz * reach + tz * side];
      position.push(root[0] - tx * w, root[1], root[2] - tz * w, root[0] + tx * w, root[1], root[2] + tz * w, root[0], root[1], root[2]);
      hang.push(0, 0, 0, 0, 0, 0, ...tip);
      const g = 0.8 + rand() * 0.55;
      grass.push(g * 0.8, g * 0.8, g);
      for (let c = 0; c < 3; c++) {
        normal.push(-ux * 0.45, 0.89, -uz * 0.45);
        cut.push(p.mown);
      }
      index.push(v, v + 1, v + 2);
    }
  }
  return { position: new Float32Array(position), normal: new Float32Array(normal), grass: new Float32Array(grass), mown: new Float32Array(cut), hang: new Float32Array(hang), index: new Uint32Array(index) };
}
