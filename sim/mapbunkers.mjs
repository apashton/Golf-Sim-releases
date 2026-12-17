// A map's plain bunkers drawn as a designed hole's dug ones are: their sand
// a surface of its own to a clean edge, the grass painted right up to it and
// the turf rolled over its rim (look/mapbunkers.js) - where they were sand
// painted on the ground from the hole's half-metre cells, a soft brown line
// round it and a staircase on a steep edge (the owner, 16 December 2026:
// "Bunkers are one thing I still don't think we've perfected yet").
// Only the picture: the ball plays on the map's own outline, which the
// drawn one is never more than SOFT.most from.
//
// Pure: the outline drawn, and the hole's painted cells without that sand.

import { LIE_CODES } from "./course.mjs";
import { insidePolygon, distanceToEdge } from "./terrain.mjs";
import { cutBunker } from "./holeedits/cuts.mjs";
import { edgeOf, wallDistance, wallLine, wallViews } from "./walls.mjs";

// The outline drawn: a point every `step` metres, each eased towards its
// neighbours `passes` times and brought back to within a third of `most`
// metres of the map's; then `again` times more, as a corner brought back
// is a corner still - never more than `most` from it at the end.
export const SOFT = { step: 0.3, passes: 14, again: 4, most: 0.35 };

// The bunkers drawn so: the map's plain ones (not walled, a pot, a waste
// area or dug by hand: those are drawn their own way).
export const drawnBunkers = (layout) => (layout?.bunkers ?? []).filter((b) => cutBunker(b) && b.poly?.length >= 3);

// The outlines `bunkers` are drawn to, in turn: each a curve, but as it is
// within `near` metres of another's sand, so two that run together still do.
export function softOutlines(bunkers, near = 0.6) {
  const boxes = bunkers.map((b) => edgeOf(b).box);
  return bunkers.map((b, i) => {
    const by = bunkers.filter((o, j) => j !== i && boxes[j].x0 - near < boxes[i].x1 && boxes[j].x1 + near > boxes[i].x0 && boxes[j].z0 - near < boxes[i].z1 && boxes[j].z1 + near > boxes[i].z0);
    return softOutline(b.poly, by.length ? { hold: (x, z) => by.some((o) => insidePolygon(o.poly, x, z) || distanceToEdge(o.poly, x, z) < near) } : {});
  });
}

// The outline a walled bunker of a map's is drawn to: as it is along its
// walls, which stand on it, eased into a curve everywhere else.
export function softWalled(s) {
  const views = wallViews(s);
  // (Each wall's two ends put in as points of their own: the rim curved in
  // before it got there, and the last of the wall stood out in the grass.)
  const ends = views.flatMap((v) => {
    const { pts } = wallLine(v);
    return [pts[0], pts[pts.length - 1]];
  });
  const from = edgeOf(s).pts;
  const poly = from.flatMap((a, i) => {
    const b = from[(i + 1) % from.length];
    const [dx, dz] = [b[0] - a[0], b[1] - a[1]];
    const len2 = dx * dx + dz * dz || 1;
    const on = ends
      .map((p) => ({ p, u: ((p[0] - a[0]) * dx + (p[1] - a[1]) * dz) / len2 }))
      .filter(({ p, u }) => u > 1e-6 && u < 1 - 1e-6 && Math.hypot(a[0] + dx * u - p[0], a[1] + dz * u - p[1]) < 1e-6)
      .sort((p, q) => p.u - q.u);
    return [a, ...on.map(({ p }) => p)];
  });
  return softOutline(poly, { hold: (x, z) => views.some((v) => wallDistance(v, x, z) < 1e-4) });
}

// A map's outline, its straight sides and corners eased into a curve (not
// where hold(x, z)).
export function softOutline(poly, { step = SOFT.step, passes = SOFT.passes, again = SOFT.again, most = SOFT.most, hold = null } = {}) {
  const from = [];
  for (let i = 0; i < poly.length; i++) {
    const [ax, az] = poly[i];
    const [bx, bz] = poly[(i + 1) % poly.length];
    const n = Math.max(1, Math.round(Math.hypot(bx - ax, bz - az) / step));
    for (let k = 0; k < n; k++) from.push([ax + ((bx - ax) * k) / n, az + ((bz - az) * k) / n]);
  }
  const held = from.map(([x, z]) => !!hold?.(x, z));
  const ease = (pts, times) => {
    for (let p = 0; p < times; p++) {
      const last = pts;
      const n = last.length;
      pts = last.map(([x, z], i) => {
        if (held[i]) return [x, z];
        const [px, pz] = last[(i - 1 + n) % n];
        const [qx, qz] = last[(i + 1) % n];
        return [(px + 2 * x + qx) / 4, (pz + 2 * z + qz) / 4];
      });
    }
    return pts;
  };
  const within = (pts, far) =>
    pts.map(([x, z], i) => {
      const dx = x - from[i][0];
      const dz = z - from[i][1];
      const d = Math.hypot(dx, dz);
      const k = d > far ? far / d : 1;
      return [from[i][0] + dx * k, from[i][1] + dz * k];
    });
  return within(ease(within(ease(from, passes), most * 0.3), again), most);
}

// How much the grass at (x, z) is mown: 1 for a fringe, fairway or tee by
// the hole's lie raster, part of the way for the first cut, 0 in the rough.
const MOWN = { fairway: 1, fringe: 1, green: 1, tee: 1, semi: 0.5 };
export function mownAt(raster, x, z) {
  const ix = Math.round((x - raster.x0) / raster.cell);
  const iz = Math.round((z - raster.z0) / raster.cell);
  if (ix < 0 || iz < 0 || ix >= raster.nx || iz >= raster.nz) return 0;
  return MOWN[LIE_CODES[raster.lie[iz * raster.nx + ix]]] ?? 0;
}

// The hole's lie raster (sim/course.mjs lieRaster) for painting, with the
// sand of `bunkers` turned into the grass nearest it, in a copy of its lies
// (play reads the raster as made); the raster itself with none of them.
export function grassUnder(raster, bunkers) {
  if (!bunkers.length) return raster;
  const { nx, nz, cell } = raster;
  const sand = [LIE_CODES.indexOf("bunker"), LIE_CODES.indexOf("greenside")];
  const water = LIE_CODES.indexOf("water");
  const lie = Uint8Array.from(raster.lie);
  for (const b of bunkers) {
    let x0 = Infinity, z0 = Infinity, x1 = -Infinity, z1 = -Infinity;
    for (const [x, z] of edgeOf(b).pts) {
      x0 = Math.min(x0, x);
      z0 = Math.min(z0, z);
      x1 = Math.max(x1, x);
      z1 = Math.max(z1, z);
    }
    const ix0 = Math.max(1, Math.floor((x0 - raster.x0) / cell) - 1);
    const ix1 = Math.min(nx - 2, Math.ceil((x1 - raster.x0) / cell) + 1);
    const iz0 = Math.max(1, Math.floor((z0 - raster.z0) / cell) - 1);
    const iz1 = Math.min(nz - 2, Math.ceil((z1 - raster.z0) / cell) + 1);
    // In from its edge, a ring of cells at a time.
    for (;;) {
      const turned = [];
      for (let iz = iz0; iz <= iz1; iz++) {
        for (let ix = ix0; ix <= ix1; ix++) {
          const i = iz * nx + ix;
          if (!sand.includes(lie[i])) continue;
          for (const j of [i - 1, i + 1, i - nx, i + nx]) {
            if (sand.includes(lie[j]) || lie[j] === water) continue;
            turned.push(i, lie[j]);
            break;
          }
        }
      }
      if (!turned.length) break;
      for (let k = 0; k < turned.length; k += 2) lie[turned[k]] = turned[k + 1];
    }
  }
  return { ...raster, lie };
}
