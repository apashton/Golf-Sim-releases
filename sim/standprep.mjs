// The next shot's grass, ready before the camera (docs/STEADY-FRAMES-PLAN.md,
// 1.2b): what a shot's set-up finds of it (course/standprep.js asks), and
// how a late one grows in. Pure.
//
// The grass round the ball and the long grass round it are placed on
// another core while the ball flies (sim/standgrass.mjs), made into meshes
// and sent to the card in the pause after it stops - so when the next shot's
// set up they're there, and nothing's made in that frame. When they're not:
//   ready    made and sent: shown as they are
//   nearly   back from the other core, not yet made into meshes: made now,
//            the last making having taken under STAND.nearlyMs
//   late     not back yet (or not asked for this spot: the ball moved by
//            hand, a choice made, the hole's first shot): the shot set up
//            bare, the grass shown when it comes - grown up from the ground
//            over STAND.easeMs
//   none     no core to spare (fewer than STAND.cores, or the other cores
//            given up): made there and then, as it always was

import { smoothstep01 } from "./mathutil.mjs";

export const STAND = {
  // Made now if the last making took less than this (ms).
  nearlyMs: 8,
  // A late one grown in over this long (ms).
  easeMs: 1000,
  // The computer's cores it takes: a quick worker of its own beside the two
  // that build holes (look/offload.js QUICK_OWN).
  cores: 4,
};

// The answers, in the order a report lists them.
export const STAND_ANSWERS = ["ready", "nearly", "late", "none"];

// Whether two spots are the one: the grass is placed by a seed from the
// ball's own numbers, so only the very same spot has the same grass.
export function sameSpot(a, b) {
  return !!a && !!b && a[0] === b[0] && a[1] === b[1];
}

// What a set-up finds:
//   prep       what was made ready ({ hole, spot, state: "working" (on the
//              other core) | "back" (its arrays here) | "built" (meshes
//              made) | "failed" }), or null
//   hole, spot the hole and the spot ([x, z]) the shot's set up at
//   cores      whether there's a core to place it on (look/offload.js
//              canOffload, and STAND.cores or more)
//   lastMakeMs how long the last making of the meshes took (ms; Infinity
//              if never)
export function standAnswer({ prep, hole, spot, cores, lastMakeMs = Infinity }) {
  if (!cores) return "none";
  if (!prep || prep.hole !== hole || !sameSpot(prep.spot, spot) || prep.state === "failed") return "late";
  if (prep.state === "built") return "ready";
  if (prep.state === "back" && lastMakeMs < STAND.nearlyMs) return "nearly";
  return "late";
}

// How far up a late arrival has grown, `ms` after it came: 0 - 1, eased.
export function riseAt(ms) {
  return smoothstep01(Math.max(0, ms) / STAND.easeMs);
}

// For a report: what the set-ups found of their grass ({ ready, nearly,
// late, none }: sim/flightlog.mjs setups.stand) in words - "" if none were
// counted (a page from before, or a setting that grows none).
export function standWords(stand) {
  const n = STAND_ANSWERS.reduce((a, k) => a + (Number(stand?.[k]) || 0), 0);
  if (!n) return "";
  const c = (k) => Number(stand[k]) || 0;
  return `The next shot's grass, made ready while the ball flew: ready at ${c("ready")} of ${n} set-ups, nearly ready ${c("nearly")}, late ${c("late")}, made there and then ${c("none")}.`;
}
