// Grass round the ball: when the ball comes to rest in the first cut, the
// rough or the deep rough, a small patch of stylised blade clumps grows
// round it - densest by the ball, thinning out to nothing about 12 m away,
// taller in deep rough, in the ground's own colours (the same recipe the
// ground and the tufts are coloured by, look/glsl/ground.js), leaning with
// the wind's waves across the grass.
//
//   - none on a fairway, green, tee, fringe, sand, water, path or under the
//     trees, and thinning to nothing 2 m before a fringe (or a green);
//   - none within a metre of a cart path's edge (a links hole's tall grass
//     1.75 m), thickening back up beyond, as the long grass (sim/tufts.mjs
//     grassPathRoom): its blades never stand on or lean over a path;
//   - the top half of the ball always shows from the golfer's camera: a
//     clump is never taller than a third of the way up the ball plus a
//     gentle slope away from it (NEST.slope, shallower than any address
//     camera looks down), so right by the ball - within 10 cm - it stays
//     under a third of the ball's height, and it only reaches its full
//     height some way off;
//   - hidden in flight, Standard only, and shed by Standard's safety valve
//     (look/safety.js, step 3) along with the tufts.
//
// One draw call: the clumps are instances of one small mesh of blades,
// opaque (so hidden pixels are skipped early), casting no shadow. Built
// once when the ball settles.
//
// nestClumps is the placement, pure (no three.js, no page): sim/
// nestclumps.mjs.

import * as THREE from "three";
import { FROM_LOW } from "./quality.js";
import { isShed } from "./safety.js";
import { withSceneryHooks } from "./glsl/hooks.js";
import { NOISE, GROUND_COLOUR, GROUND_KEY, groundUniforms } from "./glsl/ground.js";
import { glslLinear, PALETTE } from "./palette.js";
import { GRASS } from "./grass.js";
import { cutUniforms, CUT_VERTEX_PARS, cutVertex, CUT_FRAGMENT_PARS, cutFragment, CUT_KEY } from "./cutline.js";
import { STAND_RISE } from "./standrise.js";

// (The placement - NEST and nestClumps - is sim/nestclumps.mjs's, pure, so
// another core can place the next shot's while the ball flies: sim/
// standgrass.mjs.)
export { NEST, nestClumps } from "../sim/nestclumps.mjs";

// A small seeded random (so the same rest gives the same patch).
function random(seed) {
  let s = seed | 0 || 1;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---- Drawing ------------------------------------------------------------------------

// Every nest built and still wanted, so the safety valve can hide them:
// step 3, with the tufts (look/groundbits.js registers it, as one step).
const nests = new Set();
export const SHED_STEP = "no grass round the ball or tufts";
export function shedNests(on) {
  for (const m of nests) m.visible = !on && m.userData.wanted;
}

// The colour of the ground a clump stands in, by its lie: the first cut's,
// the rough's or the deep rough's recipe with their numbers (grass.js
// GRASS), as the tufts are (look/groundbits.js) - or on a links hole
// (course.js gives them these codes) its dune rough (3), its long fescue
// (4) or its darker long green (5).
const f4 = (v) => v.toFixed(4);
const recipe = (g, colour) => `gWindWaves(gRoughPatches(gGrassBase(${glslLinear(colour)}, w, ${f4(g.patch)}, ${f4(g.patchScale)}, ${f4(g.tint)}), w, ${f4(g.clumps)}), w, world, ${f4(g.wind)})`;
export const NEST_GROUND = /* glsl */ `
  vec3 nestGround(vec2 w, vec3 world, float lie) {
    return gWetGround(lie > 4.5 ? ${recipe(GRASS.longGreen, PALETTE.longGreen)} : lie > 3.5 ? ${recipe(GRASS.fescue, PALETTE.fescue)} : lie > 2.5 ? ${recipe(GRASS.duneRough, PALETTE.duneRough)} : lie > 1.5 ? ${recipe(GRASS.deep, PALETTE.deep)} : lie > 0.5 ? ${recipe(GRASS.rough, PALETTE.rough[0])} : ${recipe(GRASS.semi, PALETTE.firstCut[0])});
  }
`;

// One clump: a few thin, tapering blades leaning out a little, 1 m tall
// (scaled to each clump's height), normals up so it lights like the
// ground. nUpIn: how far up the blade.
function clumpGeometry() {
  const pos = [];
  const uv = [];
  const blades = 7;
  const rand = random(17);
  for (let b = 0; b < blades; b++) {
    const a = (b / blades) * Math.PI * 2 + rand() * 0.6;
    const r = 0.012 + rand() * 0.03;
    const x = Math.cos(a) * r;
    const z = Math.sin(a) * r;
    const w = 0.0035 + rand() * 0.002;
    const across = a + Math.PI / 2 + (rand() - 0.5);
    // (Across and out in metres: only the height is scaled per clump.)
    const lean = 0.008 + rand() * 0.025;
    const h = 0.65 + rand() * 0.35;
    const cx = Math.cos(across) * w;
    const cz = Math.sin(across) * w;
    pos.push(x - cx, 0, z - cz, x + cx, 0, z + cz, x + Math.cos(a) * lean, h, z + Math.sin(a) * lean);
    uv.push(0, 0, h);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("nUpIn", new THREE.Float32BufferAttribute(uv, 1));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(new Array(pos.length / 3).fill([0, 1, 0]).flat(), 3));
  return geo;
}

let material = null;
function nestMaterial() {
  if (material) return material;
  material = new THREE.MeshLambertMaterial({ side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, groundUniforms, cutUniforms, { sRise: STAND_RISE });
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        // How far up it's grown (look/standrise.js): 1 but as it comes in
        // late.
        uniform float sRise;
        attribute float nLie;
        attribute float nUpIn;
        varying vec3 nGround;
        varying float nUp;
        // The rough's and deep rough's (not the first cut's: NEST.lies 0),
        // cut off at the mower's line.
        varying float nRough;
        ${CUT_VERTEX_PARS}
        ${NOISE}
        ${GROUND_COLOUR}
        ${NEST_GROUND}`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        {
          // Where the clump stands, and its colour, once a vertex.
          vec3 world = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          nGround = nestGround(world.xz, world, nLie);
          nUp = nUpIn;
          nRough = nLie > 0.5 ? 1.0 : 0.0;
          // Leaning with the wind's waves as they pass (gWindOff: how far
          // they've run), the tips most - by up to a third of the clump's
          // height; still in a calm.
          float tall = length(instanceMatrix[1].xyz);
          float wave = 0.5 + 0.5 * sin(dot(world.xz, gWindDir) * 1.7 - gWindOff * 1.7 + world.x * 0.3);
          vec3 lean = vec3(gWindDir.x, 0.0, gWindDir.y) * gWindK * (0.12 + 0.2 * wave) * tall * nUpIn * nUpIn;
          // (The lean is in world terms; the clump is turned and scaled.)
          mat3 toLocal = inverse(mat3(instanceMatrix));
          transformed += toLocal * lean;
          // Grown up from the ground as it comes in late.
          transformed *= sRise;
        }`,
      )
      .replace("#include <project_vertex>", `#include <project_vertex>\n${cutVertex("modelMatrix * instanceMatrix * vec4(transformed, 1.0)")}`);
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", `#include <common>\nvarying vec3 nGround;\nvarying float nUp;\nvarying float nRough;\n${CUT_FRAGMENT_PARS}`)
      .replace(
        "#include <map_fragment>",
        // Cut off at the mower's line (the rough's); darker at the foot,
        // where the blades shade each other, lighter at the tips.
        `#include <map_fragment>
        ${cutFragment("nRough > 0.5")}
        diffuseColor.rgb = nGround * mix(0.72, 1.15, nUp);`,
      )
      .replace("#include <normal_fragment_begin>", "#include <normal_fragment_begin>\n  normal = normalize( vNormal );");
  };
  material.customProgramCacheKey = () => `nest-v3-${CUT_KEY}-${GROUND_KEY}`;
  withSceneryHooks(material, "nest");
  material.userData.shared = true;
  return material;
}

// The nest round a ball: an InstancedMesh (empty on Very low, or where the
// ball isn't in the first cut, rough or deep rough). place(x, z) -> [wx,
// wy, wz]: the ground there in world terms (x, z in lieAt's frame);
// turn: how the frame is turned about the vertical against the world's.
export function makeNest(clumps, place) {
  if (!FROM_LOW || !clumps.length) return null;
  const mesh = new THREE.InstancedMesh(clumpGeometry(), nestMaterial(), clumps.length);
  // (Not in a pond's reflection: look/mirrors.js.)
  mesh.userData.noMirror = true;
  const lies = new Float32Array(clumps.length);
  const m = new THREE.Matrix4();
  const q = new THREE.Quaternion();
  const up = new THREE.Vector3(0, 1, 0);
  const s = new THREE.Vector3();
  clumps.forEach((c, i) => {
    q.setFromAxisAngle(up, c.turn);
    s.set(1, c.h, 1);
    m.compose(new THREE.Vector3(...place(c.x, c.z)), q, s);
    mesh.setMatrixAt(i, m);
    lies[i] = c.lie;
  });
  mesh.geometry.setAttribute("nLie", new THREE.InstancedBufferAttribute(lies, 1));
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.userData.wanted = true;
  mesh.visible = !isShed(SHED_STEP);
  nests.add(mesh);
  return mesh;
}

// The same nest from another core's arrays (sim/standgrass.mjs nestArrays:
// each clump's matrix and lie, worked out as makeNest works them out) - the
// next shot's, made ready while the ball flew (course/standprep.js). Null
// with nothing in it.
export function nestFrom(arrays) {
  if (!FROM_LOW || !arrays?.n) return null;
  // (Made empty, its matrices then handed over whole: nothing set clump by
  // clump here.)
  const mesh = new THREE.InstancedMesh(clumpGeometry(), nestMaterial(), 0);
  mesh.instanceMatrix = new THREE.InstancedBufferAttribute(arrays.matrix, 16);
  mesh.count = arrays.n;
  // (Not in a pond's reflection: look/mirrors.js.)
  mesh.userData.noMirror = true;
  mesh.geometry.setAttribute("nLie", new THREE.InstancedBufferAttribute(arrays.lie, 1));
  mesh.castShadow = false;
  mesh.receiveShadow = true;
  mesh.frustumCulled = false;
  mesh.userData.wanted = true;
  mesh.visible = !isShed(SHED_STEP);
  nests.add(mesh);
  return mesh;
}

// A nest for warming up (app.js warmers, look/gpuprep.js drawAllSteps): one
// clump, never shown, so the nest's shader is built and drawn behind the
// loading screen rather than at the round's first address in the rough.
// Null on Very low, which grows none.
export function nestWarmers() {
  const mesh = makeNest([{ x: 0, z: 0, h: 0.2, turn: 0, lie: 1 }], () => [0, 0, 0]);
  // (Not one of the nests the valve shows and hides.)
  if (mesh) nests.delete(mesh);
  return mesh;
}

// Shows or hides a nest (hidden in flight), as the safety valve allows.
export function showNest(mesh, on) {
  if (!mesh) return;
  mesh.userData.wanted = on;
  mesh.visible = on && !isShed(SHED_STEP);
}

// Takes a nest away for good.
export function dropNest(mesh) {
  if (!mesh) return;
  nests.delete(mesh);
  mesh.parent?.remove(mesh);
  mesh.geometry.dispose();
}
