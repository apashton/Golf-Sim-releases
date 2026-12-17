// Bunkers laid over each other, joined into one sand with a smooth edge
// (the owner, 16 December 2026, of linked bunkers on the phone: "they
// should combine to become one, from a design and drawing point of view,
// blend them curve the edges unless designed to be a stiff angle (but even
// then can't see if ever seen a bunker with a sharp angle)").
//
// Two outlines that cross leave a sharp notch of grass between them where
// they meet, and each was drawn and dug as a bunker of its own laid over
// the other (course/holebuild.js laidOver): its collar, its rim and its
// bowl meeting the other's along a line across the sand, which showed
// through as streaks where the screen's depth is coarse (a phone's).
// Here every set of such bunkers becomes one: an outline round the lot
// (from the distance to each one's edge, joined smoothly - a fillet of
// sand JOIN.round metres wide filling each notch), dug as deep as the
// deepest, with the biggest one's look and face. Done as the hole is made
// ready to play (sim/courseplay.mjs playLayout), so it's drawn, dug and
// played as one; the hole as saved keeps its own. Pots have their own
// join (sim/potjoin.mjs) and a walled bunker's wall its own outline, so
// neither is joined here. Pure.

import { blobOutline, insideBlob, isPot } from "./course.mjs";
import { wallOf } from "./walls.mjs";

export const JOIN = {
  // How wide the fillet that rounds a notch is (metres), at most, and as a
  // share of the smaller bunker's half width.
  round: 5,
  share: 1,
  // The grid the joined outline's found on (metres).
  cell: 0.2,
  // The joined outline's points: about this far apart (metres), from
  // `fewest` to `most` of them.
  spacing: 0.3,
  fewest: 96,
  most: 400,
};

// What only a blob's outline is made from: a joined one's outline is its
// own (poly).
const BLOB_KEYS = ["lobes", "phase", "depth", "bend", "fingers", "fk", "fphase", "fingered", "edge", "wild"];

const joinable = (b) => b && !isPot(b) && !wallOf(b);

// Whether two bunkers' outlines overlap (one's edge reaches into the
// other's sand).
function overlap(a, b, A, B) {
  if (!!a.waste !== !!b.waste) return false;
  const box = (P) => P.reduce((m, [x, z]) => [Math.min(m[0], x), Math.min(m[1], z), Math.max(m[2], x), Math.max(m[3], z)], [Infinity, Infinity, -Infinity, -Infinity]);
  const p = box(A);
  const q = box(B);
  if (p[0] > q[2] || q[0] > p[2] || p[1] > q[3] || q[1] > p[3]) return false;
  return B.some(([x, z]) => insideBlob(a, x, z)) || A.some(([x, z]) => insideBlob(b, x, z));
}

// The smooth least of two distances (a fillet `k` wide where they meet).
export function smoothMin(a, b, k) {
  if (k <= 0) return Math.min(a, b);
  const h = Math.max(k - Math.abs(a - b), 0) / k;
  return Math.min(a, b) - (h * h * k) / 4;
}

const area = (P) => {
  let s = 0;
  for (let i = 0, j = P.length - 1; i < P.length; j = i++) s += P[j][0] * P[i][1] - P[i][0] * P[j][1];
  return s / 2;
};

// The outline where a grid of values crosses 0 (marching squares): the
// biggest loop, in hole metres.
function contour(f, nx, nz, x0, z0, h) {
  const at = (i, k) => f[k * nx + i];
  const key = (p) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`;
  const cross = (i0, k0, i1, k1) => {
    const a = at(i0, k0);
    const b = at(i1, k1);
    const t = a / (a - b);
    return [x0 + (i0 + (i1 - i0) * t) * h, z0 + (k0 + (k1 - k0) * t) * h];
  };
  const segs = [];
  for (let k = 0; k < nz - 1; k++) {
    for (let i = 0; i < nx - 1; i++) {
      const v = [at(i, k), at(i + 1, k), at(i + 1, k + 1), at(i, k + 1)];
      const c = (v[0] < 0 ? 1 : 0) | (v[1] < 0 ? 2 : 0) | (v[2] < 0 ? 4 : 0) | (v[3] < 0 ? 8 : 0);
      if (c === 0 || c === 15) continue;
      // The cell's sides: 0 bottom, 1 right, 2 top, 3 left.
      const side = (s) => (s === 0 ? cross(i, k, i + 1, k) : s === 1 ? cross(i + 1, k, i + 1, k + 1) : s === 2 ? cross(i, k + 1, i + 1, k + 1) : cross(i, k, i, k + 1));
      const mid = (v[0] + v[1] + v[2] + v[3]) / 4;
      const pairs = {
        1: [[3, 0]], 2: [[0, 1]], 3: [[3, 1]], 4: [[1, 2]], 6: [[0, 2]], 7: [[3, 2]], 8: [[2, 3]],
        9: [[2, 0]], 11: [[2, 1]], 12: [[1, 3]], 13: [[1, 0]], 14: [[0, 3]],
        5: mid < 0 ? [[3, 2], [1, 0]] : [[3, 0], [1, 2]],
        10: mid < 0 ? [[0, 1], [2, 3]] : [[2, 1], [0, 3]],
      }[c];
      for (const [s, e] of pairs) segs.push([side(s), side(e)]);
    }
  }
  // (Chained end to end, whichever way each was found.)
  const ends = new Map();
  const add = (k, s) => (ends.has(k) ? ends.get(k).push(s) : ends.set(k, [s]));
  segs.forEach((s, i) => {
    add(key(s[0]), i);
    add(key(s[1]), i);
  });
  const loops = [];
  const used = new Uint8Array(segs.length);
  for (let s0 = 0; s0 < segs.length; s0++) {
    if (used[s0]) continue;
    used[s0] = 1;
    const loop = [segs[s0][0]];
    let p = segs[s0][1];
    for (;;) {
      const next = (ends.get(key(p)) ?? []).find((s) => !used[s]);
      if (next === undefined) break;
      used[next] = 1;
      loop.push(p);
      p = key(segs[next][0]) === key(p) ? segs[next][1] : segs[next][0];
    }
    if (loop.length > 2) loops.push(loop);
  }
  loops.sort((p, q) => Math.abs(area(q)) - Math.abs(area(p)));
  return loops[0] ?? null;
}

// A closed outline as `n` points evenly along it.
function evenly(P, n) {
  const cum = [0];
  for (let i = 1; i <= P.length; i++) cum.push(cum[i - 1] + Math.hypot(P[i % P.length][0] - P[i - 1][0], P[i % P.length][1] - P[i - 1][1]));
  const total = cum[P.length];
  const out = [];
  let j = 0;
  for (let i = 0; i < n; i++) {
    const d = (i / n) * total;
    while (j < P.length - 1 && cum[j + 1] < d) j++;
    const a = P[j];
    const b = P[(j + 1) % P.length];
    const t = (d - cum[j]) / (cum[j + 1] - cum[j] || 1);
    out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
  }
  return out;
}

const r2 = (v) => Math.round(v * 100) / 100;

// The outline round a set of bunkers laid over each other, joined smoothly
// (hole frame, metres; turning the way a blob's does). `round`: the
// fillet's width, if not the usual (0: none, the notches left sharp).
export function joinedOutline(members, { round = null } = {}) {
  const outlines = members.map((b) => blobOutline(b, b.poly ? 0 : 96));
  const halfWidth = (b) => Math.min(b.rx ?? 1, b.rz ?? 1);
  const k = round ?? Math.min(JOIN.round, JOIN.share * Math.min(...members.map(halfWidth)));
  const h = JOIN.cell;
  const pad = k + 3 * h;
  let x0 = Infinity;
  let z0 = Infinity;
  let x1 = -Infinity;
  let z1 = -Infinity;
  for (const P of outlines) for (const [x, z] of P) (x0 = Math.min(x0, x)), (z0 = Math.min(z0, z)), (x1 = Math.max(x1, x)), (z1 = Math.max(z1, z));
  x0 -= pad;
  z0 -= pad;
  const nx = Math.ceil((x1 + pad - x0) / h) + 1;
  const nz = Math.ceil((z1 + pad - z0) / h) + 1;
  // Each one's distance, worked out only within a band round its edge
  // (wide enough for the fillet), its sign by which side of its edge a
  // cell is - beyond the band, as far as the band: only where the joined
  // edge runs matters.
  const band = k + 3 * h;
  const fields = outlines.map((P) => {
    const d = new Float64Array(nx * nz).fill(band * band);
    for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
      const [ax, az] = P[j];
      const [bx, bz] = P[i];
      const ex = bx - ax;
      const ez = bz - az;
      const l = ex * ex + ez * ez || 1e-12;
      const i0 = Math.max(0, Math.floor((Math.min(ax, bx) - band - x0) / h));
      const i1 = Math.min(nx - 1, Math.ceil((Math.max(ax, bx) + band - x0) / h));
      const k0 = Math.max(0, Math.floor((Math.min(az, bz) - band - z0) / h));
      const k1 = Math.min(nz - 1, Math.ceil((Math.max(az, bz) + band - z0) / h));
      for (let kz = k0; kz <= k1; kz++) {
        const z = z0 + kz * h;
        for (let ix = i0; ix <= i1; ix++) {
          const x = x0 + ix * h;
          const t = Math.max(0, Math.min(1, ((x - ax) * ex + (z - az) * ez) / l));
          const dx = ax + ex * t - x;
          const dz = az + ez * t - z;
          const q = dx * dx + dz * dz;
          if (q < d[kz * nx + ix]) d[kz * nx + ix] = q;
        }
      }
    }
    // (Inside, by the crossings along each row.)
    for (let kz = 0; kz < nz; kz++) {
      const z = z0 + kz * h;
      const xs = [];
      for (let i = 0, j = P.length - 1; i < P.length; j = i++) {
        const [ax, az] = P[j];
        const [bx, bz] = P[i];
        if (az > z !== bz > z) xs.push(((bx - ax) * (z - az)) / (bz - az) + ax);
      }
      xs.sort((p, q) => p - q);
      for (let c = 0; c + 1 < xs.length; c += 2) {
        const from = Math.max(0, Math.ceil((xs[c] - x0) / h));
        const to = Math.min(nx - 1, Math.floor((xs[c + 1] - x0) / h));
        for (let ix = from; ix <= to; ix++) d[kz * nx + ix] = -d[kz * nx + ix];
      }
    }
    for (let c = 0; c < d.length; c++) d[c] = d[c] < 0 ? -Math.sqrt(-d[c]) : Math.sqrt(d[c]);
    return d;
  });
  const f = fields[0];
  for (let m = 1; m < fields.length; m++) for (let c = 0; c < f.length; c++) f[c] = smoothMin(f[c], fields[m][c], k);
  // (Never exactly on 0: a crossing's then well placed.)
  for (let c = 0; c < f.length; c++) if (f[c] === 0) f[c] = 1e-9;
  let loop = contour(f, nx, nz, x0, z0, h);
  if (!loop) return null;
  if (area(loop) * area(outlines[0]) < 0) loop = loop.reverse();
  let len = 0;
  for (let i = 0; i < loop.length; i++) len += Math.hypot(loop[(i + 1) % loop.length][0] - loop[i][0], loop[(i + 1) % loop.length][1] - loop[i][1]);
  const n = Math.max(JOIN.fewest, Math.min(JOIN.most, Math.round(len / JOIN.spacing)));
  return evenly(loop, n).map(([x, z]) => [r2(x), r2(z)]);
}

// The bunkers as one shape: the joined outline, the biggest one's middle,
// look and face, and how it meets the green; dug as deep as the deepest.
export function joinBunkerSet(members) {
  const poly = joinedOutline(members);
  if (!poly) return null;
  const size = (b) => (b.rx ?? 1) * (b.rz ?? 1);
  const big = members.reduce((m, b) => (size(b) > size(m) ? b : m));
  let x0 = Infinity;
  let z0 = Infinity;
  let x1 = -Infinity;
  let z1 = -Infinity;
  for (const [x, z] of poly) (x0 = Math.min(x0, x)), (z0 = Math.min(z0, z)), (x1 = Math.max(x1, x)), (z1 = Math.max(z1, z));
  const out = { ...big };
  for (const key of BLOB_KEYS) delete out[key];
  // (Its middle the biggest one's, which is surely in its sand - the middle
  // of the box round a bend of them needn't be; its size the box's.)
  Object.assign(out, { x: big.x, z: big.z, rot: 0, rx: r2((x1 - x0) / 2), rz: r2((z1 - z0) / 2), poly, blended: members.length });
  const dig = Math.max(...members.map((b) => b.dig ?? 0));
  if (dig > 0) out.dig = dig;
  if (members.some((b) => b.join === 1)) out.join = 1;
  return out;
}

const KEPT = new Map();
const KEPT_MOST = 400;

// The hole's bunkers with every set laid over each other joined into one
// (in the place of the first of them). The list as it was if none are.
export function joinBunkers(bunkers) {
  if (!Array.isArray(bunkers) || bunkers.length < 2) return bunkers;
  const outlines = bunkers.map((b) => (joinable(b) ? blobOutline(b, b.poly ? 0 : 48) : null));
  const set = bunkers.map((_, i) => i);
  const root = (i) => (set[i] === i ? i : (set[i] = root(set[i])));
  let any = false;
  for (let i = 0; i < bunkers.length; i++) {
    if (!outlines[i]) continue;
    for (let j = i + 1; j < bunkers.length; j++) {
      if (!outlines[j] || !overlap(bunkers[i], bunkers[j], outlines[i], outlines[j])) continue;
      set[root(j)] = root(i);
      any = true;
    }
  }
  if (!any) return bunkers;
  const groups = new Map();
  bunkers.forEach((_, i) => {
    const r = root(i);
    if (!groups.has(r)) groups.set(r, []);
    groups.get(r).push(i);
  });
  const out = [];
  bunkers.forEach((b, i) => {
    const g = groups.get(root(i));
    if (g.length < 2) return out.push(b);
    if (g[0] !== i) return;
    const members = g.map((j) => bunkers[j]);
    // (Worked out once for the same set: a hole's made ready more than once.)
    const key = JSON.stringify(members);
    let one = KEPT.get(key);
    if (one === undefined) {
      one = joinBunkerSet(members);
      if (KEPT.size >= KEPT_MOST) KEPT.delete(KEPT.keys().next().value);
      KEPT.set(key, one);
    }
    if (one) out.push(structuredClone(one));
    else out.push(...members);
  });
  return out;
}

// ---- In the hole designer ----------------------------------------------------------

// What a change to the hole's bunkers (before and after it, as laid by the
// hand edits) does that it didn't: sets laid over each other that are now
// joined into one (the owner, 17 December 2026: "in the designer, if
// bunkers merge the user should be prompted that overlapping bunkers will
// merge as one, then can then cancel and the bunker move to leave a gap
// between them"). Null if none; else { moved, others }: the bunker that
// changed (its index after) and those it now runs into.
export function newMerge(before, after) {
  if (!Array.isArray(after) || after.length < 2) return null;
  // (Joins: bunkers less sets. A new one laid over another, or one moved,
  // grown or reshaped into another, makes one more; one moved about inside
  // a set it was already part of, none.)
  if (joins(after).joins <= joins(before ?? []).joins) return null;
  const was = new Set((before ?? []).map((b) => JSON.stringify(b)));
  const { meets } = joins(after);
  const i = after.findIndex((b, k) => !was.has(JSON.stringify(b)) && after.some((_, j) => meets(k, j)));
  if (i < 0) return null;
  return { moved: i, others: after.flatMap((_, j) => (meets(i, j) ? [j] : [])) };
}
function joins(bunkers) {
  const outlines = bunkers.map((b) => (joinable(b) ? blobOutline(b, b.poly ? 0 : 48) : null));
  const meets = (i, j) => i !== j && !!outlines[i] && !!outlines[j] && overlap(bunkers[i], bunkers[j], outlines[i], outlines[j]);
  const set = bunkers.map((_, i) => i);
  const root = (i) => (set[i] === i ? i : (set[i] = root(set[i])));
  let n = 0;
  for (let i = 0; i < bunkers.length; i++) {
    for (let j = i + 1; j < bunkers.length; j++) {
      if (!meets(i, j) || root(i) === root(j)) continue;
      set[root(j)] = root(i);
      n++;
    }
  }
  return { joins: n, meets };
}

// How far (hole metres, [dx, dz]) to move bunker `i` of a hole's bunkers so
// that it lies at least `gap` metres clear of every other it could be
// joined to: straight away from those it runs into, in steps of `step`
// metres, no further than `most`. Null if no such place is found.
export function gapAway(bunkers, i, { gap = 1, step = 0.25, most = 25 } = {}) {
  const b = bunkers[i];
  const others = bunkers.filter((o, j) => j !== i && joinable(o) && joinable(b) && !!o.waste === !!b.waste);
  const clear = (dx, dz) => {
    const moved = { ...b, x: b.x + dx, z: b.z + dz, ...(b.poly ? { poly: b.poly.map(([x, z]) => [x + dx, z + dz]) } : {}) };
    const P = blobOutline(moved, moved.poly ? 0 : 48);
    return others.every((o) => !P.some(([x, z]) => insideBlob(o, x, z, gap)) && !blobOutline(o, o.poly ? 0 : 48).some(([x, z]) => insideBlob(moved, x, z, gap)));
  };
  // (Away from the middle of those it's nearest, weighted to the nearest.)
  let ax = 0;
  let az = 0;
  for (const o of others) {
    const d = Math.hypot(b.x - o.x, b.z - o.z) || 1e-6;
    const w = 1 / d ** 2;
    ax += ((b.x - o.x) / d) * w;
    az += ((b.z - o.z) / d) * w;
  }
  const l = Math.hypot(ax, az);
  const dirs = l > 1e-9 ? [[ax / l, az / l]] : [];
  // (And, if that way's no good, round the compass.)
  for (let k = 0; k < 16; k++) dirs.push([Math.cos((k * Math.PI) / 8), Math.sin((k * Math.PI) / 8)]);
  for (let s = step; s <= most + 1e-9; s += step) {
    for (const [ux, uz] of dirs) if (clear(ux * s, uz * s)) return [r2(ux * s), r2(uz * s)];
  }
  return null;
}
