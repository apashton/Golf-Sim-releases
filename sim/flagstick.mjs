// The flag at the hole: in or out, as a player would have it.
//
// A chip or a pitch - anything played from off the green - is played with
// the flag in, and it stays in while the ball rolls (the physics has the
// pin then: a pole in the cup, sim/cup.mjs). A putt is played with it out,
// from any distance: it's out as the putt is set up, and only the hole
// shows (the owner, 1 December 2026: "Flag Comes out as putt is setup".
// A long putt's flag used to be lifted out as it was struck, and its going
// redrew the whole hole's shadow map in the putt's first frames:
// docs/STEADY-FRAMES-PLAN.md 1.2a).
// Pure functions, shared by the modes that draw a flag and the tests.

// How the flag is played for a shot:
//   "in"     it stays in throughout (a shot from off the green)
//   "out"    not there at all, only the hole (a putt, from any distance)
// putting: whether the ball is being putted.
export function flagFor({ putting }) {
  return putting ? "out" : "in";
}

// How the flag looks for its plan: { visible, lift (metres), opacity }
// (scenery.js setFlagLook).
export function flagLook(plan) {
  if (plan === "out") return { visible: false, lift: 0, opacity: 0 };
  return { visible: true, lift: 0, opacity: 1 };
}
