// What grows under the trees (sim/woodsfloor.mjs undergrowth says where):
// ferns, brambles, young bushes and low leafy plants, each kind one instanced mesh - a
// rosette of fronds, a tangle of arching canes, a young bush's leafy
// stems, a spray of leaves - and
// fallen branches, drawn as the dressing's logs are. Scenery only.

import * as THREE from "three";
import { seeded, cutoutTexture, foliageMaterial } from "./trees.js";
import { instancesSteps, makeDressingSteps } from "./dressing.js";
import { FROM_LOW, PHONE } from "./quality.js";

// Strips of leaf, n of them round a middle: each starts `foot` out, rises
// and bends over as `bend` says ([elevation in radians, share of its
// length] a piece), `w` wide. Lit as the ground they stand on is.
function rosette(n, { long, w, foot = 0.02, bend, rand }) {
  const pos = [];
  const uv = [];
  const index = [];
  for (let k = 0; k < n; k++) {
    const a = ((k + (rand() - 0.5) * 0.7) / n) * Math.PI * 2;
    const L = long * (0.72 + 0.45 * rand());
    const up = 0.8 + 0.4 * rand();
    let out = foot;
    let y = -0.03;
    let v = 0;
    const base = pos.length / 3;
    const row = () => {
      for (const s of [-0.5, 0.5]) {
        pos.push(Math.cos(a) * out - Math.sin(a) * s * w, y, Math.sin(a) * out + Math.cos(a) * s * w);
        uv.push(s + 0.5, v);
      }
    };
    row();
    bend.forEach(([tilt, share], i) => {
      out += Math.cos(tilt * up) * share * L;
      y += Math.sin(tilt * up) * share * L;
      v = Math.min(1, v + share);
      row();
      const q = base + i * 2;
      index.push(q, q + 1, q + 2, q + 2, q + 1, q + 3);
    });
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  return geo;
}

// A young bush: sprays of twigs in rings up it, the low ones lying out, the
// top ones up, each out from inside it - so its outline's leaves and it
// has some depth - lit round as a bush is.
function bushy(rand) {
  const pos = [];
  const nor = [];
  const uv = [];
  const index = [];
  for (const [n, y0, out, tilt, long] of [[9, 0.06, 0.1, 0.3, 0.62], [8, 0.26, 0.08, 0.72, 0.6], [6, 0.42, 0.05, 1.1, 0.56], [3, 0.5, 0.02, 1.4, 0.54]])
    for (let k = 0; k < n; k++) {
      const a = ((k + rand() * 0.8 + n * 0.37) / n) * Math.PI * 2;
      const up = tilt + (rand() - 0.5) * 0.35;
      const L = long * (0.75 + 0.45 * rand());
      const w = L * 0.96;
      const roll = (rand() - 0.5) * 1.1;
      const [c, s] = [Math.cos(a), Math.sin(a)];
      const at = [c * out, y0 + (rand() - 0.5) * 0.08, s * out];
      const along = [c * Math.cos(up), Math.sin(up), s * Math.cos(up)];
      const flat = [-s, 0, c];
      const lift = [-c * Math.sin(up), Math.cos(up), -s * Math.sin(up)];
      const side = flat.map((v, i) => v * Math.cos(roll) + lift[i] * Math.sin(roll));
      const q = pos.length / 3;
      for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) {
        const p = at.map((v0, i) => v0 + along[i] * L * v + side[i] * w * (u - 0.5));
        pos.push(...p);
        const d = Math.hypot(p[0], p[1] - 0.15, p[2]) || 1;
        const r = [p[0] / d, (p[1] - 0.15) / d + 0.5, p[2] / d];
        const m = Math.hypot(...r) || 1;
        nor.push(...r.map((x) => x / m));
        uv.push(u, v);
      }
      index.push(q, q + 1, q + 2, q + 2, q + 1, q + 3);
    }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute("uv", new THREE.Float32BufferAttribute(uv, 2));
  geo.setIndex(index);
  return geo;
}

const pictures = {};
function picture(name, w, h, edge, draw) {
  if (pictures[name]) return pictures[name];
  const canvas = document.createElement("canvas");
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext("2d", { willReadFrequently: true });
  draw(ctx, seeded(name.length * 37 + w));
  return (pictures[name] = cutoutTexture(canvas, edge));
}
const oval = (ctx, x, y, rx, ry, turn) => {
  ctx.beginPath();
  ctx.ellipse(x, y, rx, ry, turn, 0, Math.PI * 2);
  ctx.fill();
};

// One fern frond, foot at the bottom: leaflets each side, longest a third
// of the way up.
const fernPicture = () => picture("fern", 128, 256, [70, 100, 44], (ctx, rand) => {
  ctx.strokeStyle = "rgb(104,104,56)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(64, 256);
  ctx.lineTo(64, 6);
  ctx.stroke();
  for (let i = 0; i < 27; i++) {
    const t = 0.1 + (i / 27) * 0.88;
    const y = 256 - t * 250;
    const len = 60 * Math.sin(Math.PI * Math.min(1, 0.18 + t * 0.85)) ** 0.8;
    for (const side of [-1, 1]) {
      const v = 112 + rand() * 50;
      ctx.fillStyle = `rgb(${v * 0.6},${v * 0.86},${v * 0.36})`;
      oval(ctx, 64 + side * len * 0.5, y - len * 0.16, len * 0.5, 4.2, -side * 0.34);
    }
  }
});
// A bramble's cane: leaves in threes along it, toothed, a few reddened.
const canePicture = () => picture("cane", 128, 256, [48, 70, 32], (ctx, rand) => {
  ctx.strokeStyle = "rgb(92,58,44)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(64, 256);
  ctx.bezierCurveTo(54, 180, 74, 90, 64, 10);
  ctx.stroke();
  for (let i = 0; i < 11; i++) {
    const y = 244 - i * 22;
    const side = i % 2 ? 1 : -1;
    const x = 64 + side * (20 + rand() * 12);
    const red = rand() < 0.1;
    for (const [dx, dy, a] of [[0, -11, 0], [-12, 5, 0.9], [12, 5, -0.9]]) {
      const v = 84 + rand() * 56;
      ctx.fillStyle = red ? `rgb(${v * 1.05},${v * 0.62},${v * 0.4})` : `rgb(${v * 0.5},${v * 0.82},${v * 0.36})`;
      oval(ctx, x + dx, y + dy, 9.5 + rand() * 3, 14 + rand() * 3, a + side * 0.3);
      ctx.strokeStyle = "rgba(30,44,20,0.5)";
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(x + dx, y + dy - 10);
      ctx.lineTo(x + dx, y + dy + 10);
      ctx.stroke();
    }
  }
});
// A low plant's leafy stem: broad leaves in pairs, smaller to its tip.
const leafPicture = () => picture("leafy", 128, 128, [62, 86, 40], (ctx, rand) => {
  for (let s = 0; s < 3; s++) {
    const x0 = 64 + (s - 1) * 14;
    const lean = (s - 1) * 26;
    const top = 16 + rand() * 34;
    ctx.strokeStyle = "rgb(76,84,44)";
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(x0, 128);
    ctx.quadraticCurveTo(x0 + lean * 0.3, 70, x0 + lean, top);
    ctx.stroke();
    for (let k = 0; k < 5; k++) {
      const t = 0.2 + k * 0.19;
      const x = x0 + lean * t * t;
      const y = 128 - (128 - top) * t;
      for (const side of [-1, 1]) {
        const v = 100 + rand() * 70;
        const r = (13 - k * 1.6) * (0.85 + rand() * 0.3);
        ctx.fillStyle = `rgb(${v * 0.54},${v * 0.84},${v * 0.36})`;
        oval(ctx, x + side * r * 0.85, y - 2, r, r * 0.62, -side * (0.35 + rand() * 0.3));
      }
    }
  }
});

// A young bush's spray: a twig forking, small leaves all along it, its
// tip's paler.
const twigPicture = () => picture("twigs", 256, 256, [46, 66, 30], (ctx, rand) => {
  const leaf = (x, y, r, a, tip) => {
    const v = 74 + rand() * 46 + tip * 34;
    ctx.fillStyle = `rgb(${v * 0.56},${v * 0.86},${v * 0.36})`;
    oval(ctx, x + Math.sin(a) * r, y - Math.cos(a) * r, r * 0.56, r, a);
  };
  for (let b = 0; b < 9; b++) {
    const from = 1 - (b % 3) * 0.2;
    const lean = ((b / 8) * 2 - 1) * 1.05;
    const len = (150 + rand() * 60) * (1 - 0.18 * Math.abs(lean));
    let x = 128;
    let y = 256 * from;
    ctx.strokeStyle = "rgb(84,66,46)";
    ctx.lineWidth = 3;
    for (let k = 0; k < 11; k++) {
      const a = lean * (0.5 + k * 0.06);
      const nx = x + Math.sin(a) * (len / 11);
      const ny = y - Math.cos(a) * (len / 11);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(nx, ny);
      ctx.stroke();
      x = nx;
      y = ny;
      if (y < 16 || x < 16 || x > 240) break;
      for (const side of [-1, 1]) leaf(x, y, 8 + rand() * 4, a + side * (0.8 + rand() * 0.5), k / 11);
    }
    leaf(x, y, 9, lean, 1);
  }
});

// The meshes for it all: a group, or null. The phone's plants a share.
export function* undergrowthSteps(growth, heightAt, seed = 1) {
  if (!growth || !FROM_LOW) return null;
  const share = (list) => (PHONE ? list.filter((_, i) => i % 5 < 2) : list);
  // Its branches with the dressing's logs.
  const group = yield* makeDressingSteps({ stumps: growth.sticks }, heightAt, { high: false, seed });
  group.name = "undergrowth";
  const rand = seeded(seed + 7);
  const at = new THREE.Vector3();
  const q = new THREE.Quaternion();
  const size = new THREE.Vector3();
  const up = new THREE.Vector3(0, 1, 0);
  const stand = (m, x, z, turn, s, h) => m.compose(at.set(z, heightAt(z, -x), -x), q.setFromAxisAngle(up, turn), size.set(s, h, s));
  const add = (mesh, name) => {
    if (!mesh) return;
    mesh.name = name;
    group.add(mesh);
  };
  const leaves = (map) => foliageMaterial({ map, alphaTest: 0.42 }, "dressing");
  const shapes = seeded(71);
  add(
    yield* instancesSteps(rosette(7, { long: 0.82, w: 0.34, bend: [[1.05, 0.45], [0.5, 0.3], [-0.15, 0.25]], rand: shapes }), leaves(fernPicture()), share(growth.bracken), ([x, z, s, turn, russet], m, c) => {
      stand(m, x, z, turn, s, s * (0.8 + rand() * 0.4));
      const v = 0.62 + rand() * 0.26;
      c.setRGB(v * (0.82 + 0.75 * russet), v * (1 - 0.22 * russet), v * (0.85 - 0.3 * russet));
    }),
    "ferns",
  );
  yield;
  add(
    yield* instancesSteps(rosette(15, { long: 1.5, w: 0.42, foot: 0.04, bend: [[1.05, 0.36], [0.35, 0.24], [-0.35, 0.22], [-0.75, 0.18]], rand: shapes }), leaves(canePicture()), growth.brambles, ([x, z, across, high, turn, shade], m, c) => {
      stand(m, x, z, turn, across, high * 1.5);
      const v = 0.55 + 0.35 * shade;
      c.setRGB(v, v * (0.95 + rand() * 0.1), v * 0.9);
    }),
    "brambles",
  );
  yield;
  add(
    yield* instancesSteps(bushy(shapes), leaves(twigPicture()), growth.shrubs, ([x, z, across, high, turn, shade], m, c) => {
      stand(m, x, z, turn, across, high * 1.05);
      const v = 0.6 + 0.35 * shade;
      c.setRGB(v * (0.8 + rand() * 0.25), v, v * 0.82);
    }),
    "young bushes",
  );
  yield;
  add(
    yield* instancesSteps(rosette(5, { long: 0.36, w: 0.34, foot: 0, bend: [[1.1, 0.6], [0.6, 0.4]], rand: shapes }), leaves(leafPicture()), share(growth.plants), ([x, z, s, turn, own], m, c) => {
      stand(m, x, z, turn, s, s * (0.7 + rand() * 0.6));
      const v = 0.55 + rand() * 0.3;
      c.setRGB(v * (0.75 + 0.5 * own), v, v * (0.8 - 0.2 * own));
    }),
    "plants",
  );
  yield;
  return group;
}

// The growth round a ball at rest out of the way, so none hides it from
// the golfer - and back once the ball's gone: each piece made nothing, and
// made again as it was.
export const GROWTH_CLEAR = 1.5;
const was = new THREE.Matrix4();
const none = new THREE.Matrix4().makeScale(0, 0, 0);
const put = (mesh, i, m) => {
  mesh.setMatrixAt(i, m);
  if (mesh.instanceMatrix) mesh.instanceMatrix.needsUpdate = true;
};
export function clearGrowth(group, x, z, on) {
  if (!group) return;
  const at = on ? `${x.toFixed(2)},${z.toFixed(2)}` : "";
  if ((group.userData.cleared ?? "") === at) return;
  group.userData.cleared = at;
  for (const [mesh, i, m] of group.userData.hidden ?? []) put(mesh, i, m);
  const hidden = (group.userData.hidden = []);
  if (!on) return;
  for (const mesh of group.children) {
    const n = mesh.isBatchedMesh ? mesh.instanceCount : mesh.isInstancedMesh ? mesh.count : 0;
    for (let i = 0; i < n; i++) {
      mesh.getMatrixAt(i, was);
      if (Math.hypot(was.elements[12] - x, was.elements[14] - z) > GROWTH_CLEAR) continue;
      hidden.push([mesh, i, was.clone()]);
      put(mesh, i, none.setPosition(was.elements[12], was.elements[13], was.elements[14]));
    }
  }
}
