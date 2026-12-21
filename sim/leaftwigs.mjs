// The fine twigs a leafy kind's leaf picture is painted with, behind its
// leaves (the owner, 18 December 2026, of the broadleaves from 30 m: "The
// leafy ones have too many floating leaves. Need more very thin branches
// to help make these outwardly leaves not look weird ... can that be done
// with the texture?"). In the picture, so not one triangle more: a twig in
// from the card's edge, forking out to each leaf's stalk, finer each fork -
// so a leaf at a crown's edge hangs off something, and the sky between the
// leaves has twigs across it.
//
// Pure: where they go. look/leafpictures.js paints them.

// from: where the twig comes in, as a share of the card [x, y] (its foot,
// the bottom of the picture - each leafy card is turned so its foot is
// towards the tree: look/trees.js footInward);
// width: the twig's at the edge, and each fork's of its parent's, the
// finest (on the 256 grid); bend: how far a twig's middle is pushed aside,
// of its length; reach: a stalk's twig stops short of it by this much.
// (From 30 m a card is some twenty pixels across, a pixel a dozen of the
// grid's: the twig in at its foot is thick enough to show from there, the
// forks down to a hair close up.)
export const LEAF_TWIGS = { from: [0.5, 1.02], width: [10, 0.62, 2.2], bend: 0.12, reach: 2 };

function seeded(seed) {
  return () => {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// The twigs for leaves whose stalks are at `stalks` ([x, y] on a card
// `size` across): each its line [x0, y0, cx, cy, x1, y1, width] (a curve,
// cx cy pulling its middle aside), the thickest first. Every stalk is
// reached, each from the nearest point already on a twig - so they fork
// out from the foot like a real spray, the nearest leaves first.
export function leafTwigs(stalks, size, seed = 1, k = LEAF_TWIGS) {
  const rand = seeded(seed);
  const foot = [k.from[0] * size, k.from[1] * size];
  // Points on the twigs so far, each with its width there.
  const nodes = [[foot[0], foot[1], k.width[0]]];
  const out = [];
  const left = stalks.map((p, i) => i).sort((a, b) => Math.hypot(stalks[a][0] - foot[0], stalks[a][1] - foot[1]) - Math.hypot(stalks[b][0] - foot[0], stalks[b][1] - foot[1]));
  for (const i of left) {
    const [x1, y1] = stalks[i];
    let best = nodes[0];
    let bd = Infinity;
    for (const n of nodes) {
      const d = Math.hypot(n[0] - x1, n[1] - y1);
      if (d < bd) [best, bd] = [n, d];
    }
    if (bd <= k.reach) continue;
    const [x0, y0, w0] = best;
    const w = Math.max(k.width[2], w0 * k.width[1]);
    // Short of the stalk, so the leaf's own stalk carries on from it.
    const t = (bd - k.reach) / bd;
    const ex = x0 + (x1 - x0) * t;
    const ey = y0 + (y1 - y0) * t;
    const side = (rand() - 0.5) * 2 * k.bend * bd;
    const cx = (x0 + ex) / 2 + (-(ey - y0) / bd) * side;
    const cy = (y0 + ey) / 2 + ((ex - x0) / bd) * side;
    out.push([x0, y0, cx, cy, ex, ey, w0]);
    // Its middle and its end, for the next to fork from.
    nodes.push([(x0 + 2 * cx + ex) / 4, (y0 + 2 * cy + ey) / 4, (w0 + w) / 2], [ex, ey, w]);
  }
  return out;
}
