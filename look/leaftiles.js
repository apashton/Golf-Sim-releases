// Small leaves at one size on every tree: the shaders' side (the sums and
// the why are sim/leaftiles.mjs). A leaf card's corners carry four bytes
// (leafTile: clusters across, up, its seed, whether it's round), and the
// picture's read from the cluster the pixel is in:
//   - alternate rows shifted half a cluster, the half ones at a row's ends
//     left out, so no leaf is cut by a card's edge;
//   - each cluster turned or mirrored, a little smaller, turned a few
//     degrees and nudged, by chance, and about one in eight left out - not
//     a grid;
//   - each its own brightness and a touch of its own green;
//   - a round shape's (a shoot end's) only those inside its rim.
// The shadows' shader the same, so a shadow is its leaves'. The owner chose
// it from seven tries, 4 December 2026 ("i like 7").

import { END_RIM, END_REACH, SCALED_GLSL } from "../sim/leaftiles.mjs";

// How much smaller a cluster may be drawn in its place, how far it may
// turn (radians either way), how many are left out, how far apart in
// brightness two may be, the yellower green some lean to, and how much
// sharper than its size on screen the picture's read.
// far: far off a cluster is a few pixels and its leaves can't be told - and
// each cluster's leaves, clear round their edge, were a dot in a grid of
// dots (the owner, 5 December 2026: "look a bit sparse from distance"). So
// from a cluster [0] pixels across the card eases to its picture shown
// once, as it was before any of this, and is that alone by [1]: its leaves
// in one mass across the card.
export const TILE_LOOK = { least: 0.78, turn: 0.3, drop: 0.12, shade: [0.84, 1.16], tint: [1.07, 1.03, 0.88], sharp: 0.7, far: [12, 6] };

export const TILE_VERTEX_PARS = `attribute vec4 leafTile;\nvarying vec4 vLeafTile;\n${SCALED_GLSL}`;
// (Bytes, handed over as 0 - 1: whole numbers again - and taken again for
// the tree's own scale, its batch's or copy's matrix: sim/leaftiles.mjs
// scaledCount. After three's begin_vertex, where a batch's matrix is read.)
export const TILE_VERTEX = `vLeafTile = floor(leafTile * 255.0 + 0.5);
  #if defined( USE_BATCHING )
    vLeafTile = scaledTiles(vLeafTile, pow(max(1e-6, length(batchingMatrix[0].xyz) * length(batchingMatrix[1].xyz) * length(batchingMatrix[2].xyz)), 1.0 / 3.0));
  #elif defined( USE_INSTANCING )
    vLeafTile = scaledTiles(vLeafTile, pow(max(1e-6, length(instanceMatrix[0].xyz) * length(instanceMatrix[1].xyz) * length(instanceMatrix[2].xyz)), 1.0 / 3.0));
  #endif`;
export const TILE_FRAGMENT_PARS = "varying vec4 vLeafTile;";
// (cols, rows: the atlas's. colour: false for a shadow's, which needs only
// where the leaves are.)
export function tileMapFragment(cols, rows, colour = true) {
  const f = (v) => v.toFixed(5);
  const L = TILE_LOOK;
  return `#ifdef USE_MAP
  vec2 fLeafUv = vMapUv;
  vec4 sampledDiffuseColor;
  {
    // (Its whole numbers made whole again: handed across the card they come
    // out a hair off on some cards, and the chance sums below magnify a hair
    // into speckle that changes frame to frame - a crown close to the camera
    // drawn as a fading, dotted ghost.)
    vec4 tTile = floor(vLeafTile + 0.5);
    vec2 tCs = vec2(${f(1 / cols)}, ${f(1 / rows)});
    vec2 tOrg = floor(vMapUv / tCs) * tCs;
    vec2 tC = (vMapUv - tOrg) / tCs;
    vec2 tK = max(tTile.xy, vec2(1.0));
    float tZ = tTile.z;
    vec2 tT = tC * tK;
    vec2 tDx = dFdx(tT);
    vec2 tDy = dFdy(tT);
    // (How much of the card's picture shown once: by a cluster's size on screen.)
    float tFar = smoothstep(${f(1 / L.far[0])}, ${f(1 / L.far[1])}, max(length(tDx), length(tDy)));
    // (The clusters worked out only on a card that has them, and their
    // picture read only where some of it shows: tFar below 1.)
    bool tOn = tTile.x * tTile.y > 0.5;
    vec4 tLeaf = vec4(0.0);
    if (tOn) {
    float tCut = 0.0;
    float tShift = 0.0;
    vec2 tI = floor(tT);
    if (tK.x > 1.5 && mod(tI.y + tZ, 2.0) > 0.5) {
      tT.x += 0.5;
      tShift = 0.5;
      tI.x = floor(tT.x);
      if (tI.x < 0.5 || tI.x > tK.x - 0.5) tCut = 1.0;
    }
    vec2 tF = tT - tI;
    float tH = fract(sin(dot(tI + tZ, vec2(12.9898, 78.233))) * 43758.5453);
    float tH2 = fract(sin(dot(tI + tZ, vec2(39.346, 11.135))) * 24634.6345);
    float tH3 = fract(tH2 * 17.0);
    if (tH < 0.5) tF.x = 1.0 - tF.x;
    if (fract(tH * 4.0) < 0.5) tF.y = 1.0 - tF.y;
    if (fract(tH * 16.0) < 0.5) { tF = tF.yx; tDx = tDx.yx; tDy = tDy.yx; }
    float tS = ${f(L.least)} + ${f(1 - L.least)} * fract(tH * 64.0);
    float tR = (fract(tH2 * 5.0) - 0.5) * ${f(L.turn * 2)};
    vec2 tP = tF - 0.5;
    tP = vec2(tP.x * cos(tR) - tP.y * sin(tR), tP.x * sin(tR) + tP.y * cos(tR)) / tS;
    tP += (vec2(tH3, fract(tH3 * 7.0)) - 0.5) * (1.0 - tS) / tS;
    tF = tP + 0.5;
    if (tF.x < 0.0 || tF.x > 1.0 || tF.y < 0.0 || tF.y > 1.0) tCut = 1.0;
    if (tH2 < ${f(L.drop)} && tK.x * tK.y > 3.5) tCut = 1.0;
    // (A shoot end: only the clusters inside its rim.)
    if (tTile.w > 0.5 && length((tI + 0.5 - vec2(tShift, 0.0)) / tK - 0.5) + ${f(END_REACH)} / tK.x > ${f(END_RIM)}) tCut = 1.0;
    vec2 tUv = tOrg + (0.01 + clamp(tF, 0.0, 1.0) * 0.98) * tCs;
    fLeafUv = tUv;
    if (tFar < 1.0) {
    tLeaf = textureGrad(map, tUv, tDx * tCs * ${f(L.sharp)} / tS, tDy * tCs * ${f(L.sharp)} / tS);
    tLeaf.a *= 1.0 - tCut;
    ${colour ? `tLeaf.rgb *= (${f(L.shade[0])} + ${f(L.shade[1] - L.shade[0])} * fract(tH * 256.0)) * mix(vec3(1.0), vec3(${L.tint.map(f).join(", ")}), fract(tH2 * 29.0));` : ""}
    }
    }
    // (A card showing its picture once: exactly as it was. Read only where
    // its weight is above 0 somewhere in this pixel's 2 x 2 block, so the
    // block's own derivatives for its mip still hold.)
    float tNeed = tOn ? tFar : 1.0;
    float tNy = dFdy(tNeed);
    vec4 tOne = vec4(0.0);
    if (tNeed + abs(dFdx(tNeed)) + abs(tNy) + abs(dFdx(tNy)) > 0.0) tOne = texture2D(map, vMapUv);
    sampledDiffuseColor = tOn ? mix(tLeaf, tOne, tFar) : tOne;
  }
  diffuseColor *= sampledDiffuseColor;
#endif`;
}

// A material's shaders, so (its own onBeforeCompile calls this last).
export function tileShader(shader, cols, rows, colour = true) {
  shader.vertexShader = shader.vertexShader.replace("#include <common>", `#include <common>\n${TILE_VERTEX_PARS}`).replace("#include <begin_vertex>", `#include <begin_vertex>\n${TILE_VERTEX}`);
  shader.fragmentShader = shader.fragmentShader
    .replace("#include <common>", `#include <common>\n${TILE_FRAGMENT_PARS}`)
    .replace("#include <map_fragment>", tileMapFragment(cols, rows, colour))
    .replace(/vMapUv \* LEAF_GRID/g, "fLeafUv * LEAF_GRID");
}

// The solid crown's surface in the same clusters at the same size, clear
// between them (the owner, of the solid crown showing under the finer
// leaves: "if these just used the same texture with translucent bits, wed
// get the effect we need"): leafyCrown's lines (look/trees.js), given the
// atlas's cells, each cell's cluster size, what a repeat was (metres),
// where it goes solid again (metres from the eye: far off the clusters are
// too small to see between) and how dark its far side is.
// (It went solid from 70 to 130 m - and far off a crown was its colour
// between the clusters, a plain mass behind the leaves. The owner, 12
// December 2026: "Let's remove all plain crowns": clear between them to
// the far side of any hole, its clusters read at their size on screen.)
export const CROWN_CLEAR = { solid: [420, 640], back: 0.62 };
// The crown's leaves laid off level (`tilt`, radians) and each column slid
// along by chance: square to the ground, their rows crossed every lump at one
// height, and flat lumps showed them as lines.
export const CROWN_LAY = { tilt: 0.5585, slide: 127.1 };
export function crownTilesFragment(cols, rows, spans, was, C = CROWN_CLEAR) {
  const f = (v) => v.toFixed(5);
  return `// Its kind's clusters at its cards' size, each turned by chance, and
        // clear between them - no dark balloon under the leaves.
        // (Its cell's corner made exact again, as the leaf cards' tiles are.)
        vec2 tCell = floor(vCell * vec2(${f(cols)}, ${f(rows)}) + 0.5) / vec2(${f(cols)}, ${f(rows)});
        float tSpans[${spans.length}] = float[${spans.length}](${spans.map(f).join(", ")});
        tQ *= ${f(was)} / tSpans[int(tCell.x * ${f(cols)} + 0.5) + int(tCell.y * ${f(rows)} + 0.5) * ${cols}];
        tQ = mat2(${f(Math.cos(CROWN_LAY.tilt))}, ${f(Math.sin(CROWN_LAY.tilt))}, ${f(-Math.sin(CROWN_LAY.tilt))}, ${f(Math.cos(CROWN_LAY.tilt))}) * tQ;
        vec2 tDqx = dFdx(tQ);
        vec2 tDqy = dFdy(tQ);
        tQ.y += fract(sin(floor(tQ.x) * ${f(CROWN_LAY.slide)}) * 43758.5453);
        vec2 tQi = floor(tQ);
        vec2 tQf = tQ - tQi;
        float tQh = fract(sin(dot(tQi + tCell * 16.0, vec2(12.9898, 78.233))) * 43758.5453);
        if (tQh < 0.5) tQf.x = 1.0 - tQf.x;
        if (fract(tQh * 4.0) < 0.5) tQf.y = 1.0 - tQf.y;
        if (fract(tQh * 16.0) < 0.5) { tQf = tQf.yx; tDqx = tDqx.yx; tDqy = tDqy.yx; }
        vec2 tUv = tCell + (0.02 + tQf * 0.96) * tCellSize;
        vec4 tLeaf = textureGrad(tLeaves, tUv, tDqx * tCellSize, tDqy * tCellSize);
        diffuseColor.a *= mix(smoothstep(0.2, 0.6, tLeaf.a), 1.0, smoothstep(${f(C.solid[0])}, ${f(C.solid[1])}, length(vViewPosition)));
        if (diffuseColor.a < 0.04) discard;
        // (Its far side, seen between the clusters: in the tree's shade.)
        if (!gl_FrontFacing) diffuseColor.rgb *= ${f(C.back)};`;
}
