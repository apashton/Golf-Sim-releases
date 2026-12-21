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
import { SEE_THROUGH, seeThroughGlsl, bushUniform, ballUniform } from "../../sim/seethrough.mjs";

export const SEE_THROUGH_KEY = "st4";

export const BUSH_FADE = { value: new THREE.Vector4(...bushUniform(null)) };
// And the window round the ball through them (sim/seethrough.mjs
// ballUniform): its middle, and its half-width as the camera sees it.
export const BALL_WINDOW_AT = { value: new THREE.Vector4(...ballUniform(null)) };

// The bushes in the way, as bushClear gives them (null: none), and the
// ball and camera ({ x, y, z }) for the window round the ball.
export function setBushFade(fade, ball = null, cam = null) {
  BUSH_FADE.value.set(...bushUniform(fade));
  BALL_WINDOW_AT.value.set(...ballUniform(fade, ball, cam));
  for (const fn of bushWatchers) fn(BUSH_FADE.value, BALL_WINDOW_AT.value);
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
    shader.uniforms.stBall = BALL_WINDOW_AT;
    shader.fragmentShader = shader.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec4 stBush;\nuniform vec4 stBall;");
  }
  shader.fragmentShader = shader.fragmentShader.replace("#include <alphatest_fragment>", `#include <alphatest_fragment>\n${seeThroughGlsl(fade, { bushes })}`);
  return shader;
}
