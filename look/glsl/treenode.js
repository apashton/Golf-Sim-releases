// The trees' patched materials (look/trees.js) as node materials, for
// WebGPURenderer (look/nodetwins.js): the leaf cards (foliageMaterial) lit
// from their outward face on both sides, as on WebGL; and the leafy crown
// under them (leafyCrown) - clumps of darker and lighter leaves, small gaps
// cut where the sky shows through (eased over a pixel by alpha to
// coverage), toned down far off, a far tree's merged trunk in its bark's
// colour, and the underside lit a little from within. The same sums, and
// both swaying in the wind (glsl/nodehooks.js applyNodeHooks). On Standard the
// cards' sunlight through the leaves (in their own lighting, where the
// sun's light is used with its shadow taken off) and the closest leaves'
// shades of their own, as WebGL's (trees.js foliageMaterial).

import { MeshLambertNodeMaterial, PhongLightingModel } from "three/webgpu";
import { Fn, abs, ceil, attribute, clamp, cos, cross, dFdx, dFdy, diffuseColor, dot, float, floor, fract, fwidth, inverseSqrt, materialColor, materialOpacity, max, min, mix, mod, normalView, normalViewGeometry, normalize, positionView, positionViewDirection, pow, reflect, select, sin, smoothstep, texture, uv, varying, vec2, vec3, vec4, length, vertexColor } from "three/tsl";
import { applyNodeHooks, copyPlace, ownMatrix } from "./nodehooks.js";
import { CLOSE_LOOK } from "../../sim/treelod.mjs";
import { TRANSLUCENT } from "../trees.js";
import { TILE_LOOK, CROWN_CLEAR, CROWN_LAY } from "../leaftiles.js";
import { END_RIM, END_REACH, MOST, OVER } from "../../sim/leaftiles.mjs";

export const TREE_NODE_KEY = "tr4";

// A cluster's turn by chance: mirrored across, up, and its sides swapped
// (look/leaftiles.js, the leaf cards' and the crown's alike).
function turned(f, dx, dy, h) {
  const fx = select(h.lessThan(0.5), float(1).sub(f.x), f.x);
  const fy = select(fract(h.mul(4)).lessThan(0.5), float(1).sub(f.y), f.y);
  const swap = fract(h.mul(16)).lessThan(0.5);
  return [select(swap, vec2(fy, fx), vec2(fx, fy)), select(swap, dx.yx, dx), select(swap, dy.yx, dy)];
}

// The tree's own scale each way (its batch's or copy's matrix; 1 on a
// plain mesh), and their mean (sim/leaftiles.mjs treeScale).
const scaleWays = () =>
  Fn((builder) => {
    const M = ownMatrix(builder.object);
    return M ? vec3(length(vec3(M[0].x, M[0].y, M[0].z)), length(vec3(M[1].x, M[1].y, M[1].z)), length(vec3(M[2].x, M[2].y, M[2].z))) : vec3(1);
  })();
const scaleMean = () => {
  const w = scaleWays();
  return pow(max(w.x.mul(w.y).mul(w.z), 1e-6), 1 / 3);
};
// A card's count taken again at the tree's scale (sim/leaftiles.mjs
// scaledCount, scaledEnd; WebGL's scaledTiles).
function scaledTiles(lt, s) {
  const across = select(lt.x.greaterThanEqual(3), lt.x, float(1.5)).mul(s);
  const odd = min(float(MOST - 1), floor(across.sub(1).div(2).add(0.5)).mul(2).add(1));
  const end = select(odd.greaterThanEqual(3), odd, float(0));
  const k = min(vec2(MOST), max(vec2(1), ceil(max(lt.xy, vec2(1)).mul(s).sub(OVER))));
  const card = select(k.x.mul(k.y).lessThan(1.5), vec2(0), k);
  const xy = select(lt.w.greaterThan(0.5), vec2(end, end), card);
  return select(abs(s.sub(1)).lessThan(1e-4), lt, vec4(xy, lt.z, lt.w));
}

// A leaf card's picture read from the cluster the pixel is in (small
// leaves at one size: look/leaftiles.js tileMapFragment, the same sums).
// map: the leaf atlas; grid: its cells. -> vec4, its alpha the leaves'.
export function leafTileNode(map, grid) {
  const L = TILE_LOOK;
  // (Rounded again where it's read: handed across the card it comes out a
  // hair off, and the chance sums magnify that into a fading speckle.)
  const lt = floor(varying(scaledTiles(floor(attribute("leafTile", "vec4").mul(255).add(0.5)), scaleMean()), "vLeafTile").add(0.5));
  const cs = vec2(1 / grid[0], 1 / grid[1]);
  const u = uv();
  const org = floor(u.div(cs)).mul(cs);
  const k = max(lt.xy, vec2(1));
  const z = lt.z;
  const t = u.sub(org).div(cs).mul(k);
  const row = floor(t.y);
  const shifted = k.x.greaterThan(1.5).and(mod(row.add(z), 2).greaterThan(0.5));
  const shift = select(shifted, float(0.5), float(0));
  const tx = t.x.add(shift);
  const i = vec2(floor(tx), row);
  const h = fract(sin(dot(i.add(z), vec2(12.9898, 78.233))).mul(43758.5453));
  const h2 = fract(sin(dot(i.add(z), vec2(39.346, 11.135))).mul(24634.6345));
  const h3 = fract(h2.mul(17));
  const [f1, dx, dy] = turned(vec2(tx, t.y).sub(i), dFdx(t), dFdy(t), h);
  const s = fract(h.mul(64)).mul(1 - L.least).add(L.least);
  const r = fract(h2.mul(5)).sub(0.5).mul(L.turn * 2);
  const p = f1.sub(0.5);
  const f = vec2(p.x.mul(cos(r)).sub(p.y.mul(sin(r))), p.x.mul(sin(r)).add(p.y.mul(cos(r))))
    .div(s)
    .add(vec2(h3, fract(h3.mul(7))).sub(0.5).mul(float(1).sub(s)).div(s))
    .add(0.5);
  const off = shifted.and(i.x.lessThan(0.5).or(i.x.greaterThan(k.x.sub(0.5))));
  const out = f.x.lessThan(0).or(f.x.greaterThan(1)).or(f.y.lessThan(0)).or(f.y.greaterThan(1));
  const dropped = h2.lessThan(L.drop).and(k.x.mul(k.y).greaterThan(3.5));
  const past = lt.w.greaterThan(0.5).and(length(i.add(0.5).sub(vec2(shift, 0)).div(k).sub(0.5)).add(float(END_REACH).div(k.x)).greaterThan(END_RIM));
  const keep = select(off.or(out).or(dropped).or(past), float(0), float(1));
  const leaf = texture(map, org.add(clamp(f, 0, 1).mul(0.98).add(0.01).mul(cs))).grad(dx.mul(cs).mul(L.sharp).div(s), dy.mul(cs).mul(L.sharp).div(s));
  const shade = fract(h.mul(256)).mul(L.shade[1] - L.shade[0]).add(L.shade[0]);
  const tiled = vec4(leaf.rgb.mul(shade).mul(mix(vec3(1), vec3(...L.tint), fract(h2.mul(29)))), leaf.a.mul(keep));
  // (Far off - a cluster a few pixels - the card's picture shown once: TILE_LOOK.far.)
  const far = smoothstep(1 / L.far[0], 1 / L.far[1], max(length(dFdx(t)), length(dFdy(t))));
  const one = texture(map, u);
  // (A card showing its picture once: exactly as it was.)
  return select(lt.x.mul(lt.y).greaterThan(0.5), mix(tiled, one, far), one);
}

const LEAVES = CLOSE_LOOK.leaves;
const BARK = CLOSE_LOOK.bark;
// How close (trees.js CLOSE_LEAVES_NEAR: 1 near to, 0 past the fade).
const leafNear = () => float(1).sub(smoothstep(LEAVES.full, LEAVES.fade, length(positionView)));

// Standard's leaves lit as WebGL's are (trees.js LEAVES_THROUGH): three's own
// lighting for a matt material, and with each light (the sun: its shadow
// already taken off) a little through the leaf, most looking straight into
// it, more on the closest leaves - and on those the sun on a leaf's back
// coming through it, and a waxy glint.
class LeafLighting extends PhongLightingModel {
  constructor() {
    super(false);
  }

  direct(input, builder) {
    super.direct(input, builder);
    const { lightDirection, lightColor, reflectedLight } = input;
    const near = leafNear();
    const view = positionViewDirection;
    const back = max(dot(view.negate(), lightDirection), 0);
    const lobe = back.mul(back).mul(back).mul(back);
    const leaf = diffuseColor.rgb;
    reflectedLight.directDiffuse.addAssign(leaf.mul(vec3(1, 1, 0.8)).mul(lightColor).mul(float(TRANSLUCENT).add(near.mul(LEAVES.through)).mul(lobe)));
    const through = max(dot(normalView, lightDirection).negate(), 0);
    const glint = pow(max(dot(reflect(lightDirection.negate(), normalView), view), 0), 36);
    reflectedLight.directDiffuse.addAssign(lightColor.mul(near).mul(leaf.mul(vec3(1, 1, 0.75)).mul(LEAVES.behind).mul(through).add(mix(leaf, vec3(1), 0.4).mul(LEAVES.glint).mul(glint))));
  }
}

// A leaf card's material (options: the bend kind it sways as; high: Standard's
// light through the leaves and close shades; grid: its picture's cells,
// trees.js foliageMaterial): lit from its outward face on both sides.
// base: three's own node version of the WebGL material (its texture,
// colour and the rest), to build on.
export function foliageNodeMaterial({ kind = "cards", high = false, grid = [1, 1] }, base = null) {
  const material = base ?? new MeshLambertNodeMaterial();
  material.userData = { ...material.userData };
  material.normalNode = normalViewGeometry;
  // Small leaves at one size: its picture read cluster by cluster, in
  // place of three's own read of its map.
  const tiles = grid[0] > 1 && material.map ? leafTileNode(material.map, grid) : null;
  if (tiles) {
    material.map = null;
    material.colorNode = vec4(materialColor.rgb.mul(tiles.rgb), tiles.a);
  }
  if (high) {
    // The closest leaves each a shade of their own (trees.js
    // CLOSE_LEAVES_SHADE): none where a leaf's patch is a few pixels.
    const cells = uv().mul(vec2(14 * grid[0], 14 * grid[1]));
    const small = float(1).sub(smoothstep(0.25, 0.5, length(fwidth(cells))));
    const cell = floor(cells);
    const h = fract(sin(dot(cell, vec2(12.9898, 78.233))).mul(43758.5453));
    const S = LEAVES.shade;
    const own = vec3(h.mul(S).add(1 - S / 2), h.mul(S * 0.8).add(1 - S / 2.5), float(1).sub(h).mul(S * 0.6).add(1 - S / 2));
    const picture = tiles ? vec4(materialColor.rgb.mul(tiles.rgb), tiles.a) : vec4(materialColor);
    material.colorNode = vec4(picture.rgb.mul(mix(vec3(1), own, leafNear().mul(small))), picture.a);
    material.setupLightingModel = () => new LeafLighting();
  }
  applyNodeHooks(material, kind);
  material.userData.treeNode = TREE_NODE_KEY;
  return material;
}

// trees.js leafyCrown's hash and noise, in three dimensions (a rock's
// too: dressing.js rockMaterial).
export function tHash(p0) {
  const p = fract(p0.mul(0.3183099).add(0.1)).mul(17);
  return fract(p.x.mul(p.y).mul(p.z).mul(p.x.add(p.y).add(p.z)));
}
export function tNoise(x) {
  const i = floor(x);
  const f0 = fract(x);
  const f = f0.mul(f0).mul(float(3).sub(f0.mul(2)));
  const h = (dx, dy, dz) => tHash(i.add(vec3(dx, dy, dz)));
  const a = mix(mix(h(0, 0, 0), h(1, 0, 0), f.x), mix(h(0, 1, 0), h(1, 1, 0), f.x), f.y);
  const b = mix(mix(h(0, 0, 1), h(1, 0, 1), f.x), mix(h(0, 1, 1), h(1, 1, 1), f.x), f.y);
  return mix(a, b, f.z);
}

// gaps: its sky gaps cut (CROWN_GAPS { top, under }), or null; bark: a far
// tree's, its trunk merged in (fBark); glow: CROWN_UNDER_GLOW.
// leaves: the crown's surface in its kind's leaves (look/trees.js
// CROWN_LEAVES, as WebGL's leafyCrown): { map (the leaf atlas), cols, rows,
// span, between, bright, fade, average, spans (each cell's cluster size:
// small leaves at one size) } - the cell from the crown's fCell.
export function crownNodeMaterial({ gaps = null, bark = false, glow = 0.12, leaves = null }, base = null) {
  const material = base ?? new MeshLambertNodeMaterial();
  material.userData = { ...material.userData };
  // (Where it is in the tree, and a share of where the tree stands - a
  // copy's or a batch's - as WebGL's: each tree's clumps its own.)
  const at = attribute("position", "vec3").add(varying(copyPlace(), "vCrownAt").mul(0.37));
  const under = clamp(attribute("normal", "vec3").y.negate(), 0, 1);
  const clumps = tNoise(at.mul(1.6)).mul(0.6).add(tNoise(at.mul(4.3)).mul(0.4));
  // Its colour and its vertex colours together (three would put them on
  // after this: the bark goes over both).
  let col = materialColor.rgb.mul(vertexColor().rgb);
  // (How much of it is there: 1, or its leaves' where it wears clusters.)
  let clear = null;
  col = col.mul(mix(clumps.mul(0.4).add(0.78), float(0.97), smoothstep(45, 90, length(positionView))));
  if (leaves?.map) {
    // Its leaf picture laid over it from the side it faces most.
    // (In metres as drawn: the tree's own scale each way, as WebGL's CROWN_AT_SCALE.)
    const p = varying(attribute("position", "vec3").mul(scaleWays()), "vCrownLeafAt");
    // (By the face as it's drawn, as leafyCrown's.)
    const n = cross(dFdx(p), dFdy(p)).abs();
    const q = select(n.y.greaterThanEqual(n.x).and(n.y.greaterThanEqual(n.z)), p.xz, select(n.x.greaterThanEqual(n.z), p.zy, p.xy)).div(leaves.span);
    const cell = vec2(1 / leaves.cols, 1 / leaves.rows);
    // Its kind's clusters at its cards' size, each turned by chance
    // (look/leaftiles.js crownTilesFragment) - clear between them, below.
    // (Its corner made exact again, as the leaf cards' tiles are.)
    const corner = floor(varying(attribute("fCell", "vec2"), "vCrownCell").mul(vec2(leaves.cols, leaves.rows)).add(0.5)).div(vec2(leaves.cols, leaves.rows));
    let qs = q;
    let ql = q;
    if (leaves.spans) {
      const n = corner.x.mul(leaves.cols).add(0.5).floor().add(corner.y.mul(leaves.rows).add(0.5).floor().mul(leaves.cols));
      let span = float(leaves.spans[0]);
      for (let c = 1; c < leaves.spans.length; c++) span = select(n.greaterThan(c - 0.5), float(leaves.spans[c]), span);
      const big = q.mul(float(leaves.span).div(span));
      // (Off level, each column slid: CROWN_LAY.)
      const c = Math.cos(CROWN_LAY.tilt), s = Math.sin(CROWN_LAY.tilt);
      qs = vec2(big.x.mul(c).sub(big.y.mul(s)), big.x.mul(s).add(big.y.mul(c)));
      ql = vec2(qs.x, qs.y.add(fract(sin(floor(qs.x).mul(CROWN_LAY.slide)).mul(43758.5453))));
    }
    const qi = floor(ql);
    const [qf, qdx, qdy] = leaves.spans ? turned(ql.sub(qi), dFdx(qs), dFdy(qs), fract(sin(dot(qi.add(corner.mul(16)), vec2(12.9898, 78.233))).mul(43758.5453))) : [fract(qs), dFdx(qs), dFdy(qs)];
    const at2 = corner.add(qf.mul(0.96).add(0.02).mul(cell));
    const leaf = texture(leaves.map, at2).grad(qdx.mul(cell), qdy.mul(cell));
    if (leaves.spans) clear = mix(smoothstep(0.2, 0.6, leaf.a), float(1), smoothstep(CROWN_CLEAR.solid[0], CROWN_CLEAR.solid[1], length(positionView)));
    const worn = mix(vec3(leaves.between), leaf.rgb.div(vec3(...leaves.average)).mul(leaves.bright), smoothstep(0.2, 0.6, leaf.a));
    col = col.mul(mix(worn, vec3(1), smoothstep(leaves.fade[0], leaves.fade[1], length(positionView))));
  }
  let glowK = under;
  if (bark) {
    const b = attribute("fBark", "vec4");
    col = mix(col, b.rgb, b.a);
    glowK = glowK.mul(float(1).sub(b.a));
  }
  material.colorNode = vec4(col, 1);
  material.emissiveNode = col.mul(glow).mul(glowK);
  if (gaps) {
    const cut = float(gaps.top).add(under.mul(gaps.under - gaps.top));
    const edge = fwidth(clumps).add(1e-4);
    const cover = smoothstep(cut.sub(edge), cut.add(edge), clumps);
    material.opacityNode = clear ? materialOpacity.mul(cover).mul(clear) : materialOpacity.mul(cover);
    material.maskNode = clear ? cover.mul(clear).greaterThan(0.04) : cover.greaterThan(0);
  }
  applyNodeHooks(material, "crown");
  // (Its vertex colours already in: not again.)
  material.userData.ownShaping = ["vertexColors"];
  material.vertexColors = false;
  material.userData.treeNode = TREE_NODE_KEY;
  return material;
}

// Standard's textured bark (trees.js barkLook): the trunk's bark of its kind
// (tBark: the WebGL material's texture uniform, followed as the drawn
// bark's swapped in) multiplied into its colour, fading out as a tile gets
// small on screen; the closest trunks' furrows sunk in (offset mapping,
// twice over, in the bark's own directions round and up the trunk - from
// how its co-ordinates change across the screen) and darker down in the
// cracks; and its ridges tilting the lit normal. Then the trunk's hooks:
// its sway, the cloud shade and see-through by the camera.
export function barkNodeMaterial({ tBark }, base = null) {
  const material = base ?? new MeshLambertNodeMaterial();
  material.userData = { ...material.userData };
  const sample = (at, layer) => {
    const node = texture(tBark.value, at).depth(layer);
    node.onRenderUpdate(() => {
      if (tBark.value && node.value !== tBark.value) node.value = tBark.value;
    });
    return node;
  };
  const barkUv = attribute("fBarkUv", "vec2");
  const layer = floor(attribute("fBarkKind", "float").add(0.5));
  const k = float(1).sub(smoothstep(0.03, 0.2, max(fwidth(barkUv.x), fwidth(barkUv.y))));
  const near = float(1).sub(smoothstep(BARK.full, BARK.fade, length(positionView)));
  // Round the trunk and up it, in view terms (trees.js CLOSE_BARK).
  const n0 = normalViewGeometry;
  const p0 = dFdx(positionView);
  const p1 = dFdy(positionView);
  const u0 = dFdx(barkUv);
  const u1 = dFdy(barkUv);
  const p1n = cross(p1, n0);
  const p0n = cross(n0, p0);
  const T = p1n.mul(u0.x).add(p0n.mul(u1.x));
  const B = p1n.mul(u0.y).add(p0n.mul(u1.y));
  const det = max(dot(T, T), dot(B, B));
  const sc = select(det.equal(0), float(0), inverseSqrt(det));
  const V = normalize(positionView.negate());
  const view = vec2(dot(V, T.mul(sc)), dot(V, B.mul(sc))).div(max(dot(V, n0), 0.25));
  let at = barkUv;
  for (let j = 0; j < 2; j++) at = at.add(view.mul(sample(at, layer).r.sub(0.55)).mul(BARK.depth).mul(near).mul(0.5));
  const t0 = sample(at, layer).rgb;
  const t = mix(t0, min(t0, sample(fract(at.mul(2.15)), layer).rgb), near.mul(0.65));
  const shade = mix(float(1), t.r.mul(0.78).add(0.42), k.mul(0.9)).mul(float(1).sub(near.mul(BARK.cracks).mul(float(1).sub(smoothstep(0.15, 0.6, t.r)))));
  const own = vec4(materialColor);
  material.colorNode = vec4(own.rgb.mul(shade), own.a);
  const lean = vec2(t.g.mul(2).sub(1), float(1).sub(t.b.mul(2))).mul(k).mul(near.mul(BARK.lean).add(1));
  material.normalNode = normalize(n0.add(T.mul(lean.x).add(B.mul(lean.y)).mul(sc).mul(0.8)));
  applyNodeHooks(material, "trunk");
  material.userData.treeNode = TREE_NODE_KEY;
  return material;
}
