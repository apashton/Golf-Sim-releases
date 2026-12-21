// Last One Holing: a made-up golfer's shots on a hole (docs/LAST-ONE-HOLING-
// PLAN.md, *Drawing everyone's shots*), so the field can be seen playing it
// and one of them watched: from the tee, as many strokes as their score
// says, each nearer the hole, the last one in. Where each lands and when,
// from the round's seed, the same on every PC. Pure: the page lifts each
// onto the ground and draws it (course/crowd.js).

import { pointAt } from "./course.mjs";
import { bell, FIRST, ROLL_IN } from "./knockout.mjs";
import { clamp } from "./mathutil.mjs";

// When the first shot comes and how soon the last putt drops: in
// sim/knockout.mjs, which the relay copies (the referee reads them).
export { FIRST, ROLL_IN };

// How far a golfer of this handicap drives, in metres (a scratch player's
// about 250 yards, 36's about 180).
export const driveFor = (hcp) => clamp(229 - 1.8 * (hcp ?? 14), 150, 240);

// How many putts a hole of this many strokes ends with.
function puttsFor(gross, rand) {
  if (gross <= 1) return 0;
  if (gross === 2) return 1;
  const r = rand();
  return Math.min(gross - 1, r < 0.18 ? 1 : r < 0.86 ? 2 : 3);
}

// A made-up golfer's strokes on a hole: [{ k (the stroke, 1 the first), from,
// to ([x, z] on the hole), t0 (struck), t1 (at rest), air (a full shot or a
// chip; false: a putt), apex (metres up at its highest) }].
//   gross   their strokes (the hole's score, gross)
//   hcp     their handicap (how far they drive, how wide they go)
//   path    the hole's line, tee to green (sim/course.mjs makePath)
//   tee     where they tee off; pin: the cup [x, z]
//   opens   when the hole opened (seconds); first: seconds from then to
//           their first stroke; each: their seconds a stroke after it
//   rand    their randomness for this hole
export function madeUpShots({ gross, hcp = 14, path, tee, pin, opens = 0, first = FIRST.least, each = 26, rand }) {
  const putts = puttsFor(gross, rand);
  const full = gross - putts;
  const toPin = Math.hypot(pin[0] - tee[0], pin[1] - tee[1]);
  const length = Math.max(path?.length ?? toPin, toPin);
  // Where on the green the last full shot finishes: further out with more putts.
  const out = gross === 1 ? 0 : [0, 1 + rand() * 3, 4 + rand() * 7, 8 + rand() * 8][putts];
  const turn = rand() * Math.PI * 2;
  const onGreen = [pin[0] + Math.cos(turn) * out, pin[1] + Math.sin(turn) * out];
  // The full shots' landings along the hole's line: the drive first (a long
  // hole's), the rest sharing what's left, each off the line by their spread.
  const spots = [];
  const drive = driveFor(hcp);
  let s = 0;
  for (let k = 1; k < full; k++) {
    const left = length - s;
    const go = k === 1 && left > drive + 40 ? drive * (0.9 + rand() * 0.15) : left / (full - k + 1);
    s = Math.min(length - 25, s + go);
    const at = path ? pointAt(path, s) : { p: [tee[0] + ((pin[0] - tee[0]) * s) / length, tee[1] + ((pin[1] - tee[1]) * s) / length], dir: [(pin[0] - tee[0]) / length, (pin[1] - tee[1]) / length] };
    const off = bell(rand) * (4 + 0.45 * hcp) * (go / 200 + 0.3);
    spots.push([at.p[0] - at.dir[1] * off, at.p[1] + at.dir[0] * off]);
  }
  spots.push(onGreen);
  // The putts: each nearer, the last one in.
  for (let k = 1; k < putts; k++) {
    const left = Math.hypot(spots.at(-1)[0] - pin[0], spots.at(-1)[1] - pin[1]);
    const r = k === putts - 1 ? 0.3 + rand() * 0.9 : left * 0.25;
    const a = rand() * Math.PI * 2;
    spots.push([pin[0] + Math.cos(a) * r, pin[1] + Math.sin(a) * r]);
  }
  if (putts) spots.push([pin[0], pin[1]]);
  const shots = [];
  let from = tee;
  spots.forEach((to, i) => {
    const far = Math.hypot(to[0] - from[0], to[1] - from[1]);
    const air = i < full;
    const t0 = opens + first + i * each;
    // In the air about 6 s for a long one, then its run; a putt rolls.
    const t1 = t0 + (air ? 2 + Math.min(far, 240) / 42 + 1.5 : 1.5 + Math.min(far, 15) / 5);
    const apex = air ? (far < 50 ? clamp(far * 0.18, 1.5, 8) : clamp(far * 0.13, 6, 32)) : 0;
    shots.push({ k: i + 1, from, to, t0, t1: Math.min(t1, i === spots.length - 1 ? t0 + ROLL_IN : opens + first + (i + 1) * each), air, apex });
    from = to;
  });
  return shots;
}

// Where the ball is at time t: { at: [x, z], lift (metres over the ground,
// along a flight), flying, shot (the stroke it's on or last played, 0 before
// the first), holed }.
export function ballAt(shots, t) {
  let last = null;
  for (const s of shots) {
    if (t < s.t0) break;
    if (t < s.t1) {
      const f = (t - s.t0) / (s.t1 - s.t0);
      // A flight's carry is its first three quarters; then it runs on the ground.
      const carry = s.air ? Math.min(1, f / 0.75) : 1;
      const along = s.air ? (f < 0.75 ? 0.92 * carry : 0.92 + 0.08 * ((f - 0.75) / 0.25)) : 1 - (1 - f) * (1 - f);
      const at = [s.from[0] + (s.to[0] - s.from[0]) * along, s.from[1] + (s.to[1] - s.from[1]) * along];
      return { at, lift: s.air && f < 0.75 ? 4 * s.apex * carry * (1 - carry) : 0, flying: true, shot: s.k, holed: false };
    }
    last = s;
  }
  if (!last) return { at: shots[0]?.from ?? [0, 0], lift: 0, flying: false, shot: 0, holed: false };
  const holed = last === shots.at(-1);
  return { at: last.to, lift: 0, flying: false, shot: last.k, holed };
}

// A flight's points for drawing: n + 1 of them, each { at, lift, f (its
// share of the way, for when the ball's there) }, along the carry and the
// run as ballAt has it.
export function flightPoints(s, n = 24) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const f = i / n;
    const b = ballAt([s], s.t0 + f * (s.t1 - s.t0) - (i === n ? 1e-6 : 0));
    return { at: b.at, lift: b.lift, f };
  });
}

// Watching someone between their shots (course/knockout.js stepKnockout):
// the camera drifts slowly so the picture isn't a still - turned a little
// either way round behind the ball (radians), a little further back or
// nearer, a little higher or lower - each a slow swing of its own, at t
// (seconds), so they never line up into a loop you'd notice.
export const WATCH_DRIFT = { turn: 0.35, back: 0.18, up: 0.25 };
export function watchDrift(t) {
  return {
    turn: WATCH_DRIFT.turn * Math.sin(t * 0.21),
    back: 1 + WATCH_DRIFT.back * Math.sin(t * 0.13 + 1.1),
    up: 1 + WATCH_DRIFT.up * Math.sin(t * 0.17 + 2.3),
  };
}
