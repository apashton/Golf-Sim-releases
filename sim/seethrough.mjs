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
export const BUSH_CLEAR = { least: 0.35, ease: 1.5, ahead: 4, pad: 0.4, lift: 0.3, reach: 12 };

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

// The share of a pixel's of a bush drawn (0 - 1), `d` metres from the
// camera at height `y`, with the bushes clear as bushClear says (null: all).
export function bushCover(d, y, fade, least = BUSH_CLEAR.least) {
  if (!fade || y >= fade.top) return 1;
  return seeThrough(d, { near: fade.near, far: fade.far, least });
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
        stCover = min(stCover, stBush.w + (1.0 - stBush.w) * stB * stB * (3.0 - 2.0 * stB));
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
