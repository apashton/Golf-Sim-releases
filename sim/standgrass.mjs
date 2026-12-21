// The next shot's grass made ready while the ball flies (docs/STEADY-FRAMES-
// PLAN.md, 1.2b): the grass round the ball (look/lienest.js) and the long
// grass round it (look/longgrass.js), placed on another core
// (buildworker.js: the standGrass task) - every clump where course/
// holescenery.js growNest and growLongGrass put it on the page, to the last
// number - and handed back as the meshes' own arrays (each clump's matrix,
// its colour code, shade and ground's slope), so the page has nothing to
// work out: it wraps them in meshes and sends them to the card in the
// pause after the ball stops (course/standprep.js).
//
// Pure: plain data in, plain data out. The page's way (growNest,
// growLongGrass) is the same placement; test/standprep.test.mjs holds the
// two to the same numbers.

import { nestClumps, NEST } from "./nestclumps.mjs";
import { longGrassClumps, LONG_GRASS } from "./longgrass.mjs";
import { groundNormal } from "./holegrass.mjs";
import { drawnLift, restingLift } from "./lifts.mjs";
import { hayAt } from "./hay.mjs";
import { makePath } from "./course.mjs";
import { REAL_BALL_R } from "./ballsize.mjs";
import { holeSite, holeProbe } from "./holesite.mjs";
import { thinned, thinnedLong } from "./woodsfloor.mjs";

// A clump's matrix - stood at (x, y, z), turned `turn` about the upright,
// `h` tall - into `out` at clump `k` (16 numbers a clump), worked out as
// three.js works it out (Quaternion.setFromAxisAngle about the upright,
// then Matrix4.compose with a scale of 1, h, 1), so it's the same to the
// last number as InstancedMesh.setMatrixAt with that matrix.
export function clumpMatrix(out, k, x, y, z, turn, h) {
  const halfAngle = turn / 2;
  const s = Math.sin(halfAngle);
  const qx = 0 * s;
  const qy = 1 * s;
  const qz = 0 * s;
  const qw = Math.cos(halfAngle);
  const x2 = qx + qx;
  const y2 = qy + qy;
  const z2 = qz + qz;
  const xx = qx * x2;
  const xy = qx * y2;
  const xz = qx * z2;
  const yy = qy * y2;
  const yz = qy * z2;
  const zz = qz * z2;
  const wx = qw * x2;
  const wy = qw * y2;
  const wz = qw * z2;
  const sx = 1;
  const sy = h;
  const sz = 1;
  const o = k * 16;
  out[o] = (1 - (yy + zz)) * sx;
  out[o + 1] = (xy + wz) * sx;
  out[o + 2] = (xz - wy) * sx;
  out[o + 3] = 0;
  out[o + 4] = (xy - wz) * sy;
  out[o + 5] = (1 - (xx + zz)) * sy;
  out[o + 6] = (yz + wx) * sy;
  out[o + 7] = 0;
  out[o + 8] = (xz + wy) * sz;
  out[o + 9] = (yz - wx) * sz;
  out[o + 10] = (1 - (xx + yy)) * sz;
  out[o + 11] = 0;
  out[o + 12] = x;
  out[o + 13] = y;
  out[o + 14] = z;
  out[o + 15] = 1;
}

// The grass round the ball's mesh, as arrays: { n, matrix, lie } (lie: each
// clump's code - look/lienest.js nLie). clumps: nestClumps's (with a links
// hole's codes); place(x, z) -> [wx, wy, wz].
export function nestArrays(clumps, place) {
  const n = clumps.length;
  const matrix = new Float32Array(n * 16);
  const lie = new Float32Array(n);
  clumps.forEach((c, i) => {
    const [x, y, z] = place(c.x, c.z);
    clumpMatrix(matrix, i, x, y, z, c.turn, c.h);
    lie[i] = c.lie;
  });
  return { n, matrix, lie };
}

// The long grass's meshes, as arrays - one a clump shape, in the order
// look/longgrass.js makeLongGrass makes them (each shape as it first comes
// among the clumps; Standard's clumps first in each): [{ v, n, high, matrix,
// code, shade, norm, box }] - high: how many are Standard's; norm: each
// clump's ground's slope (world [x, y, z]); box: [cx, cy, cz, r, hMost],
// the clumps' feet within r of (cx, cy, cz) and the tallest's height, for
// the mesh's bounding sphere (look/longgrass.js longGrassFrom).
// field: longGrassClumps's { clumps, high }; place(x, z) -> [wx, wy, wz];
// slope(x, z) -> [x, y, z] or none (level).
export function longGrassArrays({ clumps, high }, place, slope = null) {
  const byShape = new Map();
  clumps.forEach((c, i) => {
    const v = c.v ?? 0;
    if (!byShape.has(v)) byShape.set(v, []);
    byShape.get(v).push([c, i < high]);
  });
  const out = [];
  for (const [v, list] of byShape) {
    const n = list.length;
    const matrix = new Float32Array(n * 16);
    const code = new Float32Array(n);
    const shade = new Float32Array(n);
    const norm = new Float32Array(n * 3);
    let lo = [Infinity, Infinity, Infinity];
    let hi = [-Infinity, -Infinity, -Infinity];
    let hMost = 0;
    list.forEach(([c], i) => {
      const [x, y, z] = place(c.x, c.z);
      clumpMatrix(matrix, i, x, y, z, c.turn, c.h);
      code[i] = c.code;
      shade[i] = c.shade ?? 1;
      norm.set(slope ? slope(c.x, c.z) : [0, 1, 0], i * 3);
      lo = [Math.min(lo[0], x), Math.min(lo[1], y), Math.min(lo[2], z)];
      hi = [Math.max(hi[0], x), Math.max(hi[1], y), Math.max(hi[2], z)];
      hMost = Math.max(hMost, c.h);
    });
    const mid = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2];
    let r = 0;
    for (let i = 0; i < n; i++) r = Math.max(r, Math.hypot(matrix[i * 16 + 12] - mid[0], matrix[i * 16 + 13] - mid[1], matrix[i * 16 + 14] - mid[2]));
    out.push({ v, n, high: list.filter(([, isHigh]) => isHigh).length, matrix, code, shade, norm, box: [...mid, r, hMost] });
  }
  return out;
}

// A hole's grass round the ball and long grass for a ball at rest at
// `ball` ([x, z], the hole's frame), as course/holescenery.js growNest and
// growLongGrass grow them:
//   lieAt(x, z), heightAt(x, z)  the hole's (course.js heightAt: shored)
//   layout, mapped               the hole's
//   paths                        holescenery.js grassPaths(L)
//   edge                         the hole's mower's line (mownEdge)
//   level                        { nest: Standard and up, long: Very low and
//                                  up's long grass (FROM_STANDARD), ultra }
// Returns { nest: nestArrays's or null, long: longGrassArrays's or null }.
export function standGrass({ ball, lieAt, heightAt, layout: L, mapped = false, paths = null, edge = null, floor = null, level }) {
  if (!ball) return { nest: null, long: null };
  // The page's surface (course.js surfaceHeight): every clump's lie is the
  // rough's or the first cut's - never water - so it's the ground's height
  // and the lie's drawn lift.
  const surface = (x, z, resting = false) => {
    const lie = lieAt(x, z);
    return heightAt(x, z) + (resting ? restingLift(lie, mapped) : drawnLift(lie, mapped));
  };
  let nest = null;
  if (level.nest) {
    const r = REAL_BALL_R;
    const cap = Math.max(0.004, surface(...ball, true) - surface(...ball) + (2 * r) / 3);
    const seed = Math.round(ball[0] * 131 + ball[1] * 977) | 0;
    const brown = L.links && L.links !== "green";
    const heights = L.links ? { ...NEST.height, rough: brown ? LONG_GRASS.kinds[3].h : NEST.height.rough, deep: LONG_GRASS.kinds[brown ? 2 : 4].h } : NEST.height;
    const clumps = nestClumps({ ball, lieAt, cap, seed, heights, paths });
    const floored = thinned(clumps, floor);
    if (L.links) for (const c of floored) c.lie = c.lie === NEST.lies.deep ? (brown ? 4 : 5) : c.lie === NEST.lies.rough && brown ? 3 : c.lie;
    // (World x is the hole's z, world z its -x: scenery.js toWorld.)
    if (floored.length) nest = nestArrays(floored, (x, z) => [z, surface(x, z), -x]);
  }
  let long = null;
  if (level.long) {
    const codes = { rough: L.links && L.links !== "green" ? 3 : 0, deep: L.links === "green" ? 4 : L.links ? 2 : 1 };
    const seed = Math.round(ball[0] * 977 + ball[1] * 131) | 0;
    const path = makePath(L.path);
    const field = thinnedLong(longGrassClumps({ centre: ball, lieAt, codes, setting: level.ultra ? "ultra" : "high", nest: nest ? NEST.radius : 0, seed, paths, edge, hay: (x, z) => hayAt(L, x, z, path) }), floor);
    const lift = drawnLift("rough", mapped);
    if (field.clumps.length) long = longGrassArrays(field, (x, z) => [z, heightAt(x, z) + lift, -x], (x, z) => groundNormal(heightAt, x, z));
  }
  return { nest, long };
}

// The same on another core (buildworker.js, look/offload.js): the hole made
// again from its recipe (sim/holesite.mjs) - only the page's own hole
// (probe) - and its grass placed for the ball at rest.
//   a: { site (holeSite's), probe (holeProbe's), ball, paths, edge, level,
//        floor (the ground under the trees: sim/woodsfloor.mjs),
//        mapped (the page's hole's) }
export function standGrassFrom(a) {
  const site = holeSite(a.site);
  const hole = site.hole;
  const lieAt = (x, z) => hole.lieAt(x, z);
  const probe = holeProbe(site.heightAt, lieAt, hole.layout);
  if (JSON.stringify(probe) !== JSON.stringify(a.probe)) throw new Error("not the page's hole");
  return standGrass({ ball: a.ball, lieAt, heightAt: site.heightAt, layout: hole.layout, mapped: a.mapped ?? !!hole.mapped, paths: a.paths ?? null, edge: a.edge ?? null, floor: a.floor ?? null, level: a.level });
}
