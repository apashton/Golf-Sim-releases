// Looking down on the ball (D): lofted, then straight overhead, then back
// behind the ball. The owner, 17 December 2026: "add in an overhead view,
// but only really for around the green ... if you're in bushes and stuff
// like that, sometimes you can't see ... So like a lofted view and an
// overhead view or something that helps you see those positions a bit
// better."
//
// Lofted: high behind the ball, looking down the aim at it steeply (about
// 50 degrees). Overhead: all but straight down (85 degrees: a hair of tilt
// keeps the aim pointing up the picture as it turns). Near the green - the
// pin within `near` metres - the ball and the flag are framed together,
// with room round them; further off, the ground round the ball (`least`
// metres each way). ← → still turn the aim, and the view turns with it.
//
// Pure: course/highview.js places the camera from it, and clears the
// bushes round the ball from above (bushClearAbove);
// test/highview.test.mjs.

export const HIGH_VIEW = {
  // Steepness, degrees down from level.
  pitch: { lofted: 50, overhead: 85 },
  // The pin this near the ball (metres): both framed.
  near: 70,
  // At least this much ground each way of the middle, and at most (metres).
  least: 12,
  most: 45,
  // Room round the ball and the flag: the half-span this much wider.
  room: 1.3,
  // The bushes this near the ball (metres, past their own spread) cleared
  // from above, below their tops and this much over.
  clear: { round: 4, lift: 0.3, ease: 1.5 },
};

export const HIGH_NAMES = { lofted: "Lofted view", overhead: "Overhead view" };

// D: behind the ball -> lofted -> overhead -> behind the ball.
export function nextHighView(kind) {
  if (!kind) return "lofted";
  if (kind === "lofted") return "overhead";
  return null;
}

// Where the camera goes: ball and pin { x, y, z } (world metres; pin may
// be null), aim (radians: the world direction sin aim, -cos aim), kind
// "lofted" or "overhead", fov (vertical, degrees) and aspect. Returns
// { cam, look } as { x, y, z }, and whether the flag's framed too (both).
export function highView({ ball, pin = null, aim = 0, kind = "lofted", fov = 50, aspect = 16 / 9 }, v = HIGH_VIEW) {
  const pitch = ((v.pitch[kind] ?? v.pitch.lofted) * Math.PI) / 180;
  const apart = pin ? Math.hypot(pin.x - ball.x, pin.z - ball.z) : Infinity;
  const both = apart <= v.near;
  const mid = both ? { x: (ball.x + pin.x) / 2, y: (ball.y + pin.y) / 2, z: (ball.z + pin.z) / 2 } : { ...ball };
  const half = Math.min(v.most, Math.max(v.least, both ? (apart / 2) * v.room + 2 : v.least));
  // The narrower of the picture's two half-angles fits the half-span.
  const vHalf = ((Number(fov) || 50) * Math.PI) / 360;
  const hHalf = Math.atan(Math.tan(vHalf) * (Number(aspect) || 1));
  const dist = half / Math.tan(Math.min(vHalf, hHalf));
  const dx = Math.sin(aim);
  const dz = -Math.cos(aim);
  const back = dist * Math.cos(pitch);
  const up = dist * Math.sin(pitch);
  return {
    cam: { x: mid.x - dx * back, y: mid.y + up, z: mid.z - dz * back },
    look: mid,
    both,
  };
}

// The bushes round the ball, see-through from up there (the same uniform
// as sim/seethrough.mjs bushClear sets: { near, far, top }): every bush
// whose spread comes within `round` metres of the ball, thinned out to the
// far side of the furthest of them from the camera, below their tops. A
// leaf's thinned by its distance from the camera, so from above that's a
// patch round the ball; a tree's crown over their tops stays whole. Null
// where there's none.
export function bushClearAbove(bushes, cam, ball, clear = HIGH_VIEW.clear) {
  if (!bushes?.length || !cam || !ball) return null;
  let near = -Infinity;
  let top = -Infinity;
  for (const b of bushes) {
    const gap = Math.hypot(b.x - ball.x, b.z - ball.z);
    if (gap > b.r + clear.round) continue;
    // The bush's furthest point from the camera, near enough: its far edge
    // at the ball's height.
    const flat = Math.hypot(b.x - cam.x, b.z - cam.z) + b.r;
    near = Math.max(near, Math.hypot(flat, cam.y - ball.y));
    top = Math.max(top, b.top);
  }
  if (near === -Infinity) return null;
  return { near, far: near + clear.ease, top: top + clear.lift };
}
