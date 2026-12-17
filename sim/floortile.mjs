// What lies on the ground under the trees, close to: a square of it
// (FLOOR_TILE.metres a side, its edges meeting so it repeats), painted once
// as numbers and coloured by the ground's shader (look/glsl/floor.js). Four
// in one picture:
//   red    fallen leaves, how light each is - the gaps between them dark
//   green  needles, the same: strewn every way, a few cones' bits
//   blue   mud: smooth, with lumps, hollows and the odd stone
//   alpha  how high the litter lies, so its edge into the grass is broken
//          leaf by leaf rather than a soft line
// Pure.

import { mulberry32 } from "./mathutil.mjs";
import { stepDue } from "./idlework.mjs";

export const FLOOR_TILE = { metres: 3.2, size: 1024, phone: 512 };

// Smooth noise that meets itself at the square's edges: n lumps across.
function wrapped(rand, n) {
  const g = Float32Array.from({ length: n * n }, () => rand());
  return (u, v) => {
    const x = u * n;
    const y = v * n;
    const i = Math.floor(x);
    const j = Math.floor(y);
    const a = x - i;
    const b = y - j;
    const fa = a * a * (3 - 2 * a);
    const fb = b * b * (3 - 2 * b);
    const i0 = ((i % n) + n) % n;
    const i1 = (i0 + 1) % n;
    const j0 = (((j % n) + n) % n) * n;
    const j1 = (j0 + n) % (n * n);
    return (g[j0 + i0] * (1 - fa) + g[j0 + i1] * fa) * (1 - fb) + (g[j1 + i0] * (1 - fa) + g[j1 + i1] * fa) * fb;
  };
}

// The square's pixels (RGBA, size x size), a part at a time.
export function* floorTileSteps({ size = FLOOR_TILE.size, seed = 11 } = {}) {
  const rand = mulberry32(seed);
  const n = size * size;
  const leaf = new Float32Array(n).fill(0.1);
  const pine = new Float32Array(n).fill(0.16);
  const high = new Float32Array(n);
  const at = (x, y) => (((y % size) + size) % size) * size + (((x % size) + size) % size);
  const metre = size / FLOOR_TILE.metres;
  const lumps = wrapped(rand, 9);
  const small = wrapped(rand, 40);
  const grit = wrapped(rand, 190);
  // The leaves, the lowest first: each a pointed oval with a rib, its own
  // shade, lighter on one side of the rib, its edge darker.
  const leaves = Math.round(FLOOR_TILE.metres ** 2 * 780);
  for (let k = 0; k < leaves; k++) {
    const top = k / leaves;
    const cx = rand() * size;
    const cy = rand() * size;
    const half = (0.024 + 0.028 * rand() * rand() + 0.006) * metre;
    const wide = half * (0.42 + 0.22 * rand());
    const a = rand() * Math.PI * 2;
    const ca = Math.cos(a);
    const sa = Math.sin(a);
    const kind = rand();
    const own = (kind < 0.5 ? 0.3 + 0.18 * rand() : kind < 0.85 ? 0.48 + 0.2 * rand() : 0.72 + 0.28 * rand()) * (0.55 + 0.45 * top);
    const side = (rand() - 0.5) * 0.16;
    const R = Math.ceil(half);
    for (let y = -R; y <= R; y++)
      for (let x = -R; x <= R; x++) {
        const u = (x * ca + y * sa) / half;
        if (u <= -1 || u >= 1) continue;
        const v = (-x * sa + y * ca) / wide;
        const e = 1 - u * u;
        const w = Math.abs(v) / e;
        if (w >= 1) continue;
        const i = at(Math.round(cx + x), Math.round(cy + y));
        leaf[i] = own * (w > 0.8 ? 0.82 : 1) * (w < 0.09 ? 0.8 : 1) + (v > 0 ? side : -side) * own;
        high[i] = 0.15 + 0.85 * (0.35 * top + 0.65 * lumps(i % size / size, Math.floor(i / size) / size));
      }
    if (stepDue()) yield "the leaves on the ground";
  }
  // The needles: pairs of thin strokes every way, darker below.
  const needles = Math.round(FLOOR_TILE.metres ** 2 * 5200);
  for (let k = 0; k < needles; k++) {
    const top = k / needles;
    const x0 = rand() * size;
    const y0 = rand() * size;
    const a = rand() * Math.PI * 2;
    const long = (0.035 + 0.045 * rand()) * metre;
    const own = (0.28 + 0.55 * rand() * (0.5 + 0.5 * rand())) * (0.5 + 0.5 * top);
    const bend = (rand() - 0.5) * 0.5;
    for (let s = 0; s < long; s += 0.8) {
      const b = a + (bend * s) / long;
      pine[at(Math.round(x0 + Math.cos(b) * s), Math.round(y0 + Math.sin(b) * s))] = own;
    }
    if (stepDue()) yield "the needles on the ground";
  }
  // Twigs over both.
  for (let k = 0; k < FLOOR_TILE.metres ** 2 * 9; k++) {
    const x0 = rand() * size;
    const y0 = rand() * size;
    let a = rand() * Math.PI * 2;
    const long = (0.08 + 0.2 * rand()) * metre;
    const own = 0.2 + 0.35 * rand();
    for (let s = 0; s < long; s += 0.7) {
      if (rand() < 0.03) a += (rand() - 0.5) * 0.7;
      const x = Math.round(x0 + Math.cos(a) * s);
      const y = Math.round(y0 + Math.sin(a) * s);
      for (const [dx, dy, v] of [[0, 0, own], [1, 0, own * 0.8], [0, 1, 0.08]]) {
        leaf[at(x + dx, y + dy)] = v;
        pine[at(x + dx, y + dy)] = v;
      }
    }
  }
  yield "the twigs on the ground";
  const out = new Uint8Array(n * 4);
  const stones = Array.from({ length: 70 }, () => [rand(), rand(), (0.006 + 0.016 * rand() ** 2) / FLOOR_TILE.metres, 0.5 + 0.4 * rand()]);
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const i = y * size + x;
      const u = x / size;
      const v = y / size;
      const l = lumps(u, v);
      const s = small(u, v);
      const g = grit(u, v);
      out[i * 4] = Math.round(255 * Math.min(1, Math.max(0, leaf[i] * (0.86 + 0.28 * l))));
      out[i * 4 + 1] = Math.round(255 * Math.min(1, Math.max(0, pine[i] * (0.8 + 0.4 * s))));
      out[i * 4 + 2] = Math.round(255 * Math.min(1, 0.12 + 0.34 * l + 0.28 * s + 0.16 * g));
      out[i * 4 + 3] = Math.round(255 * Math.min(1, 0.45 * high[i] + 0.35 * l + 0.2 * s));
    }
    if (stepDue()) yield "the mud on the ground";
  }
  for (const [u, v, r, shade] of stones) {
    const R = Math.ceil(r * size);
    for (let y = -R; y <= R; y++)
      for (let x = -R; x <= R; x++) {
        const d = Math.hypot(x, y) / (r * size);
        if (d < 1) out[at(Math.round(u * size) + x, Math.round(v * size) + y) * 4 + 2] = Math.round(255 * shade * (1 - 0.35 * d * d));
      }
  }
  return out;
}
