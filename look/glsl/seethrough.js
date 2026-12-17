// The see-through hook: a tree's trunk thins to a ghost of itself as the
// camera comes up to it, and its leaves as they all but touch the lens
// (sim/seethrough.mjs, whose numbers and pattern these are). A material
// asks for it with userData.seeThrough - "trunk" or "leaves" - set by
// look/trees.js; anything else is left exactly as it was. Solid crowns
// (Very low's, and the far trees') don't ask: they're sorted near to far
// so the graphics card can skip what's behind them, and a shader that can
// leave pixels out loses that. Changing what it does must change
// SEE_THROUGH_KEY.

// The bushes round a ball waiting to be hit thin out too (sim/
// seethrough.mjs bushClear): one uniform shared by every material that
// asks, set once a frame (setBushFade, from course.js).

import * as THREE from "three";
import { SEE_THROUGH, seeThroughGlsl, bushUniform } from "../../sim/seethrough.mjs";

export const SEE_THROUGH_KEY = "st3";

export const BUSH_FADE = { value: new THREE.Vector4(...bushUniform(null)) };

// The bushes in the way, as bushClear gives them (null: none).
export function setBushFade(fade) {
  BUSH_FADE.value.set(...bushUniform(fade));
  for (const fn of bushWatchers) fn(BUSH_FADE.value);
}
// (The node hooks' copy of it: nodehooks.js.)
const bushWatchers = new Set();
export function watchBushFade(fn) {
  bushWatchers.add(fn);
  return fn;
}

export function seeThrough(shader, part) {
  const fade = SEE_THROUGH[part];
  if (!fade) return shader;
  // (Leaves only: a trunk beside a bush keeps its feet.)
  const bushes = part === "leaves";
  if (bushes) {
    shader.uniforms.stBush = BUSH_FADE;
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec4 stBush;");
  }
  shader.fragmentShader = shader.fragmentShader.replace("#include <alphatest_fragment>", `#include <alphatest_fragment>\n${seeThroughGlsl(fade, { bushes })}`);
  return shader;
}
