// A course's own work - what every hole of it reads, worked out once for
// the course - done a part at a time before one of its holes is made ready
// out of sight (course.js aheadPreSteps: each course's first hole kept
// ahead from the range, `bake-first`). Left to the hole, each was made the
// first time something asked, inside one of the hole's steps: on the
// laptop a made course's first hole had a step of 183 ms making its
// layout (every hole's play kept clear of the others' trees: sim/
// treeclear.mjs) and one of 268 ms laying the ground out to the haze (the
// other holes' ground, sim/coursefield.mjs) - docs/STEADY-FRAMES-PLAN.md
// 1.4, no quiet step over 50 ms. The same answers, kept where they always
// were, so the hole's own calls find them.
//
// In order: the holes' places (sim/imaginary.mjs coursePlaces: a routed
// course's), the cart paths kept off the other holes (sim/coursepaths.mjs,
// unless the course keeps them: sim/pathlock.mjs) and the paths between
// holes (sim/linkpaths.mjs, likewise), every hole's play
// (treeclear.mjs playGroundsSteps) and the course's ground (coursefield.mjs
// courseFieldSteps). Pure: each yield says what it did.

import { coursePlaces } from "./imaginary.mjs";
import { workedPathsSteps } from "./coursepaths.mjs";
import { lockFor } from "./pathlock.mjs";
import { playGroundsSteps } from "./treeclear.mjs";
import { linkPathsSteps } from "./linkpaths.mjs";
import { courseFieldSteps } from "./coursefield.mjs";

export function* courseAheadSteps(course) {
  if (!course?.holes?.length) return;
  coursePlaces(course);
  yield "the holes' places";
  if (!lockFor(course)) yield* workedPathsSteps(course);
  yield* linkPathsSteps(course);
  if (course.holes.length >= 2) yield* playGroundsSteps(course);
  yield* courseFieldSteps(course);
  worked.add(course);
}

// Whether a course's own work has been done for it (courseAheadSteps run
// to its end): its cart paths and the paths between holes are known then,
// so keeping them (course.js keepPathLock) is a look-up, not the whole
// course's paths worked out in one go as a round starts (docs/WEEK-PLAN.md
// C6). Asked again it's still quick: each part is kept.
const worked = new WeakSet();
export const courseWorked = (course) => !!course && worked.has(course);
