// How far up the grass round the ball and the long grass round it have
// grown, 0 - 1 (docs/STEADY-FRAMES-PLAN.md, 1.2b): 1 - all of it - but for
// the second after the next shot's grass comes in late (made ready on
// another core while the ball flew, and not back by the time the shot was
// set up: course/standprep.js), when each blade grows up from the ground
// rather than appearing (the owner, 28 November 2026: "any lod change
// should be subtle at worst"). One for both materials: there's only ever
// one stand's grass shown.
export const STAND_RISE = { value: 1 };
