// The rough from the air, a second round: "the feeling of millions of
// blades of grass even though there aren't" (the owner, 5 December 2026;
// of three tries on their page, 6 December: "all three"). With the camera
// up over the rough - a drive followed, a flyover - its ground (look/glsl/
// ground.js gFarRoughLook, by the same height as its tufts and gaps: none
// of it standing) gets:
//   - a grain: light and dark lumps a few pixels across however far off,
//     drawn out one way like blades lying together - smooth-edged and no
//     finer than a pixel and a half, so it travels with the ground as the
//     camera moves. (The first try's was hard specks a pixel across: in
//     frames taken 3 cm apart each speck was a new one - a fizz, the
//     owner's "flickering" - and this isn't: tools/roughfilm.mjs --steady.)
//   - light and angle: looked down on, into the sward - its gaps deeper
//     and greener; looked across, the blades' paler tips; looked at
//     towards the sun the light comes through the blades yellow-green,
//     away from it deeper (look/glsl/grasslight.js, on the far tufts too).
//   - movement: the wind's roll across it, a paler crest and a darker
//     trough, and a slow glint on the brightest lumps (the first try's
//     twinkled at each speck's own pace: that flickered with the camera
//     still, so it's one slow pace now, and soft).
//
// The numbers, and the grain's sizes in plain JS for the tests. Pure.

export const GRASS_AIR = {
  // px: the grain's cells in pixels (their size steps by doubling, each
  //   step faded into the next: between half this and this across, and the
  //   next size up); long: how many times longer one way; k: its strength.
  grain: { px: 3, long: 2.5, k: 0.9 },
  // Looked down on (from..to: how nearly straight down, the eye's upward
  //   part): the gaps' tint and how much of it; looked across: how much
  //   paler (grey) and lighter (lift) the tips, and how much of that.
  down: { from: 0.3, to: 0.85, gap: [0.72, 0.86, 0.68], k: 0.85, grey: 0.2, lift: 1.08, tips: 0.7 },
  // The sun's light through the blades: reach (how quickly it comes in as
  //   the eye turns to or from the sun), its colour towards and away.
  thru: { reach: 1.4, toSun: [1.16, 1.12, 0.84], away: [0.92, 0.98, 0.88] },
  // The wind's roll: its length (radians a metre), the crest's paleness
  //   and the trough's shade at a full wind.
  roll: { wave: 0.3, crest: 0.24, trough: 0.08 },
  // The glint: on lumps brighter than from..to, at pace (radians a
  //   second), at most k; calm: its share without wind.
  glint: { from: 0.7, to: 0.9, pace: 1.3, k: 0.3, calm: 0.45 },
  // Tufts standing up towards the camera (the owner, 6 December 2026, of
  //   the clumps and "a clearly different coloured block ground below":
  //   "if the floor has a texture that could be confused with grass it
  //   would be eliminated ... facing the direction of the camera"): tufts
  //   painted into the rough's ground, one to a square (scale: squares a
  //   metre; jitter: how far off its middle), each `high` metres tall and
  //   `wide` at its foot (its radius, tapering to a point) and drawn as it
  //   would be seen standing there - out along the ground away from the
  //   camera, by its height over the eye's slope - so it stands up in the
  //   picture wherever the camera is, and stays where it is on the ground
  //   as the camera moves. steps: the squares looked in along the eye's
  //   line; reach: no further than this many squares (so the steps don't
  //   miss one); low: the lowest the eye's taken to be (its upward part);
  //   foot, tip: the shade at the ground (the gaps' too) and the top (the
  //   long grass's own are 0.7 and 1.15); gone: the pixel's size, in
  //   squares, from which to which they fade out (smaller, they'd fizz).
  stand: { scale: 1.6, high: 0.7, steps: 4, low: 0.22, reach: 3, wide: 0.2, jitter: 0.4, foot: 0.74, tip: 1.24, gone: [0.4, 1.0] },
};

// How far (metres, along the ground, away from the camera) a tuft's top is
// drawn from its foot, the eye's line `up` (its upward part, 0 level to 1
// straight down), in grass k long - as the shader has it.
export function standReach(up, k = 1, g = GRASS_AIR.stand) {
  const flat = Math.sqrt(Math.max(0, 1 - up * up));
  return Math.min((g.high * Math.min(k, 1.5) * flat) / Math.max(up, g.low), g.reach / g.scale);
}

// The grain's cells for a pixel `px` metres across on the ground: { cell,
// next, fade } - cell and next (twice it) in metres, fade the share of
// next. As the shader has it.
export function grainCells(px, g = GRASS_AIR.grain) {
  const level = Math.log2(px * g.px);
  const whole = Math.floor(level);
  const cell = 2 ** whole;
  return { cell, next: cell * 2, fade: level - whole };
}
