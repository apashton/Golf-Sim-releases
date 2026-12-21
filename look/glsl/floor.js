// The ground under the trees laid over the grass (sim/woodsfloor.mjs works
// out where; look/floor.js holds its pictures): fallen leaves, needles and
// mud where the grass has gone, with a ragged edge where it gives out.
//
// FLOOR_TINT_GLSL (with the country's, for the tufts too): a blade growing
// there takes some of the floor's colour, so the thin grass left sits in
// it. FLOOR_GLSL (the ground's own): the floor itself. glsl/floornode.js is
// the same for WebGPURenderer: change both.

import { FLOOR_TILE } from "../../sim/floortile.mjs";

export const FLOOR_KEY = "fl2";
// In linear light: dark to light of each.
export const FLOOR_COLOURS = {
  leaves: [[0.036, 0.027, 0.018], [0.15, 0.106, 0.062], [0.36, 0.27, 0.155]],
  needles: [[0.042, 0.028, 0.018], [0.29, 0.185, 0.11]],
  mud: [[0.036, 0.027, 0.019], [0.15, 0.115, 0.078]],
};
// How far off the floor's own leaves are lost in its plain colour, metres.
export const FLOOR_FAR = [30, 110];
// The middle of the picture's height.
export const FLOOR_MEAN = 0.4;
const v3 = (c) => `vec3(${c.map((v) => v.toFixed(4)).join(", ")})`;

export const FLOOR_TINT_GLSL = /* glsl */ `
  uniform sampler2D gFloorMap;
  uniform vec4 gFloorBox;
  vec4 gFloorAt(vec3 world) {
    return texture2D(gFloorMap, vec2(world.x - gFloorBox.x, -world.z - gFloorBox.y) * gFloorBox.zw);
  }
  // A tuft's colour where it stands: duller and browner, and darker in the
  // trees' shade.
  vec3 gFloorTuft(vec3 grass, vec3 world) {
    vec4 m = gFloorAt(world);
    float gone = min(1.0, m.r + m.g + m.b);
    return mix(grass, ${v3([0.11, 0.1, 0.04])}, 0.4 * gone) * (1.0 - 0.22 * m.a * gone);
  }
`;

export const FLOOR_GLSL = /* glsl */ `
  uniform sampler2D gFloorTile;
  uniform vec3 gFloorLeaf;
  // k: how far the floor has taken over from the grass here.
  vec3 gFloor(vec3 grass, vec3 world, inout float k) {
    // (Nothing to read past the trees' box.)
    vec2 at = vec2(world.x - gFloorBox.x, -world.z - gFloorBox.y) * gFloorBox.zw;
    if (at.x < 0.0 || at.y < 0.0 || at.x > 1.0 || at.y > 1.0) return grass;
    vec4 m = texture2D(gFloorMap, at);
    float gone = m.r + m.g + m.b;
    if (gone < 0.004) return grass;
    vec4 t = texture2D(gFloorTile, world.xz * ${(1 / FLOOR_TILE.metres).toFixed(5)});
    // Gone leaf by leaf at its edge close to; evenly far off.
    float near = 1.0 - smoothstep(${FLOOR_FAR.map((v) => v.toFixed(1)).join(", ")}, distance(world, cameraPosition));
    float h = (t.a - ${FLOOR_MEAN.toFixed(3)}) * (0.35 + 0.65 * near);
    k = smoothstep(0.2, 0.62, gone + h * 0.9);
    vec3 w = m.rgb / gone;
    // Where they meet, whichever lies higher: leaves lie on the mud.
    w.b = smoothstep(0.25, 0.75, w.b - h * 0.9);
    float litter = max(w.r + w.g, 1e-4);
    w.rg *= (1.0 - w.b) / litter;
    vec3 leaf = t.r < 0.45 ? mix(${v3(FLOOR_COLOURS.leaves[0])}, ${v3(FLOOR_COLOURS.leaves[1])}, t.r / 0.45) : mix(${v3(FLOOR_COLOURS.leaves[1])}, ${v3(FLOOR_COLOURS.leaves[2])}, (t.r - 0.45) / 0.55);
    vec3 col = leaf * gFloorLeaf * w.r
      + mix(${v3(FLOOR_COLOURS.needles[0])}, ${v3(FLOOR_COLOURS.needles[1])}, t.g) * w.g
      + mix(${v3(FLOOR_COLOURS.mud[0])}, ${v3(FLOOR_COLOURS.mud[1])}, t.b) * w.b;
    return mix(grass, col * (1.0 - 0.2 * m.a), k);
  }
`;
