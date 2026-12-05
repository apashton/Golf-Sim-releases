// The bytes held for the graphics card, counted (sim/memledger.mjs): every
// shape's buffers and every picture, once each, by what owns it (the
// ground, the trees, the grass ...) and by which hole holds it (the one
// played, the one parked for its replay, the one built ahead) - with the
// pictures drawn into (the effects' buffers and the ponds' reflections,
// every scene's shadow maps). A job for the quiet moments
// (sim/idlework.mjs): a few hundred objects a step, so it never holds a
// frame, and it only reads - nothing drawn or played changes for it.
//
// It's what the scene holds for the card: a shape not drawn yet is counted
// though the card hasn't been sent it, so this is the most a hole can have
// there, not a reading from the card itself (a browser gives none).
//
// Kept out of public/look on purpose: that folder's code is the game's
// look (tools/lookstamp.mjs), and a change to it retakes every loading
// picture and every player's course stills. Nothing here is the look.

import * as THREE from "three";
import { CardCount, ownerOf, shapeBytes, pictureBytes } from "./sim/memledger.mjs";

// Objects looked at in one step.
export const PER_STEP = 300;

// ---- The pictures drawn into -------------------------------------------------------

// Every picture the renderer has been asked to draw into, while it lasts:
// noted as it's set (the renderer's own setRenderTarget, passed straight
// on), since nothing lists them - the effects' buffers, the reflections,
// three's own shadow maps.
const watched = [];
const known = new WeakSet();
const watching = new WeakSet();
export function watchTargets(renderer) {
  if (!renderer || watching.has(renderer) || typeof WeakRef !== "function" || typeof renderer.setRenderTarget !== "function") return;
  watching.add(renderer);
  const set = renderer.setRenderTarget;
  renderer.setRenderTarget = function (target, ...rest) {
    if (target && !known.has(target)) {
      known.add(target);
      watched.push(new WeakRef(target));
    }
    return set.call(this, target, ...rest);
  };
}
// Those still held.
export function heldTargets() {
  const out = [];
  for (let i = watched.length - 1; i >= 0; i--) {
    const target = watched[i].deref();
    if (!target) watched.splice(i, 1);
    else out.push(target);
  }
  return out;
}

// ---- Sizes ---------------------------------------------------------------------------

// Bytes a pixel, from a picture's type and format.
const TYPE_BYTES = new Map([
  [THREE.UnsignedByteType, 1],
  [THREE.ByteType, 1],
  [THREE.HalfFloatType, 2],
  [THREE.UnsignedShortType, 2],
  [THREE.ShortType, 2],
  [THREE.FloatType, 4],
  [THREE.UnsignedIntType, 4],
  [THREE.IntType, 4],
  [THREE.UnsignedInt248Type, 4],
]);
const FORMAT_CHANNELS = new Map([
  [THREE.RedFormat, 1],
  [THREE.RedIntegerFormat, 1],
  [THREE.RGFormat, 2],
  [THREE.RGIntegerFormat, 2],
  [THREE.RGBFormat, 4],
  [THREE.RGBAFormat, 4],
  [THREE.RGBAIntegerFormat, 4],
  [THREE.DepthFormat, 1],
  [THREE.DepthStencilFormat, 1],
]);
const pixelBytes = (t) => (TYPE_BYTES.get(t.type) ?? 1) * (FORMAT_CHANNELS.get(t.format) ?? 4);
const MIPPED = new Set([THREE.NearestMipmapNearestFilter, THREE.NearestMipmapLinearFilter, THREE.LinearMipmapNearestFilter, THREE.LinearMipmapLinearFilter]);

// A picture's bytes on the card (sim/memledger.mjs pictureBytes).
export function textureBytes(t) {
  const image = t.image;
  // Sent ready-made in its own smaller copies (a compressed picture, or
  // one given them): their own sizes.
  if (Array.isArray(t.mipmaps) && t.mipmaps.length && t.mipmaps[0]?.data?.byteLength) return t.mipmaps.reduce((a, m) => a + (m?.data?.byteLength ?? 0), 0) * (t.isCubeTexture ? 6 : 1);
  const one = Array.isArray(image) ? image[0] : image;
  const width = one?.naturalWidth ?? one?.videoWidth ?? one?.displayWidth ?? one?.width ?? 0;
  const height = one?.naturalHeight ?? one?.videoHeight ?? one?.displayHeight ?? one?.height ?? 0;
  const depth = Array.isArray(image) ? image.length : (one?.depth ?? 1);
  return pictureBytes({ width, height, depth, bytes: pixelBytes(t), mipmaps: !!t.generateMipmaps && MIPPED.has(t.minFilter) });
}

// A picture drawn into (a render target): each of its pictures, its depth,
// and its smoothed store.
function targetBytes(target) {
  const { width, height } = target;
  const depth = target.depth || 1;
  let bytes = 0;
  for (const t of target.textures ?? [target.texture]) bytes += pictureBytes({ width, height, depth, bytes: pixelBytes(t), mipmaps: !!t.generateMipmaps, samples: target.samples || 0 });
  if (target.depthTexture || target.depthBuffer) bytes += pictureBytes({ width, height, depth, bytes: 4, samples: target.samples || 0 });
  return bytes;
}
const targetTextures = (target) => target.textures ?? [target.texture];
const pictureId = (t) => `p${t.source?.uuid ?? t.uuid}`;
// Whose a picture drawn into is, when no scene on the count draws with
// it: a shadow map (another scene's sun: three names its depth), the
// sky's reflection, else the effects' buffers and the ponds' reflections.
function targetOwner(target) {
  if (/shadowMap/i.test(target.depthTexture?.name ?? "")) return "shadow maps";
  if (/pmrem|cubeuv/i.test(target.texture?.name ?? "")) return "sky";
  return "effects";
}

// A shape's arrays, each once (an interleaved buffer is shared by its
// attributes).
function geometrySizes(geo) {
  const arrays = new Set();
  const take = (a) => {
    const array = a?.isInterleavedBufferAttribute ? a.data?.array : a?.array;
    if (array?.byteLength) arrays.add(array);
  };
  for (const a of Object.values(geo.attributes ?? {})) take(a);
  for (const list of Object.values(geo.morphAttributes ?? {})) for (const a of list ?? []) take(a);
  take(geo.index);
  return [...arrays].map((a) => a.byteLength);
}

// The pictures a material draws with: its own (map, normalMap ...) and its
// shader's uniforms'.
function materialTextures(m, out) {
  for (const k in m) {
    const v = m[k];
    if (v?.isTexture) out.push(v);
  }
  for (const u of Object.values(m.uniforms ?? {})) {
    const v = u?.value;
    if (v?.isTexture) out.push(v);
    else if (Array.isArray(v)) for (const x of v) if (x?.isTexture) out.push(x);
  }
}

// The names a thing goes by, its own first and then what it's part of -
// with what its userData says it is (its keys: farWoods, sock ...), as a
// last word on itself.
function namesOf(o, extra = []) {
  const names = extra.filter(Boolean);
  let tree = false;
  for (let p = o; p; p = p.parent) {
    if (p.userData?.crowns) tree = true;
    for (const n of [p.name, p.userData?.census, p.userData?.role, p.userData?.kind]) if (n && typeof n === "string") names.push(n);
    if (p === o) for (const k in p.userData ?? {}) if (p.userData[k]) names.push(k);
  }
  return { names, tree };
}

// The count as steps for the quiet moments: `roots` - [{ holder, object,
// hole }] (sim/memledger.mjs HOLDERS: the scene on show first, then
// anything held off it; hole: the group in it that is a hole's own - what's
// under it with no name is that hole's ground), counted in that order, so
// a thing two of them hold is the first's. Then the pictures drawn into
// that none of them draws with. Returns the count's result
// (CardCount.result) - with the trees' shelves' bytes (look/trees.js
// treeShelfBytes: `shelves`) beside it.
export function* cardBytesSteps(renderer, roots, { per = PER_STEP, shelves = null } = {}) {
  const count = new CardCount();
  const picture = (t, where, holder) => {
    if (!t?.isTexture || count.has(pictureId(t))) return;
    const owner = ownerOf({ ...where, names: [t.name, ...where.names], picture: true });
    count.add("picture", pictureId(t), textureBytes(t), { owner, holder, name: t.name || where.names[0] });
  };
  const materials = new Set();
  // (A hole held off the scene but hung on it for a moment - one built
  // ahead, its shapes being sent - is counted as its own, not the scene's.)
  const own = new Set(roots.map((r) => r.object));
  let looked = 0;
  for (const { holder, object, hole = null } of roots) {
    if (!object) continue;
    // (The scene's own sky and its reflection.)
    for (const t of [object.background, object.environment]) picture(t, { names: ["sky"], tree: false }, "shared");
    // (Each with whether it's part of the hole's own group.)
    const stack = [[object, object === hole]];
    while (stack.length) {
      const [o, inHole] = stack.pop();
      for (const c of o.children ?? []) if (!own.has(c)) stack.push([c, inHole || c === hole]);
      count.looked();
      if (o.isLight && o.shadow?.map) {
        const map = o.shadow.map;
        count.add("picture", `t${map.texture?.uuid ?? o.uuid}`, targetBytes(map), { owner: "shadow maps", holder: "shared", name: "shadow map" });
      }
      const geo = o.geometry;
      if (geo?.isBufferGeometry) {
        const where = { ...namesOf(o, [o.material?.name]), hole: inHole };
        const owner = ownerOf(where);
        const name = where.names[0] ?? geo.type;
        count.add("shape", `g${geo.uuid}`, shapeBytes(geometrySizes(geo)), { owner, holder, name });
        // (Its many copies' places and colours: a buffer or a picture each.)
        const each = [o.instanceMatrix, o.instanceColor].map((a) => a?.array?.byteLength ?? 0).filter(Boolean);
        if (each.length) count.add("shape", `i${o.uuid}`, shapeBytes(each), { owner, holder, name });
        for (const t of [o._matricesTexture, o._indirectTexture, o._colorsTexture]) if (t?.isTexture) count.add("picture", pictureId(t), textureBytes(t), { owner, holder, name });
        const found = [];
        for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
          if (!m || materials.has(m)) continue;
          materials.add(m);
          materialTextures(m, found);
        }
        for (const t of found) picture(t, where, holder);
      }
      if (++looked % per === 0) yield "the bytes on the card";
    }
  }
  yield "the bytes on the card";
  // The pictures drawn into that nothing above draws with or casts: still
  // on the card (the renderer knows them), each whole - its pictures, its
  // depth, its smoothed store.
  const live = (target) => (typeof renderer?.properties?.has === "function" ? renderer.properties.has(target) : true);
  for (const target of heldTargets()) {
    if (!live(target) || count.has(`t${target.texture?.uuid}`) || targetTextures(target).some((t) => count.has(pictureId(t)))) continue;
    const owner = targetOwner(target);
    count.add("picture", `t${target.texture?.uuid}`, targetBytes(target), { owner, holder: "shared", name: owner });
  }
  return { ...count.result(), ...(Number.isFinite(shelves) ? { shelves } : {}) };
}
