// Thickets: ground given over to scrub - bramble, thorn, gorse, young
// trees grown together - that nobody plays from. The owner, 28 November
// 2026, of Arrowmill Park and Watling Pines: "both courses currently have
// wide open long grass areas that in real life are unplayable areas of
// bushes and shrubs".
//
// A hole from a map keeps its thickets as `layout.thicket`: a grid over its
// ground, each cell (THICKET.cell metres) how high the growth stands there
// in decimetres, 0 where there's none - { x0, z0, cell, nx, nz, dm: base64 }
// in the hole's own frame (tools/thickets.mjs lays it from a course's
// areas; tools/realcourses/README.md). From it:
// - the ground there plays as trees (sim/courseplay.mjs), and a ball that
//   comes to rest in one is lost: a stroke, and a drop at the nearest ground
//   to play from on the way back to the line (lostWords: "in the bushes");
// - it's drawn as a mass, as a great tree's crown is a shell (the owner:
//   "play the same formula as we did with tree"): wild shrubs of a bush's own
//   leaf size along its edge where it's near play - planted as the hole's own
//   (sim/decor.mjs "scrub"), by the tool, so a ball in the air meets them and
//   every hole draws the same ones - and
//   inside it a canopy of cheap leafy lumps (thicketLumps; look/dressing.js),
//   over a dark floor, never long grass showing through - but for its clear
//   patches (clearing), grass a ball can be played from.
//
// Hole frame (sim/course.mjs): the tee at (0, 0), x down the hole, z to the
// right, metres. Pure, for the tests.

export const THICKET = {
  // The grid's cell (metres), and the lowest and highest growth kept (m).
  cell: 2,
  least: 0.8,
  most: 6,
  // The canopy's lumps: one every `apart` metres (moved by up to `wander`),
  // each `reach` of that across so neighbours run together, as high as the
  // growth there give or take `uneven` of it - but no higher than
  // `canopyMost`: growth taller than that is its shrubs' and the trees', and
  // a lump drawn so tall stood as a dark wall.
  apart: 3.2,
  wander: 1.1,
  reach: 0.78,
  uneven: 0.28,
  canopyMost: 3.2,
  // The shrubs along its edge (the tool plants them as wild shrubs): one
  // every `edgeApart` metres of edge, as high as the growth there times
  // `edgeHigh` (a few stand over the rest), a shrub's size `edgeSize` at the
  // least and most (sim/treeshapes.mjs BIG.size metres at 1).
  edgeApart: 5.2,
  edgeHigh: [0.85, 1.5],
  edgeSize: [0.6, 2.4],
  // A second, thinner row this far in (metres), at this share of the spots.
  inner: 6,
  innerShare: 0.25,
  // Its clear patches (the owner, 28 November 2026: "all areas like this
  // will still have the odd clear patch"): grass left open where a noise
  // `patch` metres across stands over `open` - about a tenth of the ground,
  // in patches six to a dozen metres across (clearing).
  patch: 17,
  open: 0.8,
  // The canopy further than `farLeaves` metres from the hole's line is its
  // far version (canopyLumps): lumps `coarse` times as far apart and as
  // wide, each a plain heart under a few big cards for its many small
  // ones (look/dressing.js) - a ninth of the triangles for what's never
  // seen close. (All of it drawn near was 570,000 triangles from Watling
  // Pines' 12th tee: every lump for 400 m around.)
  farLeaves: 50,
  coarse: 2,
};

const atobBytes = (s) => {
  const bin = atob(s);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
};
const bytesBtoa = (bytes) => {
  let bin = "";
  for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode(...bytes.subarray(i, i + 0x8000));
  return btoa(bin);
};

// A grid { x0, z0, cell, nx, nz, h: Uint8Array of decimetres } to JSON and
// back. (null for one with no growth in it.)
export function packThicket(g) {
  if (!g || !g.h.some((v) => v > 0)) return null;
  return { x0: g.x0, z0: g.z0, cell: g.cell, nx: g.nx, nz: g.nz, dm: bytesBtoa(g.h) };
}
export function unpackThicket(p) {
  if (!p?.dm) return null;
  const h = atobBytes(p.dm);
  if (h.length !== p.nx * p.nz) return null;
  return { x0: p.x0, z0: p.z0, cell: p.cell, nx: p.nx, nz: p.nz, h };
}

// A hole's thickets to ask of: null if it has none, else { grid, at(x, z):
// how high the growth stands there, metres (0 outside one) }.
const fields = new WeakMap();
export function thicketField(layout) {
  const p = layout?.thicket;
  if (!p) return null;
  if (!fields.has(p)) {
    const g = unpackThicket(p);
    fields.set(
      p,
      g && {
        grid: g,
        at(x, z) {
          const ix = Math.floor((x - g.x0) / g.cell);
          const iz = Math.floor((z - g.z0) / g.cell);
          return ix < 0 || iz < 0 || ix >= g.nx || iz >= g.nz ? 0 : g.h[iz * g.nx + ix] / 10;
        },
      },
    );
  }
  return fields.get(p);
}

// A number in 0 - 1 from a place and a seed, the same every time.
function hash(a, b, seed) {
  let n = (Math.imul(a | 0, 374761393) + Math.imul(b | 0, 668265263) + Math.imul(seed | 0, 2246822519)) | 0;
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}

// Whether a place on the course's ground (metres, any frame the whole
// course shares - the survey's grid) is one of a thicket's clear patches:
// smooth noise T.patch metres across, over T.open. The same for every hole
// that has the place.
export function clearing(e, n, seed = 1, T = THICKET) {
  const fx = e / T.patch;
  const fy = n / T.patch;
  const ix = Math.floor(fx);
  const iy = Math.floor(fy);
  const s = (t) => t * t * (3 - 2 * t);
  const u = s(fx - ix);
  const v = s(fy - iy);
  const a = hash(ix, iy, seed + 31);
  const b = hash(ix + 1, iy, seed + 31);
  const c = hash(ix, iy + 1, seed + 31);
  const d = hash(ix + 1, iy + 1, seed + 31);
  return a * (1 - u) * (1 - v) + b * u * (1 - v) + c * (1 - u) * v + d * u * v > T.open;
}

// How far (cells) each cell of growth is from open ground: 1 at the edge.
export function thicketDepth(g) {
  const d = new Uint16Array(g.nx * g.nz);
  let front = [];
  for (let iz = 0; iz < g.nz; iz++)
    for (let ix = 0; ix < g.nx; ix++) {
      const i = iz * g.nx + ix;
      if (!g.h[i]) continue;
      const open = ix === 0 || iz === 0 || ix === g.nx - 1 || iz === g.nz - 1 ? false : !g.h[i - 1] || !g.h[i + 1] || !g.h[i - g.nx] || !g.h[i + g.nx];
      if (open) {
        d[i] = 1;
        front.push(i);
      }
    }
  // (Growth cut off by the grid's own edge carries on past it: not an edge.)
  for (let depth = 2; front.length; depth++) {
    const next = [];
    for (const i of front) {
      const ix = i % g.nx;
      for (const j of [ix > 0 ? i - 1 : -1, ix < g.nx - 1 ? i + 1 : -1, i - g.nx, i + g.nx]) {
        if (j < 0 || j >= d.length || !g.h[j] || d[j]) continue;
        d[j] = depth;
        next.push(j);
      }
    }
    front = next;
  }
  // (Never reached from an edge - a grid that is all growth: deep.)
  for (let i = 0; i < d.length; i++) if (g.h[i] && !d[i]) d[i] = 65535;
  return d;
}

// The canopy's lumps: [x, z, across (its radius, m), top (how high its top
// stands over the ground, m), turn, shade (0 - 1)] each, one about every
// THICKET.apart metres of growth - the same every time. `coarse`: that many
// times as far apart and as wide (its far version: THICKET.coarse).
export function thicketLumps(layout, T = THICKET, coarse = 1) {
  const f = thicketField(layout);
  if (!f) return [];
  const g = f.grid;
  const out = [];
  const apart = T.apart * coarse;
  const seed = coarse === 1 ? 0 : 100;
  const n0 = Math.floor(g.x0 / apart);
  const m0 = Math.floor(g.z0 / apart);
  const n1 = Math.ceil((g.x0 + g.nx * g.cell) / apart);
  const m1 = Math.ceil((g.z0 + g.nz * g.cell) / apart);
  for (let m = m0; m <= m1; m++)
    for (let n = n0; n <= n1; n++) {
      const x = (n + 0.5 * (m & 1)) * apart + (hash(n, m, seed + 11) - 0.5) * 2 * T.wander * coarse;
      const z = m * apart * 0.87 + (hash(n, m, seed + 12) - 0.5) * 2 * T.wander * coarse;
      const h = f.at(x, z);
      if (!(h >= T.least)) continue;
      const top = Math.min(T.canopyMost, h) * (1 - T.uneven + hash(n, m, seed + 13) * 2 * T.uneven);
      out.push([r2(x), r2(z), r2(apart * T.reach * (0.85 + hash(n, m, seed + 14) * 0.4)), r2(Math.max(T.least, top)), r2(hash(n, m, seed + 15) * Math.PI * 2), r2(hash(n, m, seed + 16))]);
    }
  return out;
}

// A hole's canopy as it's drawn: its lumps within T.farLeaves metres of its
// line of play (off(x, z): how far a place is from it) as they are, and
// beyond that its far version - each lump with a seventh number, 0 near,
// 1 far.
export function canopyLumps(layout, off, T = THICKET) {
  if (!layout?.thicket) return [];
  return [...thicketLumps(layout, T).filter((l) => off(l[0], l[1]) <= T.farLeaves).map((l) => [...l, 0]), ...thicketLumps(layout, T, T.coarse).filter((l) => off(l[0], l[1]) > T.farLeaves).map((l) => [...l, 1])];
}

// Where the shrubs along a thicket's edge stand: [x, z, size] each (a
// bush's size: sim/decor.mjs), one about every T.edgeApart metres of its
// edge, a thinner second row T.inner metres in - on the grid `g` (as
// unpackThicket gives), `seed` the course's. The tool plants them
// (tools/thickets.mjs), each kept only where `fits(x, z, size)` says a bush
// may stand.
export function thicketEdge(g, { seed = 1, fits = () => true } = {}, T = THICKET) {
  const depth = thicketDepth(g);
  const out = [];
  const taken = [];
  const free = (x, z, gap) => !taken.some((p) => Math.abs(p[0] - x) < gap && Math.abs(p[1] - z) < gap && Math.hypot(p[0] - x, p[1] - z) < gap);
  const rows = [
    [1, 1, T.edgeApart],
    [Math.max(2, Math.round(T.inner / g.cell)), T.innerShare, T.edgeApart * 0.7],
  ];
  for (const [want, share, gap] of rows)
    for (let iz = 0; iz < g.nz; iz++)
      for (let ix = 0; ix < g.nx; ix++) {
        const i = iz * g.nx + ix;
        if (depth[i] !== want) continue;
        if (hash(ix + 7919 * want, iz, seed) > share) continue;
        const x = g.x0 + (ix + 0.2 + hash(ix, iz, seed + 1) * 0.6) * g.cell;
        const z = g.z0 + (iz + 0.2 + hash(ix, iz, seed + 2) * 0.6) * g.cell;
        if (!free(x, z, gap)) continue;
        const h = g.h[i] / 10;
        // (As big as the growth is high, give or take: a shrub is 2.1 m at size 1.)
        const size = Math.min(T.edgeSize[1], Math.max(T.edgeSize[0], (h / 2.1) * (T.edgeHigh[0] + hash(ix, iz, seed + 3) ** 2 * (T.edgeHigh[1] - T.edgeHigh[0]))));
        if (!fits(x, z, size)) continue;
        taken.push([x, z]);
        out.push([r2(x), r2(z), r2(size)]);
      }
  return out;
}

// A ball in the air that comes into a thicket's canopy (sim/courseplay.mjs
// scrubInFlight): under its top - the growth's height there, no higher than
// the canopy's (THICKET.canopyMost) times `top` - it's caught. It keeps
// `keep` of its speed, its spin all but gone, and drops: whatever its
// height or pace, scrub that thick doesn't let a ball through (a low punch
// into the bushes stops in them; one coming down stays down). Once a
// flight: caught, it falls through what's left. canopyCatch: whether a
// ball `above` metres over the ground where the growth stands `high`
// metres is in it.
export const CANOPY = { top: 0.9, keep: 0.08, spin: 0.05 };
export const canopyCatch = (high, above, C = CANOPY, T = THICKET) => high > 0 && above < Math.min(high, T.canopyMost) * C.top;

// A hole's thickets as the hole's map draws them (coursemap.js): each row
// of the grid's growth joined into runs, [x0, z0, x1, z1] a box each - a
// few hundred a hole where its cells are thousands. The same every time.
const runsOf = new WeakMap();
export function thicketRuns(layout) {
  const p = layout?.thicket;
  if (!p) return [];
  if (runsOf.has(p)) return runsOf.get(p);
  const g = thicketField(layout)?.grid;
  const out = [];
  if (g)
    for (let iz = 0; iz < g.nz; iz++)
      for (let ix = 0; ix < g.nx; ix++) {
        if (!g.h[iz * g.nx + ix]) continue;
        const from = ix;
        while (ix + 1 < g.nx && g.h[iz * g.nx + ix + 1]) ix++;
        out.push([g.x0 + from * g.cell, g.z0 + iz * g.cell, g.x0 + (ix + 1) * g.cell, g.z0 + (iz + 1) * g.cell]);
      }
  runsOf.set(p, out);
  return out;
}

const r2 = (v) => Math.round(v * 100) / 100;
