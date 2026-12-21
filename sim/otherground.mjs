// The other holes' fairways, greens and tees in a hole's reach, read as
// what they are (its layout's otherGround: sim/treeclear.mjs).

import { insidePolygon } from "./terrain.mjs";

// A hole's lieAt with the other holes' ground near it ([{ lie, poly }] in
// its frame) read as that ground.
export function withOtherGround(lieAt, others = []) {
  const parts = (others ?? []).filter((q) => q?.poly?.length > 2).map((q) => {
    let x0 = Infinity, x1 = -Infinity, z0 = Infinity, z1 = -Infinity;
    for (const [x, z] of q.poly) {
      x0 = Math.min(x0, x); x1 = Math.max(x1, x); z0 = Math.min(z0, z); z1 = Math.max(z1, z);
    }
    return { ...q, x0, x1, z0, z1 };
  });
  if (!parts.length) return lieAt;
  return (x, z) => {
    for (const q of parts) if (x >= q.x0 && x <= q.x1 && z >= q.z0 && z <= q.z1 && insidePolygon(q.poly, x, z)) return q.lie;
    return lieAt(x, z);
  };
}
