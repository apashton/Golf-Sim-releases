// The ground as it's drawn round a hole, for what stands on it (a hole's
// dressing: the rough's rocks and gorse, decor placed by hand, a thicket's
// canopy - its own and the other holes' round it: course/holescenery.js
// addDressing).
//
// A hole from a map draws its own ground over its region and, past that,
// the far sheet out to the haze (course/holebuild.js farGround), which the
// other holes' trees already stand on. Its own heights read past its
// region aren't what's drawn there - where the land falls away they stand
// over the far sheet - so a neighbour's thicket laid on them floated: a
// slab of dark scrub in the air, the ground showing under it, seen from
// the cart by Arrowmill Park's 6th tee (the owner, 16 and 17 December
// 2026: "the bushes where floating above ground").
//
// own(wx, wz): the hole's own ground; far(wx, wz): the far sheet's, or
// null; region: the hole's { x0, x1, z0, z1 } in its frame (x down the
// hole, z to the right: world x is its z, world z its -x), or null - a
// hole drawn all over on its own ground (not from a map). Pure.
export function drawnGround({ own, far = null, region = null }) {
  if (!region || typeof far !== "function") return own;
  const { x0, x1, z0, z1 } = region;
  return (wx, wz) => {
    const x = -wz;
    const z = wx;
    if (x >= x0 && x <= x1 && z >= z0 && z <= z1) return own(wx, wz);
    const h = far(wx, wz);
    return Number.isFinite(h) ? h : own(wx, wz);
  };
}

// Where a wide, flat-bottomed thing on sloping ground stands (a thicket's
// canopy lump, metres across): the lowest of the ground under its middle
// and round its rim, so its downhill side reaches the ground rather than
// hanging over it - stood by its middle alone, a lump on a slope showed
// daylight under its low side (the owner, 18 December 2026: "they still
// look like they float a bit"). Its uphill side sinks in instead, out of
// sight in the mass of scrub. heightAt(wx, wz); r its radius (m); n the
// points round its rim. Pure.
export function footOf(heightAt, wx, wz, r, n = 8) {
  let low = heightAt(wx, wz);
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2;
    const h = heightAt(wx + Math.cos(a) * r, wz + Math.sin(a) * r);
    if (Number.isFinite(h) && h < low) low = h;
  }
  return low;
}
