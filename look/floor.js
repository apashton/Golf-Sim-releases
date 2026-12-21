// The pictures of the ground under the trees: the hole's own, of where it's
// leaves, needles and mud (sim/woodsfloor.mjs's numbers), and the one of
// what lies there close to (sim/floortile.mjs), painted once. The ground's
// shaders read both (look/glsl/floor.js, laid on by look/country.js
// withCountry); the tufts read the first (look/groundbits.js).

import * as THREE from "three";
import { FROM_LOW, PHONE } from "./quality.js";
import { SEASON } from "./season.js";
import { FLOOR_TILE, floorTileSteps } from "../sim/floortile.mjs";

let blank = null;
function blankTexture() {
  if (blank) return blank;
  blank = new THREE.DataTexture(new Uint8Array(4), 1, 1, THREE.RGBAFormat, THREE.UnsignedByteType);
  blank.needsUpdate = true;
  return blank;
}

// One for every ground: what lies there, and the leaves' tint (the
// season's).
const tile = { value: blankTexture() };
const leaf = { value: new THREE.Vector3(1, 1, 1) };
export const LEAF_TINT = { summer: [1, 1, 1], spring: [0.86, 0.9, 0.9], autumn: [1.5, 1.18, 0.82] };

// A ground's uniforms (a hole's floor set with setFloor).
export const floorUniforms = () => ({ gFloorMap: { value: blankTexture() }, gFloorBox: { value: new THREE.Vector4(0, 0, 1, 1) }, gFloorTile: tile, gFloorLeaf: leaf });

// The picture of a hole's floor ({ x0, z0, cell, nx, nz, data }): { texture,
// box }, box as the shaders have it - or null.
export function floorPicture(floor) {
  if (!floor) return null;
  const { x0, z0, cell, nx, nz, data } = floor;
  const texture = new THREE.DataTexture(data, nz, nx, THREE.RGBAFormat, THREE.UnsignedByteType);
  texture.colorSpace = THREE.NoColorSpace;
  texture.wrapS = texture.wrapT = THREE.ClampToEdgeWrapping;
  texture.magFilter = THREE.LinearFilter;
  texture.minFilter = THREE.LinearMipmapLinearFilter;
  texture.generateMipmaps = true;
  texture.anisotropy = 4;
  texture.needsUpdate = true;
  return { texture, box: [z0, x0, 1 / (nz * cell), 1 / (nx * cell)] };
}
export function setFloor(u, picture) {
  if (!u?.gFloorMap) return;
  u.gFloorMap.value = picture?.texture ?? blankTexture();
  u.gFloorBox.value.set(...(picture?.box ?? [0, 0, 1, 1]));
}

// What lies there, painted the first time a hole needs it (Low's grain
// and up), a part a step.
let painted = false;
export function* floorTileReady() {
  const tint = LEAF_TINT[SEASON?.name ?? "summer"] ?? LEAF_TINT.summer;
  leaf.value.set(...tint);
  if (painted || !FROM_LOW) return;
  const size = PHONE ? FLOOR_TILE.phone : FLOOR_TILE.size;
  const pixels = yield* floorTileSteps({ size });
  if (painted) return;
  painted = true;
  const t = new THREE.DataTexture(pixels, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.colorSpace = THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.anisotropy = PHONE ? 4 : 8;
  t.needsUpdate = true;
  tile.value = t;
}
