// A map's plain bunkers, drawn (course.js buildMappedGround; their outline
// and the grass under them: sim/mapbunkers.mjs): the ground cut to each
// one's outline, its sand laid inside it, and the turf rolled over the rim
// (look/turflip.js) - as a designed hole's dug bunker is. From Low up; Very
// low keeps them painted on the ground.

import * as THREE from "three";
import { trimOutSteps, levelNormalsSteps, nearShapes, refineNearSteps } from "./dugground.js";
import { vertexNormalsSteps } from "./normals.js";
import { mergeInPlace } from "./walledground.js";
import { sandForSteps, SAND_FIELD } from "./sandwater.js";
import { turfLipMesh, rimLinerMesh } from "./turflip.js";
import { LAYER } from "./grass.js";
import { named } from "../sim/idlework.mjs";
import { nearGroups } from "../sim/bunkergroups.mjs";
import { bunkerLook } from "../sim/bunkerlook.mjs";
import { insideBlob } from "../sim/course.mjs";
import { shapeBounds } from "../sim/holeedits/shapes.mjs";
import { fieldGrid } from "../sim/edgefield.mjs";
import { readOnce } from "../sim/groundonce.mjs";
import { softOutlines, softWalled } from "../sim/mapbunkers.mjs";
import { LINER, rimCollar, wallNoLip } from "../sim/turflip.mjs";

const SAND = "the map's bunkers' sand";

// The same bunkers with the outline they're drawn to.
export function drawnShapes(bunkers) {
  const polys = softOutlines(bunkers);
  return bunkers.map((b, i) => ({ ...b, poly: polys[i] }));
}

// How far out from a walled bunker's edge the ground stops, the band laid
// round its rim (walledRim's collar, out to 1.3 m) going on from there: any
// further in, its triangles were lit by the drop into the sand and showed
// through the band as dark teeth.
export const UNDER_COLLAR = 0.95;

// A walled bunker's the same, its walls' own edge as it is.
// (No longer marked `surveyed`: its outline's eased already, and would be
// again - walls.mjs edgeOf - leaving the sand short of its own rim.)
export const drawnWalled = (s) => ({ ...s, poly: softWalled(s), surveyed: false });

// The turf rolled over a walled bunker's rim where it has no wall, and the
// soil behind it and the ground round it again all round (rimCollar, in
// the material `ground`). drawn: drawnWalled's.
export function walledRim(drawn, s, { heightAt, others = [], mown = () => 0, ground, sandLook = null }) {
  const low = (wx, wz) => heightAt(-wz, wx);
  const points = drawn.poly.map(([x, z]) => [z, -x]);
  const lip = turfLipMesh(points, low, {
    skip: (wx, wz) => wallNoLip(s, -wz, wx) || others.some((o) => insideBlob(o, -wz, wx, 0.1)),
    ragged: sandLook ? bunkerLook(s, sandLook).ragged : 0,
    mown: (wx, wz) => mown(-wz, wx),
    seed: Math.round((s.x + 1000) * 100 + (s.z + 1000) * 7919),
  });
  const c = rimCollar(points, low);
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.BufferAttribute(c.position, 3));
  geo.setIndex(new THREE.BufferAttribute(c.index, 1));
  geo.computeVertexNormals();
  const collar = new THREE.Mesh(geo, ground);
  collar.receiveShadow = true;
  return [lip, rimLinerMesh(points, low), collar].filter(Boolean);
}

// A mesh (world frame) cut to the bunkers' edges, its light worked out
// again without the faces that went (`relight`): a triangle down a face had
// tipped the grass round the rim into a dark ring.
// grow: metres further out than their edges.
export function* cutToBunkersSteps(geo, shapes, heightAt, lift, relight = false, grow = 0) {
  yield* trimOutSteps(geo, shapes, (wx, wz) => heightAt(-wz, wx), lift, grow, null, 96, undefined, true);
  if (relight) yield* vertexNormalsSteps(geo);
  return geo;
}

// The ground where two of them run together, split finer before it's cut:
// a triangle with a corner in each went, or lay across their sand, and the
// sky showed in the notch of grass between them. The geometry to use.
export const JOIN = { near: 0.8, cell: 0.1 };
export function* fineWhereTheyJoinSteps(geo, shapes, heightAt) {
  const boxes = shapes.map((s) => shapeBounds(s, JOIN.near));
  const meet = (a, b) => a.x0 < b.x1 && b.x0 < a.x1 && a.z0 < b.z1 && b.z0 < a.z1;
  const pairs = shapes.flatMap((s, i) => shapes.slice(i + 1).flatMap((o, k) => (meet(boxes[i], boxes[i + 1 + k]) ? [[nearShapes([s], JOIN.near), nearShapes([o], JOIN.near)]] : [])));
  if (!pairs.length) return geo;
  const where = (wx, wz) => pairs.some(([a, b]) => a(wx, wz) && b(wx, wz));
  where.near = (...q) => pairs.some(([a, b]) => a.near(...q) && b.near(...q));
  return yield* refineNearSteps(geo, JOIN.cell, where, (wx, wz) => heightAt(-wz, wx));
}

// Their sand and lips, added to `world`. heightAt: hole frame; fill: holebuild.js
// fingeredSandSteps; others: what else is sand, water or walled there (hole
// frame shapes), where no lip is laid; mown(x, z): how much the grass there
// is mown (sim/turflip.mjs), hole frame; sandLook: the course's own, or null.
export function* mapBunkersSteps(world, shapes, { heightAt, fill, others = [], mown = () => 0, sandLook = null }) {
  const low = (wx, wz) => heightAt(-wz, wx);
  const turned = (s) => s.poly.map(([x, z]) => [z, -x]);
  const lips = [];
  const soils = [];
  for (const { members } of nearGroups(shapes.map((s) => shapeBounds(s, 1)))) {
    const list = members.map((i) => shapes[i]);
    const outlines = list.map(turned);
    // (The ground under them read once on the grid their shading's worked
    // out on, each point the very height there: the field asked for its
    // points' heights, then each again for the rim round it.)
    const ground = readOnce(low, fieldGrid(outlines, SAND_FIELD));
    const sand = yield* named(sandForSteps(outlines[0], ground.at, LAYER.sand, null, { ...(list.length > 1 ? { patch: outlines } : {}), bunker: list[0], sandLook }), SAND);
    yield SAND;
    const sands = [];
    for (const [k, s] of list.entries()) {
      // (Each a hair over the last, so two that overlap never fight over
      // which shows.)
      const m = yield* named(fill(s.poly, low, 0.006 + 0.002 * k, sand), SAND);
      // (Lit by the ground's own slope: by its triangles, a face a few of
      // them deep showed each as a notch.)
      yield* levelNormalsSteps(m.geometry, low);
      sands.push(m);
    }
    world.add(mergeInPlace(sands, SAND));
    yield SAND;
  }
  for (const s of shapes) {
    const not = [...shapes.filter((o) => o !== s), ...others];
    // (Right up to another's sand it runs into, and soil behind its rim
    // there: the grass stands over the sand in the notch between them, and
    // the sky showed under it.)
    const into = shapes.filter((o) => o !== s && turned(s).some(([wx, wz]) => insideBlob(o, -wz, wx, 0.3)));
    if (into.length) {
      const liner = rimLinerMesh(turned(s), low, { skip: (wx, wz) => into.some((o) => insideBlob(o, -wz, wx, -0.03)) || !into.some((o) => insideBlob(o, -wz, wx, 1.5)), step: LINER.join });
      if (liner) soils.push(liner);
    }
    const lip = turfLipMesh(turned(s), low, {
      skip: (wx, wz) => not.some((o) => insideBlob(o, -wz, wx, into.includes(o) ? 0 : 0.1)),
      ragged: sandLook ? bunkerLook(s, sandLook).ragged : 0,
      mown: (wx, wz) => mown(-wz, wx),
      seed: Math.round((s.x + 1000) * 100 + (s.z + 1000) * 7919),
    });
    if (lip) lips.push(lip);
    yield SAND;
  }
  if (soils.length) world.add(mergeInPlace(soils, "the soil under the map's bunkers' turf"));
  if (lips.length) world.add(mergeInPlace(lips, "the map's bunkers' turf"));
}
