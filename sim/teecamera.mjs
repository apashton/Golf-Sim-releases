// No tree's leaves in front of the camera at a tee (the owner, 13 December
// 2026, on Arrowmill Park's 9th: "it looks like a tree's hanging down" -
// an oak just behind the tee had its leaves 2.5 m in front of the camera
// at address; asked, they chose to clear trees from behind every tee).
// A tee lane (sim/teelane.mjs) keeps the view ahead of a tee clear as a
// course is made; this keeps the spot behind it clear, where the camera
// stands at address (sim/eye.mjs EYE.back behind the ball, course.js
// placeCamera): any tree whose crown reaches over that spot, behind any of
// the hole's tee boxes, is left out - wherever the hole's trees are read
// (courseplay.mjs keptTrees: played, and seen from the other holes), on
// every course, a real one's too - not the Challenges', whose trees are
// set where they stand. Trees planted by hand are the player's
// own business and stay. Pure.

import { EYE } from "./eye.mjs";
import { crownReach } from "./teelane.mjs";
import { teeSpots } from "./tees.mjs";
import { makePath, pointAt } from "./course.mjs";

// The camera `back` metres behind a tee box, aimed anywhere `turn` either
// side of straight down the hole (radians: a player turns their aim), and
// `margin` more round a crown.
export const TEE_CAMERA = { back: EYE.back, turn: 0.5, margin: 0.75, ahead: 200 };

// Where the camera may stand behind each of a hole's tee boxes: [[x, z]...].
// spots: the boxes ([{ at: [x, z] }], sim/tees.mjs teeSpots).
export function teeCameraSpots(layout, spots) {
  if (!Array.isArray(layout?.path) || layout.path.length < 2) return [];
  const path = makePath(layout.path);
  const out = [];
  for (const s of spots ?? []) {
    const [x, z] = s?.at ?? [];
    if (!Number.isFinite(x) || !Number.isFinite(z)) continue;
    // Down the hole: its line a drive on from where the box is.
    const [ax, az] = pointAt(path, Math.min(path.length, Math.max(0, x) + TEE_CAMERA.ahead)).p;
    const ahead = Math.atan2(az - z, ax - x);
    for (const k of [-1, -0.5, 0, 0.5, 1]) {
      const a = ahead + Math.PI + k * TEE_CAMERA.turn;
      out.push([x + Math.cos(a) * TEE_CAMERA.back, z + Math.sin(a) * TEE_CAMERA.back]);
    }
  }
  return out;
}

// Whether a tree ([x, z, size, kind, ...]) hangs over any of those spots.
export const overTeeCamera = (cams, t) => cams.some(([x, z]) => Math.hypot(t[0] - x, t[1] - z) < crownReach(t) + TEE_CAMERA.margin);

// A hole's trees (as they grow) without those over a tee's camera; hand(t):
// whether one was planted by hand (kept). layout: the hole as played, its
// tee boxes worked out from its trees as stored (sim/tees.mjs keeps a box
// off a trunk), so they're the boxes it's played from.
const spotsMemo = new WeakMap();
export function offTeeCameras(layout, trees, hand = () => false) {
  if (!layout?.path?.length || !trees?.length) return trees;
  let cams = spotsMemo.get(layout);
  if (!cams) {
    let spots = layout.teeSpots;
    if (!spots) {
      try {
        spots = teeSpots(layout);
      } catch {
        spots = [];
      }
    }
    cams = teeCameraSpots(layout, spots);
    spotsMemo.set(layout, cams);
  }
  if (!cams.length) return trees;
  const kept = trees.filter((t) => hand(t) || !overTeeCamera(cams, t));
  return kept.length === trees.length ? trees : kept;
}
