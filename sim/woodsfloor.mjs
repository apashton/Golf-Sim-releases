// The ground under the trees. Little grass grows where a crown keeps the
// light off it and drops its leaves: under a beech or in the heart of a
// wood the ground is fallen leaves, under pines needles, with mud where
// it's dampest and darkest, and only sparse growth - ferns, brambles, low
// plants, the odd fallen branch - between. (The owner, 13 December 2026:
// "Muddier patches. Bushes. Sparse growth. Pine needles.")
//
// Worked out once a hole, from its trees: how much light each crown takes
// (its kind and its size; crowns over each other add up), how many trees
// stand together (the owner, the same night: "Depends on the concentration
// of trees. A singular tree especially on fairway will still be good on the
// main. But there is still likely an area around the base ... A Forrest
// type area will have poor grass growth" - so a tree by itself stands in
// grass worn only round its base, and a wood's heart is bare), what it drops, and from noise
// where it's broken up. A picture of it lies over the ground (look/
// glsl/floor.js draws it), the grass thins by it (thinned, holetufts.mjs)
// and the growth stands in it (undergrowth). Never on anything mown, sand,
// water or a path. For the look only: how a ball lies under the trees is
// sim/lie.mjs's, as ever.
//
// Pure, so it's worked out on another core (buildtasks.mjs woodsFloor).

import { KINDS } from "./treeshapes.mjs";
import { treeForm } from "./treehits.mjs";
import { crownReach } from "./teelane.mjs";
import { courseNeighbours } from "./neighbours.mjs";
import { smoothstep, clamp } from "./mathutil.mjs";
import { holeSite, holeProbe } from "./holesite.mjs";
import { withOtherGround } from "./otherground.mjs";
import { gapToPaths } from "./paths.mjs";
import { stepDue } from "./idlework.mjs";

export const FLOOR = {
  // A cell of the picture, metres, and the most cells in all (a bigger
  // hole's are bigger).
  cell: 0.5,
  most: 600000,
  // How much of the light a full-grown crown of each kind takes.
  takes: { beech: 0.92, chestnut: 0.88, cedar: 0.9, spruce: 0.88, holly: 0.75, oak: 0.74, leaf: 0.72, pine: 0.72, scots: 0.62, willow: 0.6, column: 0.5, hawthorn: 0.5, poplar: 0.5, birch: 0.42, bush: 0.35, snag: 0.1 },
  // The crowns that drop needles.
  needles: new Set(["pine", "scots", "spruce", "column", "cedar"]),
  // Full grown: a crown this far across its middle and out (metres).
  grown: [1, 4.5],
  // How far out a crown's shade and litter go, in its own reach.
  reach: [0.5, 1.2],
  // Each tree its own (the owner, 16 December 2026: "a bit too wide under
  // the trees. And too consistent ... variety to the size of the 'damaged'
  // area"): its shade and litter reach this share of the above, its worn
  // foot this share of foot's, picked tree by tree, and its edge pushed
  // out and in round it by up to lobes of its reach.
  spread: [0.75, 1.1],
  footSpread: [0.7, 1.2],
  lobes: 0.2,
  // Its company: the trees whose crowns come within this far of its own
  // (metres: all of it, down to none), and how many of them make a wood -
  // below the first it's by itself, from the second in full.
  near: [1, 8],
  makes: [0.6, 3.2],
  // What a tree by itself takes of its crown's shade: rain and the sun low
  // under it, and the mower, keep its grass.
  alone: 0.3,
  // But worn round the foot of any: so far out, metres, and more for a
  // bigger crown, at most.
  foot: { r: 0.45, crown: 0.26, most: 2 },
  // The shade at which the grass starts to go, and where it's gone.
  bare: [0.34, 0.78],
  // In ground that plays as trees (a real hole's woods) the litter's blown
  // and trodden between the crowns too: this much shade over, within so
  // far of a tree.
  wood: { shade: 0.62, reach: 9 },
  // The ground it may cover, and how far it fades out before any other.
  lies: new Set(["rough", "deep", "trees"]),
  fade: 1.5,
  // Autumn's leaves lie thicker and further out.
  autumn: 0.14,
};

const hash = (x, y, s) => {
  let n = (Math.imul(x, 374761393) + Math.imul(y, 668265263) + Math.imul(s, 1440670441)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
};
// Smooth noise, 0 - 1, a lump about `size` metres across.
function noise(x, z, size, s) {
  const u = x / size;
  const v = z / size;
  const i = Math.floor(u);
  const j = Math.floor(v);
  const a = u - i;
  const b = v - j;
  const fa = a * a * (3 - 2 * a);
  const fb = b * b * (3 - 2 * b);
  const p = hash(i, j, s) * (1 - fa) + hash(i + 1, j, s) * fa;
  const q = hash(i, j + 1, s) * (1 - fa) + hash(i + 1, j + 1, s) * fa;
  return p * (1 - fb) + q * fb;
}

// The trees the floor is made from: [x, z, reach, kind name, height] each
// (hole frame), from the layout's (treeForm).
export const floorTrees = (trees) => (trees ?? []).map((t) => {
  const f = treeForm(t);
  return [t[0], t[1], Math.round(crownReach(t) * 100) / 100, KINDS[f.kind]];
});

// How much company each tree has, 0 (by itself) to 1 (in a wood): the trees
// whose crowns come near its own (FLOOR.near), a small one counting for
// less (FLOOR.makes).
export function companyOf(trees) {
  const F = FLOOR;
  const size = 12;
  const cells = new Map();
  let most = 0;
  for (const t of trees) {
    const key = `${Math.floor(t[0] / size)},${Math.floor(t[1] / size)}`;
    if (!cells.has(key)) cells.set(key, []);
    cells.get(key).push(t);
    most = Math.max(most, t[2]);
  }
  return trees.map((t) => {
    const R = t[2] + most + F.near[1];
    let n = 0;
    for (let i = Math.floor((t[0] - R) / size); i <= Math.floor((t[0] + R) / size); i++)
      for (let j = Math.floor((t[1] - R) / size); j <= Math.floor((t[1] + R) / size); j++)
        for (const q of cells.get(`${i},${j}`) ?? []) {
          if (q === t || q[3] === "bush") continue;
          n += Math.min(1, q[2] / 3) * (1 - smoothstep(F.near[0], F.near[1], Math.hypot(q[0] - t[0], q[1] - t[1]) - q[2] - t[2]));
        }
    return smoothstep(F.makes[0], F.makes[1], n);
  });
}

// The other holes' trees among and just past a hole's own (within NEAR of
// the box round them), so a wood two holes share has one floor right
// through it: { trees: as floorTrees's, ground: their sand and water, which
// it keeps off }. course, index: where the hole is played.
export const NEAR = 25;
export function floorNear(course, index, own) {
  if (!((course?.holes?.length ?? 0) > 1) || !own?.length) return { trees: [], ground: [] };
  let x0 = Infinity;
  let x1 = -Infinity;
  let z0 = Infinity;
  let z1 = -Infinity;
  for (const [x, z] of own) {
    x0 = Math.min(x0, x - NEAR);
    x1 = Math.max(x1, x + NEAR);
    z0 = Math.min(z0, z - NEAR);
    z1 = Math.max(z1, z + NEAR);
  }
  const trees = [];
  const ground = [];
  for (const h of courseNeighbours(course, index, { woods: false })) {
    h.trees.forEach((t, i) => {
      if (t[0] < x0 || t[0] > x1 || t[1] < z0 || t[1] > z1) return;
      const f = h.forms[i];
      trees.push([t[0], t[1], Math.round(crownReach(t) * 100) / 100, KINDS[f.kind]]);
    });
    for (const [lie, polys] of [["bunker", h.bunkers], ["water", h.water]])
      for (const poly of polys) if (poly.some(([x, z]) => x > x0 && x < x1 && z > z0 && z < z1)) ground.push({ lie, poly });
  }
  return { trees, ground };
}

// What a tree has of its own, from where it stands: three picks, 0 - 1, and
// the turns of its lobes.
export function treeOwn(x, z, seed = 1) {
  const i = Math.round(x * 4);
  const j = Math.round(z * 4);
  return [1, 2, 3, 4, 5].map((k) => hash(i, j, seed * 97 + k));
}
// How far its edge goes out (over 1) or in (under), each way round.
function lobesOf(own) {
  const a = own[3] * Math.PI * 2;
  const b = own[4] * Math.PI * 2;
  const L = FLOOR.lobes;
  return (ex, ez) => {
    if (!ex && !ez) return 1;
    const t = Math.atan2(ez, ex);
    return 1 + L * (0.6 * Math.sin(2 * t + a) + 0.4 * Math.sin(3 * t + b));
  };
}

// How far each cell of a grid is from the nearest marked one, metres (up
// to `most`), near enough: two sweeps.
function distances(marked, nx, nz, cell, most) {
  const d = new Float32Array(nx * nz);
  for (let k = 0; k < d.length; k++) d[k] = marked[k] ? 0 : most;
  const dg = cell * Math.SQRT2;
  const take = (k, v) => v < d[k] && (d[k] = v);
  for (let i = 0; i < nx; i++)
    for (let j = 0; j < nz; j++) {
      const k = i * nz + j;
      if (j) take(k, d[k - 1] + cell);
      if (i) {
        take(k, d[k - nz] + cell);
        if (j) take(k, d[k - nz - 1] + dg);
        if (j < nz - 1) take(k, d[k - nz + 1] + dg);
      }
    }
  for (let i = nx - 1; i >= 0; i--)
    for (let j = nz - 1; j >= 0; j--) {
      const k = i * nz + j;
      if (j < nz - 1) take(k, d[k + 1] + cell);
      if (i < nx - 1) {
        take(k, d[k + nz] + cell);
        if (j < nz - 1) take(k, d[k + nz + 1] + dg);
        if (j) take(k, d[k + nz - 1] + dg);
      }
    }
  return d;
}
const PLAY = new Set(["fairway", "green", "fringe", "tee", "semi"]);

function finish(steps) {
  for (;;) {
    const r = steps.next();
    if (r.done) return r.value;
  }
}

// The floor. a:
//   trees      floorTrees's
//   lieAt      the lie at a spot (hole frame)
//   paths      cart paths drawn on it that aren't in its lies
//   onShore    (x, z) -> whether it's the beach
//   season     "autumn" for its thicker leaves
//   seed
// Returns null with no trees, or { x0, z0, cell, nx, nz, data, growth }:
// data four bytes a cell (row by row along x, z across) - leaves, needles,
// mud (together, how far the grass is gone) and shade; growth what stands
// in it (undergrowth).
export const woodsFloor = (a) => finish(woodsFloorSteps(a));
export function* woodsFloorSteps({ trees, lieAt, paths = [], onShore = () => false, season = null, seed = 1 }) {
  const F = FLOOR;
  const list = trees.filter((t) => t[2] > 0.3);
  if (!list.length) return null;
  let x0 = Infinity;
  let x1 = -Infinity;
  let z0 = Infinity;
  let z1 = -Infinity;
  for (const [x, z, r] of list) {
    const R = r * F.reach[1] + 1;
    x0 = Math.min(x0, x - R);
    x1 = Math.max(x1, x + R);
    z0 = Math.min(z0, z - R);
    z1 = Math.max(z1, z + R);
  }
  const cell = Math.max(F.cell, Math.sqrt(((x1 - x0) * (z1 - z0)) / F.most));
  const nx = Math.max(2, Math.ceil((x1 - x0) / cell));
  const nz = Math.max(2, Math.ceil((z1 - z0) / cell));
  // What light gets through, and how much of what falls is needles.
  const light = new Float32Array(nx * nz).fill(1);
  // (And between the crowns, out to wood.reach past each, a metre and more
  // a cell: how much falls there, and how much of it is needles.)
  const wg = 2;
  const wx = Math.ceil((nx * cell) / wg) + 1;
  const wz = Math.ceil((nz * cell) / wg) + 1;
  const wide = new Float32Array(wx * wz);
  const wideNeedle = new Float32Array(wx * wz);
  const needle = new Float32Array(nx * nz);
  const fall = new Float32Array(nx * nz);
  const base = new Float32Array(nx * nz);
  const company = companyOf(list);
  for (const [n, [x, z, r0, kind]] of list.entries()) {
    if (stepDue()) yield "the floor of the woods";
    const own = treeOwn(x, z, seed);
    // (Its shade and litter reach as far as its own spread takes them; its
    // crown's size, for how much it takes, is as it is.)
    const r = r0 * (F.spread[0] + (F.spread[1] - F.spread[0]) * own[0]);
    const takes = (F.takes[kind] ?? F.takes.leaf) * (0.45 + 0.55 * smoothstep(F.grown[0], F.grown[1], r0)) * (F.alone + (1 - F.alone) * company[n]) * (0.85 + 0.2 * own[1]);
    const worn = kind === "bush" ? 0 : Math.min(F.foot.most, F.foot.r + F.foot.crown * r0) * (F.footSpread[0] + (F.footSpread[1] - F.footSpread[0]) * own[2]);
    const R = Math.max(r * F.reach[1], worn * 1.4) * (1 + F.lobes);
    const lobe = lobesOf(own);
    const pine = F.needles.has(kind);
    const i0 = Math.max(0, Math.floor((x - R - x0) / cell));
    const i1 = Math.min(nx - 1, Math.ceil((x + R - x0) / cell));
    const j0 = Math.max(0, Math.floor((z - R - z0) / cell));
    const j1 = Math.min(nz - 1, Math.ceil((z + R - z0) / cell));
    for (let i = i0; i <= i1; i++)
      for (let j = j0; j <= j1; j++) {
        const ex = x0 + (i + 0.5) * cell - x;
        const ez = z0 + (j + 0.5) * cell - z;
        const m = Math.hypot(ex, ez) / lobe(ex, ez);
        const d = m / r;
        const k = i * nz + j;
        if (worn && m < worn * 1.4) base[k] = Math.max(base[k], 1 - smoothstep(worn * 0.6, worn * 1.4, m));
        if (d >= F.reach[1]) continue;
        const s = takes * (1 - smoothstep(F.reach[0], F.reach[1], d));
        light[k] *= 1 - s;
        fall[k] += s;
        if (pine) needle[k] += s;
      }
    if (r < 1.5) continue;
    const W = r + F.wood.reach;
    for (let i = Math.max(0, Math.floor((x - W - x0) / wg)); i <= Math.min(wx - 1, Math.ceil((x + W - x0) / wg)); i++)
      for (let j = Math.max(0, Math.floor((z - W - z0) / wg)); j <= Math.min(wz - 1, Math.ceil((z + W - z0) / wg)); j++) {
        const s = takes * company[n] * (1 - smoothstep(0.35, 1, Math.hypot(x0 + i * wg - x, z0 + j * wg - z) / W));
        wide[i * wz + j] += s;
        if (pine) wideNeedle[i * wz + j] += s;
      }
  }
  // Where it may lie, a metre a cell: how far each spot is from play, and
  // from anything else it keeps off.
  const g = 1;
  const gx = Math.ceil((nx * cell) / g) + 1;
  const gz = Math.ceil((nz * cell) / g) + 1;
  const onX = gx;
  const onZ = gz;
  const off = new Uint8Array(gx * gz);
  const play = new Uint8Array(gx * gz);
  const wood = new Float32Array(gx * gz);
  for (let i = 0; i < gx; i++) {
    for (let j = 0; j < gz; j++) {
      const x = x0 + i * g;
      const z = z0 + j * g;
      const lie = lieAt(x, z);
      if (lie === "trees") wood[i * gz + j] = 1;
      if (PLAY.has(lie)) play[i * gz + j] = 1;
      if (!F.lies.has(lie) || onShore(x, z) || (paths.length && gapToPaths(paths, x, z, 0.5) < 0.5)) off[i * gz + j] = 1;
    }
    if (stepDue()) yield "the floor of the woods";
  }
  const toOff = distances(off, gx, gz, g, 20);
  const toPlay = distances(play, gx, gz, g, 20);
  const read = (d, x, z, g = 1, gx = onX, gz = onZ) => {
    const u = clamp((x - x0) / g, 0, gx - 1.001);
    const v = clamp((z - z0) / g, 0, gz - 1.001);
    const i = Math.floor(u);
    const j = Math.floor(v);
    const k = i * gz + j;
    const a = u - i;
    const b = v - j;
    return (d[k] * (1 - b) + d[k + 1] * b) * (1 - a) + (d[k + gz] * (1 - b) + d[k + gz + 1] * b) * a;
  };
  const data = new Uint8Array(nx * nz * 4);
  const more = season === "autumn" ? F.autumn : 0;
  for (let i = 0; i < nx; i++) {
    for (let j = 0; j < nz; j++) {
      const k = i * nz + j;
      const x = x0 + (i + 0.5) * cell;
      const z = z0 + (j + 0.5) * cell;
      const under = 1 - light[k];
      const among = read(wood, x, z);
      const blown = among > 0.01 ? read(wide, x, z, wg, wx, wz) : 0;
      const shade = Math.max(0.8 * base[k], 1 - light[k] * (1 - F.wood.shade * among * smoothstep(0.02, 0.5, blown)));
      if (shade < 0.06) continue;
      const room = smoothstep(0.5, 0.5 + F.fade, read(toOff, x, z));
      if (!room) continue;
      const broad = noise(x, z, 7, seed) - 0.5;
      const mid = noise(x, z, 2.6, seed + 1) - 0.5;
      const fine = noise(x, z, 1.1, seed + 2) - 0.5;
      const pines = blown > 0.01 ? (needle[k] + 0.5 * read(wideNeedle, x, z, wg, wx, wz)) / (fall[k] + 0.5 * blown) : fall[k] ? needle[k] / fall[k] : 0;
      const gone = room * smoothstep(F.bare[0], F.bare[1], shade + more * (1 - pines) + 0.3 * broad + 0.3 * mid + 0.14 * fine);
      // Mud: in patches a few metres across, only where it's dark.
      const damp = 0.6 * noise(x, z, 5.5, seed + 3) + 0.28 * noise(x, z, 1.9, seed + 4) + 0.12 * noise(x, z, 0.8, seed + 5);
      const mud = 0.9 * smoothstep(0.52, 0.66, damp) * smoothstep(0.45, 0.75, shade) * (1 - 0.6 * pines);
      data[k * 4] = Math.round(255 * gone * (1 - mud) * (1 - pines));
      data[k * 4 + 1] = Math.round(255 * gone * (1 - mud) * pines);
      data[k * 4 + 2] = Math.round(255 * gone * mud);
      data[k * 4 + 3] = Math.round(255 * Math.max(under, 0.6 * shade) * room);
    }
    if (stepDue()) yield "the floor of the woods";
  }
  const floor = { x0, z0, cell, nx, nz, data };
  yield "the floor of the woods";
  // (How much of a wood it is there: thickets are a wood's, not a lone tree's.)
  const woody = (x, z) => read(wide, x, z, wg, wx, wz);
  return { ...floor, growth: undergrowth(floor, list, { woody, toOff: (x, z) => read(toOff, x, z), toPlay: (x, z) => read(toPlay, x, z), seed }) };
}

// What the floor is at a spot (hole frame): { gone: how far the grass is
// gone, 0 - 1, needles, mud: their share of it, shade }.
export function floorAt(floor, x, z) {
  if (!floor) return NONE;
  const i = Math.floor((x - floor.x0) / floor.cell);
  const j = Math.floor((z - floor.z0) / floor.cell);
  if (i < 0 || j < 0 || i >= floor.nx || j >= floor.nz) return NONE;
  const k = (i * floor.nz + j) * 4;
  const d = floor.data;
  const sum = d[k] + d[k + 1] + d[k + 2];
  return { gone: Math.min(1, sum / 255), needles: sum ? d[k + 1] / sum : 0, mud: sum ? d[k + 2] / sum : 0, shade: d[k + 3] / 255 };
}
const NONE = Object.freeze({ gone: 0, needles: 0, mud: 0, shade: 0 });

// The share of the grass that still grows at a spot: all of it in the
// open, a few thin tufts where the ground's bare.
export const SPARSE = 0.07;
export const grassLeft = (floor, x, z) => 1 - (1 - SPARSE) * smoothstep(0.12, 0.75, floorAt(floor, x, z).gone);
// Whether one clump at a spot still grows (the same one every time).
const grows = (floor, x, z) => hash(Math.round(x * 100), Math.round(z * 100), 77) < grassLeft(floor, x, z);

// The grass round a ball at rest and across the hole, thinned by the floor:
// lists of clumps ({ x, z, h, ... }, sim/nestclumps.mjs, holegrass.mjs),
// those left there shorter the barer it is.
export function thinned(clumps, floor) {
  if (!floor) return clumps;
  const out = [];
  for (const c of clumps) {
    if (!grows(floor, c.x, c.z)) continue;
    const { gone } = floorAt(floor, c.x, c.z);
    out.push(gone > 0.02 ? { ...c, h: c.h * (1 - 0.4 * gone) } : c);
  }
  return out;
}
// The same for the long grass (sim/longgrass.mjs: { clumps, high }, Standard's
// first).
export function thinnedLong(field, floor) {
  if (!floor) return field;
  const high = thinned(field.clumps.slice(0, field.high), floor);
  return { clumps: [...high, ...thinned(field.clumps.slice(field.high), floor)], high: high.length };
}

// What grows and lies on the floor, each [x, z, size, turn, ...] as the
// dressing's lists are (sim/dressing.mjs; look/undergrowth.js draws them):
//   bracken   ferns, in drifts ([.., russet])
//   brambles  tangles of bramble, [x, z, across, high, turn, shade]
//   shrubs    young bushes, the same
//   plants    low leafy plants - ivy, nettle, seedlings - singly and in
//             patches, most where the light comes in
//   sticks    fallen branches and logs ([.., 1])
export const GROWTH = {
  // How near play (anything mown) and how near sand, water and paths.
  clear: { bracken: [6, 1.6], brambles: [7.5, 2.4], shrubs: [8, 2.6], plants: [3.5, 1], sticks: [5, 1.4] },
  most: { bracken: 620, brambles: 130, shrubs: 110, plants: 1200, sticks: 60 },
  // Those whose branches come down to the ground: nothing grows inside.
  skirted: new Set(["spruce", "column", "holly", "hawthorn", "bush", "cedar", "willow"]),
};
const r2 = (v) => Math.round(v * 100) / 100;
export function undergrowth(floor, trees, { toOff, toPlay, woody = () => 1, seed = 1 }) {
  const G = GROWTH;
  const near = new Map();
  const size = 8;
  for (const t of trees) {
    const R = (G.skirted.has(t[3]) ? t[2] * 0.85 : 0.5) + 0.2;
    for (let i = Math.floor((t[0] - R) / size); i <= Math.floor((t[0] + R) / size); i++)
      for (let j = Math.floor((t[1] - R) / size); j <= Math.floor((t[1] + R) / size); j++) {
        const key = `${i},${j}`;
        if (!near.has(key)) near.set(key, []);
        near.get(key).push([t[0], t[1], R]);
      }
  }
  const inTree = (x, z, r) => (near.get(`${Math.floor(x / size)},${Math.floor(z / size)}`) ?? []).some((t) => Math.hypot(t[0] - x, t[1] - z) < t[2] + r);
  const fits = (what, x, z, r) => toPlay(x, z) > G.clear[what][0] + r && toOff(x, z) > G.clear[what][1] + r && !inTree(x, z, r);
  const out = { bracken: [], brambles: [], shrubs: [], plants: [], sticks: [] };
  const step = 0.8;
  const n = Math.ceil((floor.nx * floor.cell) / step);
  const m = Math.ceil((floor.nz * floor.cell) / step);
  for (let i = 0; i < n; i++)
    for (let j = 0; j < m; j++) {
      const h = (k) => hash(i, j, seed * 31 + k);
      const x = floor.x0 + (i + h(1)) * step;
      const z = floor.z0 + (j + h(2)) * step;
      const f = floorAt(floor, x, z);
      if (f.shade < 0.22) continue;
      const pick = h(3);
      const turn = r2(h(4) * Math.PI * 2);
      const own = h(5);
      const wood = woody(x, z) > 0.3;
      // Ferns in drifts, under anything.
      const drift = noise(x, z, 8, seed + 11);
      if (wood && f.gone > 0.2 && pick < 0.62 * smoothstep(0.64, 0.8, drift)) {
        if (fits("bracken", x, z, 0.3)) out.bracken.push([r2(x), r2(z), r2(0.55 + 0.55 * own), turn, r2(clamp(0.25 + (noise(x, z, 12, seed + 12) - 0.5) * 1.4 + (h(6) - 0.5) * 0.3, 0, 1))]);
        continue;
      }
      // Brambles in clumps, where a wood lets a little light in - few
      // under pines.
      const clump = noise(x, z, 9, seed + 13);
      if (wood && f.gone > 0.15 && pick < 0.3 * smoothstep(0.6, 0.76, clump) * (1 - 0.7 * f.needles)) {
        const across = 0.6 + 0.7 * own;
        // (One thicket brambles, the next young bushes: holly, hazel, thorn.)
        if (noise(x, z, 11, seed + 15) > 0.5) {
          if (fits("shrubs", x, z, across * 0.5)) out.shrubs.push([r2(x), r2(z), r2(across), r2(0.6 + 0.75 * h(6)), turn, r2(h(7))]);
        } else if (fits("brambles", x, z, across * 0.6)) out.brambles.push([r2(x), r2(z), r2(across), r2(0.4 + 0.45 * h(6)), turn, r2(h(7))]);
        continue;
      }
      // A fallen branch, or a log.
      if (wood && f.gone > 0.4 && pick > 0.985) {
        if (fits("sticks", x, z, 0.8)) out.sticks.push([r2(x), r2(z), r2(0.28 + 0.4 * own * own), turn, 1]);
        continue;
      }
      // Low plants: most at the edges, where the grass gives out.
      const patch = smoothstep(0.42, 0.75, noise(x, z, 4.5, seed + 14));
      const light = f.gone < 0.9 ? 1 : 0.55;
      if (h(8) < (0.05 + 0.5 * patch) * light * (1 - 0.55 * f.needles) * smoothstep(0.2, 0.45, f.shade)) {
        if (fits("plants", x, z, 0.15)) out.plants.push([r2(x), r2(z), r2(0.6 + 0.7 * own), turn, r2(h(7))]);
      }
    }
  // (Too many, an even share of them kept.)
  for (const what of Object.keys(out)) {
    const list = out[what];
    const keep = G.most[what] / list.length;
    if (keep < 1) out[what] = list.filter((p) => hash(Math.round(p[0] * 100), Math.round(p[1] * 100), 91) < keep);
  }
  return out;
}

// Worked out on another core: the hole made again from its recipe
// (sim/holesite.mjs) - only the page's own hole (probe).
//   a: { site, probe, trees, paths, season, seed, others }
export function woodsFloorFrom(a) {
  const { site } = siteOf(a);
  return { floor: floorOn(site, a, a.site) };
}
export function siteOf(a) {
  const site = holeSite(a.site);
  const probe = holeProbe(site.heightAt, (x, z) => site.hole.lieAt(x, z), site.hole.layout);
  if (JSON.stringify(probe) !== JSON.stringify(a.probe)) throw new Error("not the page's hole");
  return { site };
}
// The floor of a hole made on another core - the last one kept, for the
// tufts asked for next.
let last = null;
// (where: { course, index }; others: how the course's other holes are, told
// apart by their print - holescenery.js floorInput.)
export function floorOn(site, { trees, paths, season, seed, others }, { course, index } = {}) {
  if (!trees) return null;
  const key = JSON.stringify([trees, paths, season, seed, others, index]);
  if (last?.site === site && last.key === key) return last.floor;
  const L = site.hole.layout;
  const near = floorNear(course, index, trees);
  const floor = woodsFloor({ trees: [...trees, ...near.trees], lieAt: withOtherGround((x, z) => site.hole.lieAt(x, z), [...(L.otherGround ?? []), ...near.ground]), paths, season, seed, onShore: (x, z) => site.onShore(z, -x) });
  last = { site, key, floor };
  return floor;
}
