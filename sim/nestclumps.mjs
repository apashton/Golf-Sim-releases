// The grass round the ball's placement (look/lienest.js draws it): where
// its clumps go round a ball at rest, pure (no three.js, no page) - so
// another core can place it too (sim/standgrass.mjs: the next shot's grass
// made ready while the ball flies, docs/STEADY-FRAMES-PLAN.md 1.2b), and
// for the tests. Moved here from look/lienest.js as it was, to the last
// number.

import { grassPathRoom, TALL_GRASS } from "./tufts.mjs";

// The lies blades grow in, and how tall they stand (metres) in each.
export const NEST = {
  lies: { semi: 0, rough: 1, deep: 2 },
  height: { semi: 0.045, rough: 0.09, deep: 0.17 },
  radius: 12,
  // None within this of a fringe or green: they stop at a clean line, as
  // the mower leaves it (the owner, 19 October 2026: "the line between
  // long grass and short grass can be clean"), not thinning out over a
  // couple of metres as they did.
  clear: 0.25,
  // How much taller a clump may be for each metre from the ball.
  slope: 0.3,
  // Within this of the ball, a third of its height at most.
  near: 0.1,
  // How many to try on Standard.
  count: 3500,
};

// Surfaces a clump stops short of (by NEST.clear).
const THIN_BEFORE = new Set(["fringe", "green"]);
// Round a clump, where it's looked at for them.
const AROUND = Array.from({ length: 6 }, (_, i) => [Math.cos((i * Math.PI) / 3), Math.sin((i * Math.PI) / 3)]);

// A small seeded random (so the same rest gives the same patch).
function random(seed) {
  let s = seed | 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Where the clumps go round a ball at rest. ball: [x, z]; lieAt(x, z): the
// lie there (same frame); cap: the most a clump may stand right by the
// ball, metres over the ground (a third of the way up the ball, from its
// foot); radius: how far out they go; count: how many to try; heights:
// how tall they stand in each lie (a links hole's own: course.js); paths:
// the hole's cart paths (its own and those between holes), kept off.
// Returns [{ x, z, h, lie, turn, d }] - h the clump's height (metres), lie
// its code (NEST.lies), turn radians, d metres from the ball.
export function nestClumps({ ball, lieAt, cap, seed = 1, radius = NEST.radius, count = NEST.count, heights = NEST.height, paths = null }) {
  const [bx, bz] = ball;
  if (!(lieAt(bx, bz) in NEST.lies)) return [];
  const rand = random(seed);
  // How far each spot is from a fringe or green, on a half-metre grid
  // (read once a cell: a lie is worked out for each clump itself).
  const cell = 0.5;
  const n = Math.ceil((radius + NEST.clear) / cell);
  const side = 2 * n + 1;
  const thin = new Uint8Array(side * side);
  for (let i = 0; i < side; i++) {
    for (let j = 0; j < side; j++) thin[i * side + j] = THIN_BEFORE.has(lieAt(bx + (i - n) * cell, bz + (j - n) * cell)) ? 1 : 0;
  }
  const steps = Math.ceil(NEST.clear / cell) + 1;
  const toThin = (x, z) => {
    const ci = Math.round((x - bx) / cell) + n;
    const cj = Math.round((z - bz) / cell) + n;
    let best = Infinity;
    for (let di = -steps; di <= steps; di++) {
      for (let dj = -steps; dj <= steps; dj++) {
        const i = ci + di;
        const j = cj + dj;
        if (i < 0 || j < 0 || i >= side || j >= side || !thin[i * side + j]) continue;
        best = Math.min(best, Math.hypot(bx + (i - n) * cell - x, bz + (j - n) * cell - z));
      }
    }
    return best;
  };
  const out = [];
  for (let k = 0; k < count; k++) {
    // Densest by the ball: most of them in the first few metres.
    const d = radius * Math.pow(rand(), 1.6);
    const a = rand() * Math.PI * 2;
    const x = bx + Math.cos(a) * d;
    const z = bz + Math.sin(a) * d;
    const turn = rand() * Math.PI * 2;
    const size = 0.7 + rand() * 0.5;
    const keep = rand();
    const lie = lieAt(x, z);
    if (!(lie in NEST.lies)) continue;
    // Stopping at a clean line short of a fringe or green (looked at
    // round the clump where the grid says one's near), and thinning
    // towards the patch's edge.
    if (toThin(x, z) < NEST.clear + cell && AROUND.some(([dx, dz]) => THIN_BEFORE.has(lieAt(x + dx * NEST.clear, z + dz * NEST.clear)))) continue;
    const fade = 1 - Math.max(0, (d - radius * 0.6) / (radius * 0.4));
    // And before a cart path.
    const byPath = grassPathRoom(paths, x, z, heights[lie] > TALL_GRASS);
    if (keep > fade * byPath || byPath <= 0) continue;
    const h = Math.min(heights[lie] * size, cap + NEST.slope * Math.max(0, d - NEST.near));
    out.push({ x, z, h, lie: NEST.lies[lie], turn, d });
  }
  return out;
}
