// Each lump of a leafy tree's crown in a shape of its own, not a ball (the
// owner, 19 December 2026: "varying the shape of the leaf 'balloons'
// flatten some make them less spherical ... at the moment we just shrink
// and expand. But that wouldn't be right in nature"). A crown's foliage
// grows in layers off its branches: each lump a plate broader than it's
// tall (a little more so low down), stretched one way across, tilted up
// along its branch - out from the trunk - and lopsided, fuller on its
// outer side where the light is. Varied lump to lump - all from where it
// is (a hash), no draw from any tree's randomness, so nothing else moves.
// Only how it's drawn: where a ball hits the tree is its lumps as they
// were (sim/treehits).
//
// low/high: how tall a lump is for its width at the crown's foot and top;
// vary: up or down by as much, lump to lump; widen: how much of what it
// loses in height it gains across (1: as much - its volume kept; 0: none);
// stretch: longer one way across than the other, up to this much either
// side; tilt: its outer side raised by up to this (radians), along its
// branch; lop: its outer half reaching out this much further, its inner
// half half as much less; kinds: the leafy kinds that wear it (not a
// birch's loose cloud, a poplar's column, a holly's cone or a bush), each
// with its own numbers where it has them (a horse chestnut's low layer
// stood out flat round it, a hat's brim, and a beech's low lumps shed
// loose sprigs: both gentler).
export const LUMP_FORM = {
  low: 0.7,
  high: 0.78,
  vary: 0.14,
  widen: 0.4,
  stretch: 0.25,
  tilt: [-0.1, 0.4],
  lop: 0.18,
  kinds: ["leaf", "oak", "beech", "chestnut", "hawthorn", "willow"],
  own: { chestnut: { low: 0.94, high: 0.82, widen: 0.3, lop: 0.1 }, beech: { low: 0.8, stretch: 0.12, lop: 0.1 } },
};

// A number 0 - 1 from a lump's place and a salt.
function hash(x, y, z, salt) {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719 + salt * 4.581) * 43758.5453;
  return s - Math.floor(s);
}

// Each lump's form, or null for a kind that keeps its balls:
// { up, across: [a, b], yaw, out, tilt, lop } - how tall; how wide along
// its yaw and across it (shares of its radius); its outward heading from
// the crown's middle (radians round from x towards z); how far its outer
// side's raised; how much fuller its outer half. spheres: [x, y, z, r] -
// its crown's lumps.
export function lumpForms(kind, spheres, F = LUMP_FORM) {
  if (!F.kinds.includes(kind) || !spheres.length) return null;
  const G = { ...F, ...(F.own?.[kind] ?? {}) };
  let lo = Infinity;
  let hi = -Infinity;
  let mx = 0;
  let mz = 0;
  for (const [x, y, z] of spheres) {
    lo = Math.min(lo, y);
    hi = Math.max(hi, y);
    mx += x / spheres.length;
    mz += z / spheres.length;
  }
  return spheres.map(([x, y, z, r]) => {
    const t = hi > lo ? (y - lo) / (hi - lo) : 1;
    const up = Math.min(1, Math.max(0.45, G.low + (G.high - G.low) * t + (hash(x, y, z, 1) * 2 - 1) * G.vary));
    const wide = up ** -G.widen;
    const s = (hash(x, y, z, 2) * 2 - 1) * G.stretch;
    // (Out from the crown's middle: a lump over it, nearly level, its
    // tilt and lean as much less as it's nearer the middle.)
    const off = Math.hypot(x - mx, z - mz);
    const side = Math.min(1, off / Math.max(1e-6, r));
    return {
      up,
      across: [wide * (1 + s), wide / (1 + s)],
      yaw: hash(x, y, z, 3) * Math.PI,
      out: Math.atan2(z - mz, x - mx),
      tilt: (G.tilt[0] + (G.tilt[1] - G.tilt[0]) * hash(x, y, z, 4)) * side,
      lop: G.lop * (0.5 + hash(x, y, z, 5)) * side,
    };
  });
}

// A point at offset [dx, dy, dz] from a ball lump's middle, where it is on
// the lump in its form: lopsided out, squashed and stretched, then tilted.
export function inForm(form, dx, dy, dz) {
  if (!form) return [dx, dy, dz];
  // Lopsided: its outer half further out, its inner half a little in.
  const oc = Math.cos(form.out ?? 0);
  const os = Math.sin(form.out ?? 0);
  const lop = form.lop ?? 0;
  const d = dx * oc + dz * os;
  const more = (d > 0 ? lop : -lop * 0.5) * d;
  let x = dx + oc * more;
  let z = dz + os * more;
  // Its height and two widths.
  const c = Math.cos(form.yaw);
  const s = Math.sin(form.yaw);
  const a = (x * c + z * s) * form.across[0];
  const b = (-x * s + z * c) * form.across[1];
  x = a * c - b * s;
  z = a * s + b * c;
  let y = dy * form.up;
  // Tilted: its outer side up (about the level line across its heading).
  const tilt = form.tilt ?? 0;
  if (tilt) {
    const along = x * oc + z * os;
    const tc = Math.cos(tilt);
    const ts = Math.sin(tilt);
    const along2 = along * tc - y * ts;
    y = along * ts + y * tc;
    x += oc * (along2 - along);
    z += os * (along2 - along);
  }
  return [x, y, z];
}
