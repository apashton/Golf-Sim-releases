// Nothing at the strike but the shot (docs/STEADY-FRAMES-PLAN.md 1.1).
// Part of CourseMode (course.js), split out of it: these methods are added
// to CourseMode.prototype there and run with `this` the course.
//
// - The hole just left, kept for its replay, was freed whole as the next
//   hole's first shot arrived (course/flyover.js dropLastHole -> dropKept ->
//   course/holebuild.js disposeWorld: every shape, material and picture of
//   it, 245 - 432 shapes and 31 - 42 pictures on the owner's PC) - the shot
//   waited for it. Now dropKept only marks it as done with, freed a few
//   things a step in the quiet moments (a job ahead of everything else,
//   "dispose-hole"): after the shot has stopped, since nothing of the quiet
//   moments' runs in a flight, and before the next hole's building takes
//   more. The hole before, freed as a new one's parked (parkPlaying), goes
//   the same way.
// - What the strike did that its first frame doesn't need - the side panel
//   drawn, the flight and the reading told to the recording and the
//   command centre - is done once that frame's drawn, one a frame
//   (afterStrike, course.js update).
//
// (disposeWorld is in course/holebuild.js, part of the look's stamp: its
// steps are written again here, calling the same pieces in the same order -
// test/holefree.test.mjs holds the two to that.)

import { forgetFlags } from "../scenery.js";
import { forgetTrees } from "../look/trees.js";
import { forgetTufts } from "../look/groundbits.js";
import { forgetGrass } from "../look/longgrass.js";
import { disposeSurface } from "../look/sandwater.js";

// Things let go of in a step: a few hundred shapes a hole, each its buffers
// told to the card - well under 4 ms a step.
export const FREE_STEP = 40;

export class CourseHoleFree {
  // A hole's state (`of`: its world and what goes with it) to be freed in
  // the quiet moments; at once where there are none.
  freeSoon(of) {
    const q = this.idleWork;
    if (!q) return this.disposeWorld(of);
    (this.freeing ??= []).push(of);
    if (q.has("dispose-hole")) return;
    q.add({
      id: "dispose-hole",
      // (Ahead of all else: the memory back before the next hole takes more,
      // and the next hole not begun while one is still being freed.)
      priority: 3,
      steps: () => this.freeingSteps(),
      failed: (err) => {
        console.warn("A hole left couldn't be freed a step at a time:", err);
        for (const left of this.freeing.splice(0)) this.disposeWorld(left);
      },
    });
  }

  *freeingSteps() {
    while (this.freeing?.length) {
      yield* this.disposeWorldSteps(this.freeing[0]);
      this.freeing.shift();
    }
  }

  // disposeWorld (course/holebuild.js) a few things at a time: the same
  // pieces in the same order. Its world off the scene already (parked).
  *disposeWorldSteps(of) {
    const world = of.world;
    forgetFlags(world);
    // The slope shading had a material of its own.
    of.shade?.material.dispose();
    const all = [];
    world.traverse((o) => all.push(o));
    for (let i = 0; i < all.length; i++) {
      const o = all[i];
      forgetTrees(o);
      forgetTufts(o);
      forgetGrass(o);
      if (o.isBatchedMesh) o.dispose();
      else {
        if (!o.userData.keepGeometry) o.geometry?.dispose();
        if (o.isInstancedMesh) o.dispose();
      }
      for (const m of [].concat(o.material ?? [])) disposeSurface(m);
      if ((i + 1) % FREE_STEP === 0) yield "freeing the hole left";
    }
    world.clear();
    for (const t of of.splat ?? []) t.dispose();
    of.countryPicture?.texture.dispose();
    of.floorPicture?.texture.dispose();
    of.cutField?.texture.dispose();
    of.cutField = null;
    of.mownEdge = null;
  }

  // Something of the strike's for once its first frame's drawn.
  afterStrike(fn) {
    (this.strikeLater ??= []).push(fn);
  }
  // One of them (update, from the flight's second frame), or all that are
  // left (all: a shot stopped or another come before they'd run).
  strikeLaterRun({ all = false } = {}) {
    const list = this.strikeLater;
    if (!list?.length) return;
    if (!all) return list.shift()();
    this.strikeLater = [];
    for (const fn of list) fn();
  }
}
