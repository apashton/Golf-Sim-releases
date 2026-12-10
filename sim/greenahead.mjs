// The green's read made ready before a shot's set up (docs/WEEK-PLAN.md C4:
// a shot set up in under 33 ms). Where the next shot's played from is known
// as a shot's struck (sim/nextstand.mjs); when that's on the green or its
// fringe, the read the set-up would make there - the putt's figures and
// ideal line asked of another core, the slope shading the first time the
// hole's green is read, the grid's sums - is made in the pause after the
// ball stops (course/greenahead.js), and the set-up takes it as it finds it
// (course/putting.js showGrid, showShade, preparePutt). On the owner's PC
// (report #766) those three were 24, 23 and 32 ms of a set-up's 78. Pure.

// The lies the read's there by itself from (sim/greenlook.mjs lookZone
// "on", whatever the club: the green, or its fringe).
export const READ_LIES = ["green", "fringe"];

// What to make ahead for the next shot, from where it's played
// (sim/nextstand.mjs: { spot, lie, sure }) and what the set-up would draw
// there (sim/greenlook.mjs greenLook for the "on" zone: { grid, shade }):
//   read   the putt's read asked for (a ball on the green, with another
//          core to ask: without one it's worked out a little each frame
//          once it's set up, as it always was)
//   shade  the slope shading made (once a hole: not if it's made already)
//   grid   the grid's sums
// or null for nothing (the next shot not known for sure, or not from on or
// by the green).
export function greenAheadPlan({ stand = null, look = null, offload = false, shadeMade = false } = {}) {
  if (!stand?.sure || !Array.isArray(stand.spot) || !READ_LIES.includes(stand.lie)) return null;
  const plan = {
    spot: [stand.spot[0], stand.spot[1]],
    read: stand.lie === "green" && !!offload,
    shade: !!look?.shade && !shadeMade,
    grid: !!look?.grid,
  };
  return plan.read || plan.shade || plan.grid ? plan : null;
}

// Whether what was made ahead is what a set-up asks for: the same hole and
// the same numbers (course/putting.js gridOptions' key), or for the
// shading, the same hole and green samples.
export function takeAhead(ahead, { hole, key = null, samples = undefined } = {}) {
  if (!ahead || ahead.hole !== hole) return false;
  if (key != null) return ahead.key === key;
  return samples !== undefined && ahead.samples === samples;
}
