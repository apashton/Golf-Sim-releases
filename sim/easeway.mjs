// A path's line bent as gently as the ground lets it (the owner, 16
// December 2026: "improve the looks and feels of paths, and the pathing
// logic overall ... this includes the wander line paths as well as carts
// paths"). A path found point by point - down the side of a hole
// (paths.mjs), or over a grid between two holes (linkway.mjs) - went
// straight at a bunker and jogged round it at the last moment, and turned
// square corners round a tee. A real one starts to swing long before.
//
// The line's treated as a springy strip: each point moves to where the
// strip is least bent (its neighbours a little way along, and those twice
// as far), first over long stretches, then shorter, so a bend is shared out
// along the way to it. No point goes further than `stray` metres from where
// it was, nor anywhere it isn't clear. Its ends stay. Pure.

export const EASE = {
  // Metres between its points, how far along the neighbours are (points),
  // longest first, and how many times each is gone over.
  step: 1.5,
  spans: [10, 5, 2, 1],
  rounds: 24,
  // How far a cart path may move from its line, a walked one, and the way
  // found between two holes (metres).
  stray: 4,
  walk: 5,
  link: 8,
};

// Points every `step` metres or so along a line, its ends kept and every
// stretch the same length.
export function evenly(line, step = EASE.step) {
  const cum = [0];
  for (let i = 1; i < line.length; i++) cum.push(cum[i - 1] + Math.hypot(line[i][0] - line[i - 1][0], line[i][1] - line[i - 1][1]));
  const total = cum[cum.length - 1];
  const n = Math.max(1, Math.round(total / step));
  const out = [];
  let k = 1;
  for (let j = 0; j <= n; j++) {
    const s = (total * j) / n;
    while (k < line.length - 1 && cum[k] < s) k++;
    const t = cum[k] > cum[k - 1] ? (s - cum[k - 1]) / (cum[k] - cum[k - 1]) : 0;
    out.push([line[k - 1][0] + (line[k][0] - line[k - 1][0]) * t, line[k - 1][1] + (line[k][1] - line[k - 1][1]) * t]);
  }
  return out;
}

// A line moved off what stands by it, no further than `stray`: [x, z, r]
// each, its middle to be `r` metres off - where that's clear.
export function shoved(line, standing, { clear = () => true, stray = EASE.stray } = {}) {
  const was = evenly(line);
  if (!standing.length || was.length < 4) return line;
  const at = was.map((q) => [q[0], q[1]]);
  for (let round = 0; round < 12; round++) {
    let moved = false;
    for (let k = 1; k < at.length - 1; k++) {
      const [x, z] = at[k];
      for (const [ox, oz, r] of standing) {
        const d = Math.hypot(x - ox, z - oz);
        if (d >= r) continue;
        // (Straight through it: to the side it's nearest, as the line runs.)
        const [tx, tz] = [at[k + 1][0] - at[k - 1][0], at[k + 1][1] - at[k - 1][1]];
        const tl = Math.hypot(tx, tz) || 1;
        const side = (x - ox) * (-tz / tl) + (z - oz) * (tx / tl) >= 0 ? 1 : -1;
        const step = Math.min(0.6, r - d);
        const q = [x + (-tz / tl) * side * step, z + (tx / tl) * side * step];
        if (Math.hypot(q[0] - was[k][0], q[1] - was[k][1]) > stray || !clear(q[0], q[1])) continue;
        at[k] = q;
        moved = true;
        break;
      }
    }
    if (!moved) break;
  }
  return at;
}

// `line` ([[x, z]...]) eased. clear(x, z): whether a path may be there (a
// point that wasn't clear to begin with - on a bridge, by a tee - stays
// where it is). standing: what stands by it ([x, z, r]: a tree, a bush), to
// keep `r` metres off, or no nearer than it was. before, after: the lines it
// carries on from and into ([[x, z]...], each running the way it runs),
// which stay as they are, so it leaves the one and comes to the other along
// them.
export function easeWay(line, { clear = () => true, standing = [], stray = EASE.stray, step = EASE.step, before = null, after = null } = {}) {
  if (line.length < 2) return line;
  const mid = evenly(line, step);
  // (Exactly a step apart, back from where they meet it.)
  const lead = before?.length > 1 ? evenly(before, step).slice(0, -1) : [];
  const tail = after?.length > 1 ? evenly(after, step).slice(1) : [];
  const from = lead.length;
  const to = from + mid.length - 1;
  const was = [...lead, ...mid, ...tail];
  if (mid.length < 4) return line;
  const at = was.map((q) => [q[0], q[1]]);
  const still = was.map(([x, z], k) => k <= from || k >= to || !clear(x, z));
  const by = was.map(([x, z]) => standing.filter((o) => Math.hypot(x - o[0], z - o[1]) < o[2] + stray).map((o) => [o[0], o[1], Math.min(o[2], Math.hypot(x - o[0], z - o[1]))]));
  const free = (k, x, z) => by[k].every((o) => Math.hypot(x - o[0], z - o[1]) >= o[2] - 1e-6) && clear(x, z);
  const move = (k, h) => {
    const a = at[k - h];
    const b = at[k + h];
    if (!a || !b) return 0;
    const a2 = at[k - 2 * h];
    const b2 = at[k + 2 * h];
    let x;
    let z;
    if (a2 && b2) {
      x = (4 * (a[0] + b[0]) - a2[0] - b2[0]) / 6;
      z = (4 * (a[1] + b[1]) - a2[1] - b2[1]) / 6;
    } else if (a2) {
      // (By its free end: the strip straightens there.)
      x = (4 * a[0] + 2 * b[0] - a2[0]) / 5;
      z = (4 * a[1] + 2 * b[1] - a2[1]) / 5;
    } else if (b2) {
      x = (2 * a[0] + 4 * b[0] - b2[0]) / 5;
      z = (2 * a[1] + 4 * b[1] - b2[1]) / 5;
    } else {
      x = (a[0] + b[0]) / 2;
      z = (a[1] + b[1]) / 2;
    }
    const ox = x - was[k][0];
    const oz = z - was[k][1];
    const off = Math.hypot(ox, oz);
    if (off > stray) {
      x = was[k][0] + (ox * stray) / off;
      z = was[k][1] + (oz * stray) / off;
    }
    const dx = x - at[k][0];
    const dz = z - at[k][1];
    const d = Math.hypot(dx, dz);
    if (d < 0.004) return 0;
    for (const t of [1, 0.4]) {
      const q = [at[k][0] + dx * t, at[k][1] + dz * t];
      if (!free(k, q[0], q[1])) continue;
      at[k] = q;
      return d * t;
    }
    return 0;
  };
  for (const h of EASE.spans) {
    if (h * 2 > mid.length) continue;
    for (let round = 0; round < EASE.rounds * (h === 1 ? 2 : 1); round++) {
      let most = 0;
      // (There and back in turn, so it's pulled neither way.)
      if (round % 2) for (let k = to - 1; k > from; k--) most = Math.max(most, still[k] ? 0 : move(k, h));
      else for (let k = from + 1; k < to; k++) most = Math.max(most, still[k] ? 0 : move(k, h));
      if (most < 0.01) break;
    }
  }
  return at.slice(from, to + 1);
}

// A line swung wide of what it clips: for each stretch of it that isn't
// clear, the least sideways (to either side, `most` metres at most) that
// clears it, let in over `lead` metres before it and out again after. Left as
// it was where that's not enough, or at one of its ends, which stay.
// may(x, z): where it may be moved to, if not anywhere that's clear.
export const SWING = { most: 5, lead: 22, every: 0.5 };
export function swung(line, clear, { may = clear, ...S } = SWING) {
  S = { ...SWING, ...S };
  let at = evenly(line, 1);
  const n = at.length - 1;
  for (let k = 0; k <= n; k++) {
    if (clear(at[k][0], at[k][1])) continue;
    let e = k;
    while (e < n && !clear(at[e + 1][0], at[e + 1][1])) e++;
    const first = k;
    k = e;
    if (first === 0 || e === n) continue;
    let found = null;
    for (let off = S.every; off <= S.most && !found; off += S.every) {
      for (const side of [1, -1]) {
        const q = at.map(([x, z], j) => {
          const far = j < first ? first - j : j > e ? j - e : 0;
          const lead = Math.min(S.lead, j < first ? first : n - e);
          if (far >= lead) return [x, z];
          const t = off * side * (0.5 + 0.5 * Math.cos((far / lead) * Math.PI));
          const [a, b] = [at[Math.max(0, j - 1)], at[Math.min(n, j + 1)]];
          const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
          return [x - ((b[1] - a[1]) / l) * t, z + ((b[0] - a[0]) / l) * t];
        });
        // (And nothing either side of it that was clear and now isn't.)
        if (q.every(([x, z], j) => (x === at[j][0] && z === at[j][1]) || ((clear(x, z) || (!clear(...at[j]) && (j < first || j > e))) && (may(x, z) || !may(...at[j]))))) {
          found = q;
          break;
        }
      }
    }
    if (found) at = found;
  }
  return at;
}

// A walked line wandering a little either side, as feet do: up to `most`
// metres (and `share` of its length), over 30 to 50 metres at a time, none at
// its ends nor by anything in the way, so it's as it was there. The same line, the same wander.
export const STROLL = { most: 1.5, share: 0.03, long: 46 };
export function strolled(line, { clear = () => true, most = STROLL.most } = {}) {
  const p = evenly(line);
  const n = p.length - 1;
  const total = n * EASE.step;
  const size = Math.min(most, total * STROLL.share);
  const [x0, z0] = p[0].map((v) => Math.round(Math.abs(v)));
  const phase = ((x0 * 7 + z0 * 13) % 63) / 10;
  // How far each is from its ends and from anything in the way, along it.
  const free = p.map(([x, z], k) => (k && k < n && clear(x, z) ? Infinity : 0));
  for (let k = 1; k <= n; k++) free[k] = Math.min(free[k], free[k - 1] + EASE.step);
  for (let k = n - 1; k >= 0; k--) free[k] = Math.min(free[k], free[k + 1] + EASE.step);
  return p.map(([x, z], k) => {
    if (!free[k]) return [x, z];
    const s = k * EASE.step;
    const [a, b] = [p[k - 1], p[k + 1]];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    const ends = Math.min(1, free[k] / 12) ** 2;
    const off = size * ends * (0.65 * Math.sin((s / STROLL.long) * Math.PI * 2 + phase) + 0.35 * Math.sin((s / (STROLL.long * 0.61)) * Math.PI * 2 + phase * 2.3));
    const q = [x - ((b[1] - a[1]) / l) * off, z + ((b[0] - a[0]) / l) * off];
    return clear(q[0], q[1]) ? q : [x, z];
  });
}

// The sharpest a line turns within `over` metres (radians): a check of it.
export function sharpest(line, over = 6) {
  const p = evenly(line, 1);
  const h = Math.max(1, Math.round(over / 2));
  let most = 0;
  for (let k = h; k + h < p.length; k++) {
    const a = Math.atan2(p[k][1] - p[k - h][1], p[k][0] - p[k - h][0]);
    const b = Math.atan2(p[k + h][1] - p[k][1], p[k + h][0] - p[k][0]);
    most = Math.max(most, Math.abs(Math.atan2(Math.sin(b - a), Math.cos(b - a))));
  }
  return most;
}
