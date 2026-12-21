// Trees see-through near the camera. The owner, looking from the ball
// under a tree: "this is ball view... But can only see a tree trunk. Need
// to make the trunk translucent". The camera there is a hand's width above
// the ball, so a trunk the ball has come to rest behind fills the picture.
//
// So a trunk (and its branches) thins out as the camera comes within
// SEE_THROUGH.trunk.far metres of it, down to a ghost of itself - a share
// `least` of its pixels still drawn, so it's plain there's a tree there and
// which side of it the gap is - inside `near`. Leaf cards, willow strands,
// blossom and Standard's leafy crown do the same only when they all but touch
// the lens: a few metres off they're the low branches the ball view is for.
//
// It's drawn in the trees' own shaders, from each pixel's distance to the
// camera, as a screen-door: a share of the pixels in a fixed 4 x 4 pattern
// left out (see-through) and the rest drawn as before, solid. Nothing is
// sorted or blended, the processor does nothing each frame, and the shadow
// map - drawn with three.js's own depth materials, which don't run it - is
// left exactly as it is: the trunk still casts its shadow.

export const SEE_THROUGH = {
  trunk: { near: 2, far: 5, least: 0.25 },
  leaves: { near: 0.5, far: 1.5, least: 0 },
};

// The share of a part's pixels drawn (0 - 1) with the camera `d` metres
// from it: all of them from `far` out, easing down to `least` at `near`.
export function seeThrough(d, { near, far, least }) {
  const t = Math.min(1, Math.max(0, (d - near) / (far - near)));
  return least + (1 - least) * t * t * (3 - 2 * t);
}

// The 4 x 4 ordered pattern: which pixels go first as a part thins out.
// Each cell's threshold is (BAYER[i] + 0.5) / 16; a pixel is drawn while
// the share is above its cell's, so a half share is every other pixel, a
// quarter one in four, evenly spread - it reads as see-through, not as
// holes.
export const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];

// Whether the pixel at screen (x, y) is drawn at a share `cover`.
export function drawnAt(x, y, cover) {
  return cover > (BAYER[(y & 3) * 4 + (x & 3)] + 0.5) / 16;
}

const f = (v) => (Number.isInteger(v) ? `${v}.0` : `${v}`);

// A bush round the ball, see-through. The owner, 13 December 2026, in a
// bush with an approach to play: "in the same way as trees become
// translucent, so we can see the balls, we need a translucency to the
// bushes as well ... it puts you to the front of the bush, but you still
// can't see what shot you're trying to play". A bush's leaves only thin
// where they all but touch the lens (`leaves` above), and a bush round the
// ball stands a metre or three from the camera behind it - its far side,
// past the ball, hides the green.
//
// So while a ball is waiting to be hit, the bushes in the way - any whose
// leaves reach the line from the camera, past the ball and `ahead` metres
// on down the aim - thin out to a ghost (`least` of their pixels: plain
// there's a bush, and which way the gap is), all of them out to the far
// side of the furthest, easing back over `ease` metres; and only below
// their tops (`lift` over the highest), so a tree's crown overhead, and
// everything past them, stays whole. Only leaves: a trunk keeps its own
// rule (`trunk`), so a tree beside the bush stands on the ground. And only
// with the camera within `reach` metres of the ball - from further off, a
// line down the hole crossed every bush on it, and the trees' trunks near
// the camera lost their feet (the first pictures, from Aegis). The same screen-door as the trunks',
// in the same shaders - every leaf and trunk material, as a bush's leaves
// share the trees' batches - from one shared uniform (look/glsl/
// seethrough.js BUSH_FADE), set once a frame (course.js); off, it costs
// one comparison a pixel.
//
// And it must still be plain there's a bush (the owner, 17 December 2026,
// of the first see-through scrub: "It needs to be obvious there is a bush
// there. But the user can see the ball and see if it's playable or not").
// So the bush keeps over half its leaves (`least`), and only round the ball
// itself - a window BALL_WINDOW wide, as the eye sees it from the camera -
// does it thin to all but nothing, the ball and its lie seen through it.
export const BUSH_CLEAR = { least: 0.6, ease: 1.5, ahead: 4, pad: 0.4, lift: 0.3, reach: 12 };

// The bushes in the way of a shot: bushes [{ x, z, r, top }] (world metres,
// as look/trees.js keeps their crowns: userData.bushes), the camera and the
// ball { x, y, z }, and the aim's world direction [dx, dz]. Null where none
// is; otherwise { near, far, top }: thinned to `least` out to `near` metres
// from the camera, whole from `far`, below the height `top`.
export function bushClear(bushes, cam, ball, dir, clear = BUSH_CLEAR) {
  if (!bushes?.length || !cam || !ball) return null;
  if (Math.hypot(ball.x - cam.x, ball.z - cam.z) > clear.reach) return null;
  const len = Math.hypot(dir?.[0] ?? 0, dir?.[1] ?? 0) || 1;
  const ex = ball.x + ((dir?.[0] ?? 0) / len) * clear.ahead;
  const ez = ball.z + ((dir?.[1] ?? 0) / len) * clear.ahead;
  const sx = ex - cam.x;
  const sz = ez - cam.z;
  const s2 = sx * sx + sz * sz;
  let near = -Infinity;
  let top = -Infinity;
  for (const b of bushes) {
    // (The nearest point on the line from the camera to the end.)
    const t = s2 > 0 ? Math.min(1, Math.max(0, ((b.x - cam.x) * sx + (b.z - cam.z) * sz) / s2)) : 0;
    const gap = Math.hypot(cam.x + sx * t - b.x, cam.z + sz * t - b.z);
    if (gap > b.r + clear.pad) continue;
    near = Math.max(near, Math.hypot(b.x - cam.x, b.z - cam.z) + b.r);
    top = Math.max(top, b.top);
  }
  if (near === -Infinity) return null;
  return { near, far: near + clear.ease, top: top + clear.lift };
}

// A thicket's canopy as bushes in the way (bushClear). The owner, 17
// December 2026, in the Beta: "bushes weren't translucent again ... I was
// too close to bushes to see anything". A real course's scrub
// (sim/thickets.mjs) is drawn as lumps of canopy with no trees in it, so a
// ball lying in the rough beside a thicket, the camera behind it in the
// scrub, had nothing that went see-through. Each lump [x, z, across, top,
// ...] on the hole (sim/thickets.mjs canopyLumps) as { x, z, r, top } in
// world metres, as a tree's crown is kept (the hole's x is the world's -z,
// its z the world's x): as wide as its leaves reach (look/dressing.js lays
// them on THICKET_REACH of `across`) and as high as they stand over the
// ground there (`groundY(x, z)`, world).
export const THICKET_REACH = { across: 1, top: 1.1 };
export function thicketBushes(lumps, groundY = () => 0) {
  return (lumps ?? []).map(([x, z, across, top]) => ({ x: z, z: -x, r: across * THICKET_REACH.across, top: groundY(z, -x) + top * THICKET_REACH.top }));
}

// Only the bushes that could be in the way of a shot from `ball`: those
// within the reach of a camera behind it and the line on past it - so a
// thicket's thousands of lumps aren't looked over every frame, only when
// the ball's moved.
export function bushesNear(bushes, ball, clear = BUSH_CLEAR) {
  if (!bushes?.length || !ball) return [];
  const most = clear.reach + clear.ahead + clear.pad;
  return bushes.filter((b) => Math.hypot(b.x - ball.x, b.z - ball.z) <= most + b.r);
}

// The window round the ball: `size` metres across the ball's middle as
// seen from the camera (never narrower than `fewest` radians each side of
// it), thinned to `least` of the bush's pixels, easing out to the bush's
// own share over `soft` of its width again.
export const BALL_WINDOW = { size: 0.5, fewest: 0.06, soft: 0.8, least: 0.08 };

// The window's half-width (radians) with the camera `dist` metres from the
// ball.
export function windowRadius(dist, w = BALL_WINDOW) {
  return Math.max(w.fewest, Math.atan2(w.size, Math.max(dist, 0.01)));
}

// The share of a pixel's of a bush drawn (0 - 1), `d` metres from the
// camera at height `y`, with the bushes clear as bushClear says (null: all);
// `off` (radians) how far the pixel is from the ball as the camera sees it,
// and `radius` the window's half-width there (windowRadius; 0: no window).
export function bushCover(d, y, fade, least = BUSH_CLEAR.least, { off = Infinity, radius = 0 } = {}, w = BALL_WINDOW) {
  // (Past the bushes, or over them, whole: the shader looks no further.)
  if (!fade || y >= fade.top || d >= fade.far) return 1;
  const k = seeThrough(d, { near: fade.near, far: fade.far, least });
  if (!(radius > 0)) return k;
  const e = Math.min(1, Math.max(0, (off / radius - 1) / w.soft));
  const s = e * e * (3 - 2 * e);
  const inner = Math.min(k, w.least);
  return inner + (k - inner) * s;
}

// The fragment shader's half of it, after the alpha test: `vViewPosition`
// is the pixel from the camera (three.js's lit materials have it). With
// `bushes` (leaves, not trunks), the bushes' share (bushCover) from the
// uniform `stBush` - near, far, top, least - where it's on (far > 0), the
// smaller of the two.
const BUSH_GLSL = `
    if (stD < stBush.y) {
      float stY = (-vViewPosition * mat3(viewMatrix)).y + cameraPosition.y;
      if (stY < stBush.z) {
        float stB = clamp((stD - stBush.x) / max(stBush.y - stBush.x, 0.01), 0.0, 1.0);
        float stK = stBush.w + (1.0 - stBush.w) * stB * stB * (3.0 - 2.0 * stB);
        if (stBall.w > 0.0) {
          vec3 stPd = normalize(-vViewPosition * mat3(viewMatrix));
          vec3 stQ = normalize(stBall.xyz - cameraPosition);
          float stE = clamp((sqrt(max(2.0 - 2.0 * dot(stPd, stQ), 0.0)) / stBall.w - 1.0) / ${f(BALL_WINDOW.soft)}, 0.0, 1.0);
          float stIn = min(stK, ${f(BALL_WINDOW.least)});
          stK = stIn + (stK - stIn) * stE * stE * (3.0 - 2.0 * stE);
        }
        stCover = min(stCover, stK);
      }
    }
`;
export function seeThroughGlsl(fade, { bushes = true } = {}) {
  return `{
    float stD = length(vViewPosition);
    float stCover = 1.0;
    if (stD < ${f(fade.far)}) {
      float stT = clamp((stD - ${f(fade.near)}) / ${f(fade.far - fade.near)}, 0.0, 1.0);
      stCover = ${f(fade.least)} + ${f(1 - fade.least)} * stT * stT * (3.0 - 2.0 * stT);
    }
${bushes ? BUSH_GLSL : ""}    if (stCover < 1.0) {
      const float stBayer[16] = float[16](${BAYER.map(f).join(", ")});
      ivec2 stP = ivec2(gl_FragCoord.xy) & 3;
      if (stCover <= (stBayer[stP.y * 4 + stP.x] + 0.5) / 16.0) discard;
    }
  }`;
}

// The uniform's value for a bushClear result (null: off).
export function bushUniform(fade, least = BUSH_CLEAR.least) {
  return fade ? [fade.near, fade.far, fade.top, least] : [0, 0, 0, 1];
}

// The window's uniform: the ball's middle (world) and the window's
// half-width (windowRadius), or all 0 - no window - with no bushes clear.
export function ballUniform(fade, ball, cam) {
  if (!fade || !ball || !cam) return [0, 0, 0, 0];
  return [ball.x, ball.y, ball.z, windowRadius(Math.hypot(ball.x - cam.x, ball.y - cam.y, ball.z - cam.z))];
}
