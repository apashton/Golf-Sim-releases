// A practice green changed while it's on show (docs/WEEK-PLAN.md C3): Up
// and down's every chip and putt, a new distance after each, a setting
// changed. It was built again in one call - the page held a fifth of a
// second to two seconds on the laptop, the country round it a third of a
// second of that. Now (putting.js, chipping.js rebuild) the new green's
// parts are built a step at a time into a group of their own while the old
// green stays on show and playable, and swapped in, the old one freed, in
// the last step: the same green, part for part, as built at once.
//
// A shot that comes meanwhile finishes it there and then (finishGreen), so
// it's always played on the green it's set up for.

import { disposeSurface } from "./look/sandwater.js";
import { stepsThrough, WAIT } from "./sim/idlework.mjs";

// How long (ms) of a green's steps a frame takes before it's drawn: a
// step never stops part-way, so a frame is this and a step at most. (A
// step that waits - the country on another core - lets the frame go at
// once: sim/loading.mjs runInSlices.)
export const REBUILD_SLICE_MS = 8;

// The steps run between frames, the page let go each REBUILD_SLICE_MS -
// none of them in the call itself, the first after a frame. One green's
// steps a frame (Up and down changes both greens at once: one in a frame
// each, together, made frames of 130 - 190 ms on the laptop): first: which
// is wanted first (the one on show), then the oldest; a green waiting on
// another core lets the next have the frame. Resolves, once they're done,
// to how many steps there were.
const nextFrame = () => new Promise((go) => requestAnimationFrame(() => go()));
const queue = [];
let pumping = false;
export function inFrames(steps, { first = () => false, frame = nextFrame, now = () => performance.now() } = {}) {
  return new Promise((resolve, reject) => {
    queue.push({ steps, first, resolve, reject, n: 0 });
    if (!pumping) pump(frame, now);
  });
}
async function pump(frame, now) {
  pumping = true;
  try {
    while (queue.length) {
      await frame();
      const from = now();
      // (The one on show first, then in turn.)
      const order = [...queue.filter((j) => j.first()), ...queue.filter((j) => !j.first())];
      for (const job of order) {
        let waited = false;
        while (now() - from < REBUILD_SLICE_MS) {
          let r;
          try {
            r = job.steps.next();
          } catch (err) {
            queue.splice(queue.indexOf(job), 1);
            job.reject(err);
            break;
          }
          if (r.done) {
            queue.splice(queue.indexOf(job), 1);
            job.resolve(job.n);
            break;
          }
          if (r.value === WAIT) {
            waited = true;
            break;
          }
          job.n++;
        }
        if (!waited) break;
      }
    }
  } finally {
    pumping = false;
  }
}

// Built a step at a time behind the green on show where it can be (a
// stepper, the green whole and on the page), else at once as before.
//   mode: the green (its stepper, unbuilt, whole, staging, greenBuilding)
//   staged(): the steps of building it behind the last one
//   atOnce(): building it at once
export function rebuildGreen(mode, staged, atOnce) {
  if (!mode.stepper || mode.unbuilt || !mode.whole) {
    dropGreen(mode);
    return atOnce();
  }
  dropGreen(mode);
  const steps = staged();
  mode.staging = steps;
  mode.greenBuilding = true;
  return Promise.resolve(mode.stepper(steps, mode))
    .catch((err) => console.error("Couldn't build the green:", err))
    .finally(() => {
      if (mode.staging !== steps) return;
      mode.staging = null;
      mode.greenBuilding = false;
    });
}

// A green being built behind the last one finished here and now (a shot's
// come, or it's built again at once).
export function finishGreen(mode) {
  const steps = mode.staging;
  if (!steps) return;
  mode.staging = null;
  mode.greenBuilding = false;
  stepsThrough(steps);
}

// A green being built behind the last one given up (built again): its
// parts freed (the steps' own finally: freeBuilt).
export function dropGreen(mode) {
  const steps = mode.staging;
  if (!steps) return;
  mode.staging = null;
  mode.greenBuilding = false;
  steps.return();
}

// A group of a green's parts never shown (built behind the last one, and
// built again meanwhile) freed as a shown green's world is: a batch whole
// (its instances' places and colours are pictures of its own), else its
// shape; sand's and water's fields.
export function freeBuilt(group) {
  group.traverse((o) => {
    if (o.isBatchedMesh) o.dispose();
    else {
      o.geometry?.dispose();
      if (o.isInstancedMesh) o.dispose();
    }
    disposeSurface(o.material);
  });
  group.clear();
}
