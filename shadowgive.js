// The sun's shadow maps of the scenes not on show, given back to the
// graphics card (docs/STEADY-FRAMES-PLAN.md 1.5). Every mode keeps its own
// scene - the range, the two greens, the Challenges, the course - and each
// its sun (look/environment.js addEnvironment) and, on Standard, its near light
// (look/nearshadow.js), whose maps three.js keeps once made: four fifths of
// all that's held for the card on the owner's PC (report #746: 2,181 of
// 2,700 MB at Low), though only one scene is ever drawn.
//
// A map given back is made again the next time its scene's shadows are
// drawn: three.js makes a light's map as it draws it, when there's none
// (WebGLShadowMap), and the shadow watch (look/shadowwatch.js) draws the
// map of a scene it hasn't drawn last frame ("a new scene") - so it's back
// in the frame a mode's first shown, behind the change of screen. Its
// programs are the same either way (three.js builds them from whether the
// light casts, not from whether its map is there yet).
//
// Outside public/look, which is the look's stamp: nothing drawn changes.

// Gives back the maps of a scene's shadow-casting lights (the scene's own
// children: the sun and the near light are put there). Returns how many
// were given back. Not on the WebGPU renderer, whose shadows hold their
// maps their own way.
export function giveBackShadows(scene, renderer = null) {
  if (!scene?.children || renderer?.isWebGPURenderer) return 0;
  let n = 0;
  for (const o of scene.children) {
    const shadow = o.isLight && o.castShadow ? o.shadow : null;
    if (!shadow?.map) continue;
    // (Its depth is a picture of its own: three.js gives that back apart.)
    shadow.map.depthTexture?.dispose();
    shadow.map.depthTexture = null;
    shadow.map.dispose();
    shadow.map = null;
    // (The soft shadows' second pass, where there's one.)
    shadow.mapPass?.dispose();
    shadow.mapPass = null;
    n++;
  }
  return n;
}

// Every scene but the one on show (`shown`): a scene used by more than one
// mode is given back only if none of them is on show.
export function giveBackHidden(scenes, shown, renderer = null) {
  let n = 0;
  for (const scene of new Set(scenes)) if (scene && scene !== shown) n += giveBackShadows(scene, renderer);
  return n;
}
