// The help out of a dug bunker (course.js drawFace): the materials of its
// bar along the lip, the posts down from it, the launch line and the
// angle's label - and a set of them made once for warming up with the
// course's first picture (app.js warmers, course.js idleBuilt), so the first
// ball that stops in a dug bunker builds no new shader as its shot's set up
// (docs/STEADY-FRAMES-PLAN.md 1.6: report #750, two new shaders - a line's
// and a label's - in a set-up of 280 ms). The same materials make the same
// programs.

import * as THREE from "three";

export const faceBarMaterial = (colour) => new THREE.MeshBasicMaterial({ color: colour, transparent: true, opacity: 0.9, depthTest: false });
export const facePostMaterial = (colour) => new THREE.LineBasicMaterial({ color: colour, transparent: true, opacity: 0.7, depthTest: false });
export const faceLaunchMaterial = (colour) => new THREE.LineDashedMaterial({ color: colour, dashSize: 0.25, gapSize: 0.15, transparent: true, opacity: 0.75, depthTest: false });
// (A canvas's picture, in sRGB as drawFace's label is.)
export function faceLabelMaterial(canvas) {
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return new THREE.SpriteMaterial({ map: tex, transparent: true, depthTest: false });
}

// A tiny bar, post, launch line and label, never shown. Made once.
let warmers = null;
export function faceWarmers() {
  if (warmers) return warmers;
  warmers = new THREE.Group();
  warmers.name = "bunker face warm-up";
  const colour = 0x5ee06a;
  warmers.add(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 8), faceBarMaterial(colour)));
  const pts = [new THREE.Vector3(0, 0, 0), new THREE.Vector3(0, 0.3, 0)];
  warmers.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), facePostMaterial(colour)));
  const launch = new THREE.Line(new THREE.BufferGeometry().setFromPoints(pts), faceLaunchMaterial(colour));
  launch.computeLineDistances();
  warmers.add(launch);
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (canvas) {
    canvas.width = 4;
    canvas.height = 4;
    warmers.add(new THREE.Sprite(faceLabelMaterial(canvas)));
  }
  return warmers;
}
