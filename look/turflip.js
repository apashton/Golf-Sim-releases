// The turf's edge round a dug bunker, drawn (its shape: sim/turflip.mjs):
// in the colour of the collar of grass it's the end of, worked out once a
// corner as the grass round the ball is (look/lienest.js), soil under it in
// its own shade. Its tufts are drawn in as you go away, so none shimmers
// across the hole. One mesh a bunker, opaque, one material for all.

import * as THREE from "three";
import { withSceneryHooks } from "./glsl/hooks.js";
import { NOISE, GROUND_COLOUR, GROUND_KEY, groundUniforms } from "./glsl/ground.js";
import { glslLinear, PALETTE } from "./palette.js";
import { detailTextures } from "./textures.js";
import { GRASS } from "./grass.js";
import { turfLip, rimLiner } from "../sim/turflip.mjs";

// Where its tufts start to draw in, and are gone (metres from the eye).
export const TUFTS_TO = [14, 34];

const f4 = (v) => v.toFixed(4);
let material = null;
function lipTurf() {
  if (material) return material;
  const g = GRASS.rough;
  material = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, groundUniforms, { tGrass: detailTextures().tGrass });
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute float lGrass;
        attribute vec3 lHang;
        attribute float lMown;
        varying vec3 lColour;
        varying vec3 lWorld;
        ${NOISE}
        ${GROUND_COLOUR}`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        {
          vec3 world = (modelMatrix * vec4(transformed, 1.0)).xyz;
          vec2 w = world.xz;
          transformed += lHang * (1.0 - smoothstep(${f4(TUFTS_TO[0])}, ${f4(TUFTS_TO[1])}, distance(world, cameraPosition)));
          vec3 turf = gWetGround(gWindWaves(gRoughPatches(gGrassBase(mix(${glslLinear(PALETTE.collar)}, ${glslLinear(PALETTE.fringe)}, lMown), w, 0.4, 0.3, ${f4(g.tint)}), w, ${f4(g.clumps)} * (1.0 - lMown)), w, world, 0.0));
          vec3 soil = ${glslLinear(PALETTE.sandLip)} * 0.45;
          // (A tuft's own shade, 0.6 - 1.35; the roll's 1 of grass to 0 of soil.)
          lColour = (dot(lHang, lHang) > 0.0 || lGrass > 1.0 ? turf * lGrass : mix(soil, turf * 0.85, lGrass)) * (0.85 + 0.3 * gNoise(w * 7.0));
          lWorld = world;
        }`,
      );
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 lColour;\nvarying vec3 lWorld;\nuniform sampler2D tGrass;`)
      .replace("#include <map_fragment>", `#include <map_fragment>
        // The drawn blades of the grass it's the end of (look/textures.js).
        float lBlade = texture2D(tGrass, vec2(lWorld.x + lWorld.y, lWorld.z - lWorld.y) / 0.7).r;
        diffuseColor.rgb = lColour * (1.0 + (lBlade - 0.75) * 1.7);`)
      .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n  normal = normalize( vNormal );");
  };
  material.customProgramCacheKey = () => `turflip-v2-${GROUND_KEY}`;
  withSceneryHooks(material, "nest");
  material.userData.shared = true;
  return material;
}

// The soil behind a bunker's rim (sim/turflip.mjs rimLiner), in shade.
let soil = null;
export function rimLinerMesh(points, heightAt, options) {
  if (!soil) {
    soil = new THREE.MeshBasicMaterial({ color: new THREE.Color(PALETTE.sandLip).multiplyScalar(0.3), side: THREE.DoubleSide });
    soil.userData.shared = true;
  }
  const l = rimLiner(points, heightAt, options);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(l.position, 3));
  geo.setIndex(new THREE.BufferAttribute(l.index, 1));
  const mesh = new THREE.Mesh(geo, soil);
  mesh.userData.noMirror = true;
  return mesh;
}

// A bunker's: as sim/turflip.mjs turfLip takes it. Null with none.
export function turfLipMesh(points, heightAt, options) {
  const lip = turfLip(points, heightAt, options);
  if (!lip?.index.length) return null;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(lip.position, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(lip.normal, 3));
  geo.setAttribute("lGrass", new THREE.BufferAttribute(lip.grass, 1));
  geo.setAttribute("lMown", new THREE.BufferAttribute(lip.mown, 1));
  geo.setAttribute("lHang", new THREE.BufferAttribute(lip.hang, 3));
  geo.setIndex(new THREE.BufferAttribute(lip.index, 1));
  const mesh = new THREE.Mesh(geo, lipTurf());
  mesh.receiveShadow = true;
  mesh.userData.noMirror = true;
  return mesh;
}
