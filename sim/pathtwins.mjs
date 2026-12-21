// One path where two holes each have their own copy of it (the owner, 17
// December 2026: "the double backing of paths or weird junctions are still
// existent"). A hole from a map has the paths near it read off its own
// sheets, each good to about 3 m (docs/REAL-COURSES.md, 20), so where the
// ground between a green and the next tee is on both holes' sheets, the
// same path is there twice: the hole's own and the next hole's as drawn on
// it (course/holescenery.js nextTeeSight), a few metres apart - two strips
// side by side that cross and part, which the cart then drives along one
// of. Where the next hole's path runs alongside one of this hole's own,
// that stretch of it is left out, and where it parts from it, it starts
// from the hole's own path, so they meet as one junction.
//
// Hole frame, metres; paths { p: [[x, z], ...], w, m }. Pure.

import { simplifyLine } from "./paths.mjs";

export const TWIN = {
  // A point of the next hole's path within `near` metres of the middle of
  // one of this hole's own, running the same way (within `turn` radians
  // either way), is on a twin of it...
  near: 11,
  turn: 0.6,
  // ...where at least `least` metres of it in a row are: a shorter run is
  // one path crossing another, kept.
  least: 8,
  // Points along a path this far apart (metres) as it's looked over.
  step: 1,
  // A piece of path left shorter than this (metres) is dropped.
  scrap: 12,
  // The pieces kept, eased to points no more than this off the line
  // (metres).
  ease: 0.3,
};

// A line's points every `step` metres.
function resampled(pts, step) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length; i++) {
    const [ax, az] = pts[i - 1];
    const [bx, bz] = pts[i];
    const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, bz - az) / step));
    for (let s = 1; s <= n; s++) out.push([ax + ((bx - ax) * s) / n, az + ((bz - az) * s) / n]);
  }
  return out;
}

// The nearest point on any of `lines` to (x, z): { d, at: [x, z], dir:
// [dx, dz] (unit, along that stretch) }.
function nearestOn(lines, x, z) {
  let best = { d: Infinity, at: null, dir: null };
  for (const line of lines) {
    for (let i = 1; i < line.length; i++) {
      const [ax, az] = line[i - 1];
      const [bx, bz] = line[i];
      const dx = bx - ax;
      const dz = bz - az;
      const len2 = dx * dx + dz * dz;
      if (!len2) continue;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (z - az) * dz) / len2));
      const px = ax + dx * t;
      const pz = az + dz * t;
      const d = Math.hypot(x - px, z - pz);
      if (d < best.d) {
        const l = Math.sqrt(len2);
        best = { d, at: [px, pz], dir: [dx / l, dz / l] };
      }
    }
  }
  return best;
}

const length = (pts) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);

// The next hole's paths (`next`) without the stretches that are twins of
// this hole's own (`own`), each piece that parts from one starting (or
// ending) on it. Paths not near any of the hole's own come back as they
// were.
export function withoutTwins(own, next, T = TWIN) {
  const lines = (own ?? []).filter((p) => p?.p?.length >= 2).map((p) => p.p);
  if (!lines.length || !next?.length) return next ?? [];
  const cos = Math.cos(T.turn);
  const out = [];
  for (const path of next) {
    if (!(path?.p?.length >= 2)) continue;
    const pts = resampled(path.p, T.step);
    const near = pts.map(([x, z]) => nearestOn(lines, x, z));
    const twin = pts.map((p, i) => {
      const n = near[i];
      if (!(n.d < T.near)) return false;
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
      return Math.abs(((b[0] - a[0]) * n.dir[0] + (b[1] - a[1]) * n.dir[1]) / l) >= cos;
    });
    // Runs of twin points too short to be a twin (a crossing) aren't.
    for (let i = 0; i < pts.length; ) {
      if (!twin[i]) {
        i++;
        continue;
      }
      let j = i;
      while (j + 1 < pts.length && twin[j + 1]) j++;
      if ((j - i) * T.step < T.least) for (let k = i; k <= j; k++) twin[k] = false;
      i = j + 1;
    }
    if (!twin.some(Boolean)) {
      out.push(path);
      continue;
    }
    // The pieces left, each starting (or ending) on the hole's own path
    // where it parts from it.
    for (let i = 0; i < pts.length; ) {
      if (twin[i]) {
        i++;
        continue;
      }
      let j = i;
      while (j + 1 < pts.length && !twin[j + 1]) j++;
      let piece = pts.slice(i, j + 1);
      if (i > 0) piece = [near[i - 1].at, ...piece];
      if (j < pts.length - 1) piece = [...piece, near[j + 1].at];
      if (length(piece) >= T.scrap) out.push({ ...path, p: simplifyLine(piece, T.ease).map(([x, z]) => [Math.round(x * 100) / 100, Math.round(z * 100) / 100]) });
      i = j + 1;
    }
  }
  return out;
}

// A hole's own paths with no two copies of one: the longest kept whole,
// each other one without the stretches that run beside one kept before it
// (a hole from a map can have the same path from two sheets). The same list
// where none has a twin.
export function oneOfEach(paths, T = TWIN) {
  if (!(paths?.length > 1)) return paths;
  const len = (p) => (p?.p?.length >= 2 ? length(p.p) : 0);
  const order = paths.map((p, i) => i).sort((a, b) => len(paths[b]) - len(paths[a]));
  const kept = [];
  let changed = false;
  for (const i of order) {
    const pieces = withoutTwins(kept, [paths[i]], T);
    if (pieces.length !== 1 || pieces[0] !== paths[i]) changed = true;
    kept.push(...pieces);
  }
  return changed ? kept : paths;
}
