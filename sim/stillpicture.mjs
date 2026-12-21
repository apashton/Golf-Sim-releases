// Not drawing the picture while nothing moves (the owner: "stop redrawing
// while nothing moves"): between shots, with the camera still, the same
// picture would be drawn sixty times a second for nothing, keeping the
// graphics card hot and its fans loud. Once nothing has moved for
// STILL.after the picture rests: the last one stays on the screen, the
// scenery's own motion (the flag, the trees in the wind, the water, the
// clouds, the birds) stops with it, and nothing is drawn but a check once a
// second (STILL.check), in case something changed that wasn't seen. It
// starts again the moment anything moves - a shot, the camera, a ball, a
// key or a click - and the scenery carries on from where it stopped.
//
// What counts as moving is the game's (app.js): a ball in the air or
// rolling, the camera, a flyover or a look down the hole, a celebration, a
// friend's shot flying in, the green-reading grid's markers (their speed
// and direction are the read), rain falling, a recording or the game's video.
// Pure: it's told each frame what's going on and says whether to draw.
//
// What kept it drawing is kept too, by the time each thing held it (the
// owner's PC, 16 - 21 November 2026: every report said "resting 0% of the
// time" - 268,294 frames in 76 minutes - and nothing said why): the game
// names what's moving (app.js movingWhy), a wake says what woke it, and a
// report carries the most of them (awakeWords).

// Still this long (ms) before the picture rests; while resting, one check
// this often (ms).
export const STILL = { after: 1000, check: 800 };
// The camera counts as still when nothing in its view (its matrices)
// changes by more than this - an easing camera creeps on for ever by
// amounts nobody could see.
export const VIEW_EPS = 1e-4;
// A gap between frames longer than this (ms) isn't time kept drawing (the
// window hidden, the page held): not counted for what kept it awake.
export const AWAKE_GAP = 250;
// What's said when the game didn't say.
export const AWAKE = { moving: "something moving", camera: "the camera moving", woken: "a key, a click or a control" };

// What the recording's picture is in use for (compositor.js users), in
// words. Only a recording being made keeps the game's picture drawing
// (docs/STEADY-FRAMES-PLAN.md 1.8a): a Game screen box showing the
// recording's picture, the game window's copy of it and the Recording
// panel's preview did too - "0% of the time" resting on the owner's PC, so
// nothing of the next hole was built while a hole was played - and now the
// game rests under them as it would without them, the recording's picture
// laid out again from the game's last picture kept (compositor.js
// restFrame, keepPicture).
// (RESTS_UNDER: those that no longer keep it drawing.)
export const RESTS_UNDER = ["mirror", "monitor", "preview"];
// The game's last picture is kept for them in the frames drawn this close
// (ms) to a rest (untilRest) - and on a resting check: the last frame before
// a rest isn't known as it's drawn (something may move in the next), only
// that it's within the last STILL.after of quiet.
export const REST_COPY_MS = 300;
export const RECORDING_USES = [
  ["record", "a recording being made"],
  ["mirror", "a Game screen box showing the recording's picture"],
  ["monitor", "the recording's picture shown on the game window"],
  ["preview", "the Recording panel's preview"],
];
export function recordingWhy(users) {
  const has = new Set(users ?? []);
  return RECORDING_USES.find(([k]) => has.has(k))?.[1] ?? "the recording's picture in use";
}

// "kept drawing by a recording being made 96%, the camera moving 3%": the
// most of what a report's still facts hold (awake: [[what, share of the
// time]]), or "" for none.
export function awakeWords(awake, most = 3) {
  const list = (Array.isArray(awake) ? awake : []).filter((a) => Array.isArray(a) && a[0] && a[1] > 0).slice(0, most);
  if (!list.length) return "";
  return `kept drawing by ${list.map(([what, share]) => `${what} ${Math.round(share * 100)}%`).join(", ")}`;
}

// Whether two views differ: arrays of numbers (the camera's matrices), or
// either missing.
export function viewChanged(a, b, eps = VIEW_EPS) {
  if (!a || !b || a.length !== b.length) return true;
  for (let i = 0; i < a.length; i++) {
    const d = Math.abs(a[i] - b[i]);
    if (!(d <= eps * Math.max(1, Math.abs(b[i])))) return true;
  }
  return false;
}

// A still frame (docs/STEADY-FRAMES-PLAN.md 1.9a; the owner, 1 December
// 2026: "We can afford dips when the player is taking a shot. The position
// is static. And FPS doesn't matter as much, but FPS during ball flight
// /movement is really key."): a frame that's drawn with nothing in it
// moving - the ball at rest, the camera where it was the frame before - and
// kept drawing only by something that isn't the ball or the camera: a
// recording being made, rain falling, the green's grid (app.js whyMoving's
// standing reasons). Such a frame may dip - the quiet moments' work is given
// more of it (sim/idlework.mjs IDLE.still, SHORT.still) - where a frame from
// the strike to the stop, or with the camera on a move, may not.
//   drawn      the frame's drawn (not resting, not a resting check)
//   busy       something that must stay smooth is under way (app.js
//              mustStaySmooth: a ball in the air or rolling, a flyover, a
//              swing begun on the pad)
//   cut        the camera cut, or a new scene; resized: the picture's size
//              changed this frame
//   why        what keeps the picture drawing, in words (app.js movingWhy),
//              or null for nothing - then it isn't one of these: it's about
//              to rest, and has the rest's time coming
//   other      what's moving but for the standing reasons (app.js
//              whyMoving with them left out), or null: the moment after a
//              shot, sand or water flying, the chipping green's advice, a
//              mode's own game - any of them and a hold would show
//   viewMoved  the camera's view isn't the frame before's (StillPicture's
//              viewMoved: the player turning the aim is the camera moving)
export function stillFrame({ drawn = false, busy = false, cut = false, resized = false, why = null, other = null, viewMoved = true } = {}) {
  if (!drawn || busy || cut || resized || viewMoved) return false;
  return why != null && other == null;
}

export class StillPicture {
  constructor({ after = STILL.after, check = STILL.check } = {}) {
    Object.assign(this, { after, check });
    // Drawing until this time (ms) at least: anything moving keeps it on.
    this.awakeUntil = -Infinity;
    this.lastView = null;
    // Whether the last frame's view differed from the one drawn before it
    // (for stillFrame).
    this.viewMoved = true;
    this.lastDraw = -Infinity;
    // Resting now (not drawing but for the checks).
    this.resting = false;
    // Rest spells so far, and their time (ms), for a report.
    this.spells = 0;
    this.restedMs = 0;
    this.restSince = null;
    // What kept it drawing: what -> ms, and what holds it now (the last
    // thing that moved or woke it, through the `after` that follows).
    this.awake = new Map();
    this.heldBy = null;
    this.lastFrame = null;
  }

  // Something happened (a key, a click, a shot coming in): draw for at
  // least `after` from now. why: what it was, in words, for a report.
  wake(now, why = null) {
    this.awakeUntil = Math.max(this.awakeUntil, now + this.after);
    this.heldBy = typeof why === "string" && why ? why : AWAKE.woken;
  }

  // Each frame (now: ms): on, the setting ("Pause the picture while
  // nothing moves"); moving: anything moving this frame; view: the camera's
  // numbers. Returns { draw, woke, check }: draw - draw this frame; woke -
  // the first frame drawn after resting (its gap isn't a slow frame);
  // check - a resting frame drawn only to check (the scenery stays still).
  // why: what's moving, in words (for a report: what kept it drawing).
  frame(now, { on = true, moving = false, view = null, why = null } = {}) {
    const changed = viewChanged(view, this.lastView);
    this.viewMoved = changed;
    const dt = this.lastFrame === null ? 0 : now - this.lastFrame;
    this.lastFrame = now;
    if (!on || moving || changed) {
      this.awakeUntil = Math.max(this.awakeUntil, now + this.after);
      if (moving) this.heldBy = (typeof why === "string" && why) || AWAKE.moving;
      else if (changed) this.heldBy = AWAKE.camera;
    }
    if (now < this.awakeUntil) {
      // (With the setting off it's drawn whatever happens: nothing kept it.)
      if (on && dt > 0 && dt <= AWAKE_GAP) {
        const what = this.heldBy ?? AWAKE.camera;
        this.awake.set(what, (this.awake.get(what) ?? 0) + dt);
      }
      const woke = this.resting;
      if (woke) this.stopResting(now);
      this.lastView = view ? Array.from(view) : null;
      this.lastDraw = now;
      return { draw: true, woke, check: false };
    }
    if (!this.resting) {
      this.resting = true;
      this.spells++;
      this.restSince = now;
    }
    if (now - this.lastDraw >= this.check) {
      this.lastDraw = now;
      return { draw: true, woke: false, check: true };
    }
    return { draw: false, woke: false, check: false };
  }

  // How long (ms) until the picture rests if nothing moves meanwhile: 0
  // resting, Infinity with the setting off (it's drawn whatever happens).
  untilRest(now, { on = true } = {}) {
    if (!on) return Infinity;
    return this.resting ? 0 : Math.max(0, this.awakeUntil - now);
  }

  stopResting(now) {
    this.resting = false;
    if (this.restSince !== null) this.restedMs += Math.max(0, now - this.restSince);
    this.restSince = null;
  }

  // For a report: how many rest spells, the share of the time resting
  // since `since` (ms), and what kept it drawing the rest - awake: [[what,
  // share of the time]], the most first, those of half a percent and over.
  report(now, since = 0) {
    const resting = this.restedMs + (this.resting && this.restSince !== null ? now - this.restSince : 0);
    const span = Math.max(1, now - since);
    const awake = [...this.awake]
      .map(([what, ms]) => [what, Math.round((ms / span) * 1000) / 1000])
      .filter(([, share]) => share >= 0.005)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
    return { spells: this.spells, restingShare: Math.round((resting / span) * 1000) / 1000, resting: this.resting, awake };
  }
}

// The scenery's own clock (seconds): it runs while the picture is drawn
// and stops while it rests, so the flag and the water carry on from where
// they stopped. step(time, running): the animation loop's ms, and whether
// the scenery moves this frame.
export class SceneryClock {
  constructor() {
    this.ms = 0;
    this.last = null;
  }

  step(time, running = true) {
    const last = this.last;
    this.last = time;
    if (running && last !== null && Number.isFinite(time)) this.ms += Math.min(Math.max(0, time - last), 100);
    return this.ms / 1000;
  }

  get seconds() {
    return this.ms / 1000;
  }
}
