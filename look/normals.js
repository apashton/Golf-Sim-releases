// A geometry's normals worked out as three.js's computeVertexNormals works
// them out - the same sums in the same order, to the same 32-bit numbers -
// stopping (yield) now and then as the step's clock says (sim/idlework.mjs
// stepDue): a mapped hole's ground was 40 ms in that one call, a step of a
// hole built ahead (docs/STEADY-FRAMES-PLAN.md 1.4).

import * as THREE from "three";
import { stepDue } from "../sim/idlework.mjs";

// (How many triangles or normals between asking the clock.)
const EVERY = 1024;

export function* vertexNormalsSteps(geo) {
  const index = geo.index;
  const position = geo.getAttribute("position");
  if (position === undefined) return;
  let normal = geo.getAttribute("normal");
  if (normal === undefined || normal.count !== position.count) {
    normal = new THREE.BufferAttribute(new Float32Array(position.count * 3), 3);
    geo.setAttribute("normal", normal);
  } else {
    for (let i = 0, il = normal.count; i < il; i++) normal.setXYZ(i, 0, 0, 0);
  }
  const pA = new THREE.Vector3();
  const pB = new THREE.Vector3();
  const pC = new THREE.Vector3();
  const nA = new THREE.Vector3();
  const nB = new THREE.Vector3();
  const nC = new THREE.Vector3();
  const cb = new THREE.Vector3();
  const ab = new THREE.Vector3();
  let done = 0;
  if (index) {
    for (let i = 0, il = index.count; i < il; i += 3) {
      const vA = index.getX(i + 0);
      const vB = index.getX(i + 1);
      const vC = index.getX(i + 2);
      pA.fromBufferAttribute(position, vA);
      pB.fromBufferAttribute(position, vB);
      pC.fromBufferAttribute(position, vC);
      cb.subVectors(pC, pB);
      ab.subVectors(pA, pB);
      cb.cross(ab);
      nA.fromBufferAttribute(normal, vA);
      nB.fromBufferAttribute(normal, vB);
      nC.fromBufferAttribute(normal, vC);
      nA.add(cb);
      nB.add(cb);
      nC.add(cb);
      normal.setXYZ(vA, nA.x, nA.y, nA.z);
      normal.setXYZ(vB, nB.x, nB.y, nB.z);
      normal.setXYZ(vC, nC.x, nC.y, nC.z);
      if (++done % EVERY === 0 && stepDue()) yield;
    }
  } else {
    for (let i = 0, il = position.count; i < il; i += 3) {
      pA.fromBufferAttribute(position, i + 0);
      pB.fromBufferAttribute(position, i + 1);
      pC.fromBufferAttribute(position, i + 2);
      cb.subVectors(pC, pB);
      ab.subVectors(pA, pB);
      cb.cross(ab);
      normal.setXYZ(i + 0, cb.x, cb.y, cb.z);
      normal.setXYZ(i + 1, cb.x, cb.y, cb.z);
      normal.setXYZ(i + 2, cb.x, cb.y, cb.z);
      if (++done % EVERY === 0 && stepDue()) yield;
    }
  }
  // Each made a metre long (normalizeNormals).
  const v = new THREE.Vector3();
  for (let i = 0, il = normal.count; i < il; i++) {
    v.fromBufferAttribute(normal, i);
    v.normalize();
    normal.setXYZ(i, v.x, v.y, v.z);
    if (++done % EVERY === 0 && stepDue()) yield;
  }
  normal.needsUpdate = true;
}
