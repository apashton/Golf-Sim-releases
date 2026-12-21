// glsl/floor.js for WebGPURenderer (look/nodetwins.js): the ground under the
// trees over the grass, and a tuft's colour there. Change both.

import { vec2, vec3, float, mix, min, max, smoothstep, distance, reference, cameraPosition, select } from "three/tsl";
import { FLOOR_TILE } from "../../sim/floortile.mjs";
import { FLOOR_COLOURS, FLOOR_FAR, FLOOR_MEAN } from "./floor.js";

const V = (c) => vec3(...c);
// held: groundnode.js heldTexture (a picture set later). u: the uniforms.
const floorAt = (world, u, held) => {
  const box = reference("value", "vec4", u.gFloorBox);
  return held(u.gFloorMap, vec2(world.x.sub(box.x), world.z.negate().sub(box.y)).mul(box.zw));
};

// [the ground's colour, how far the floor has taken over].
export function gFloor(grass, world, u, held) {
  const m = floorAt(world, u, held);
  const gone = m.r.add(m.g).add(m.b);
  const t = held(u.gFloorTile, world.xz.div(FLOOR_TILE.metres));
  const near = float(1).sub(smoothstep(FLOOR_FAR[0], FLOOR_FAR[1], distance(world, cameraPosition)));
  const h = t.a.sub(FLOOR_MEAN).mul(near.mul(0.65).add(0.35)).mul(0.9);
  const k = smoothstep(0.2, 0.62, gone.add(h)).mul(gone.greaterThan(0.004).toFloat());
  const w = m.rgb.div(max(gone, 1e-4));
  const mud = smoothstep(0.25, 0.75, w.b.sub(h));
  const litter = float(1).sub(mud).div(max(w.r.add(w.g), 1e-4));
  const [dark, mid, light] = FLOOR_COLOURS.leaves.map(V);
  const leaf = select(t.r.lessThan(0.45), mix(dark, mid, t.r.div(0.45)), mix(mid, light, t.r.sub(0.45).div(0.55)));
  const col = leaf.mul(reference("value", "vec3", u.gFloorLeaf)).mul(w.r.mul(litter))
    .add(mix(V(FLOOR_COLOURS.needles[0]), V(FLOOR_COLOURS.needles[1]), t.g).mul(w.g.mul(litter)))
    .add(mix(V(FLOOR_COLOURS.mud[0]), V(FLOOR_COLOURS.mud[1]), t.b).mul(mud));
  return [mix(grass, col.mul(float(1).sub(m.a.mul(0.2))), k), k];
}
export function gFloorTuft(grass, world, u, held) {
  const m = floorAt(world, u, held);
  const gone = min(float(1), m.r.add(m.g).add(m.b));
  return mix(grass, vec3(0.11, 0.1, 0.04), gone.mul(0.4)).mul(float(1).sub(m.a.mul(gone).mul(0.22)));
}
