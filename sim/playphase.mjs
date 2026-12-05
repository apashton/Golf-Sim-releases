// Which part of a shot a frame belongs to (docs/STEADY-FRAMES-PLAN.md, 1.0):
// the one place that says, for the frame lengths kept by part
// (sim/framerate.mjs PartBands), the long frames (sim/longframes.mjs) and
// what a flight made (sim/flightlog.mjs). A stutter as the ball is struck
// and one while the next hole loads are different faults; until this, a
// frame was only known by its view ("course flight"), and nothing told the
// strike from the air, or the pause after from the next shot set up.
//
// The mode tells it as each part begins (course.js, range.js: tellPhase);
// the frame loop asks which it is each frame (app.js), with what the mode
// is showing now - a card to load behind, the cart, a flyover - which lie
// over whatever was last told. A mode that says nothing is at address.
// Pure: given the clock, it keeps and answers.

import { START } from "./preflight.mjs";

// The parts, in the order a report lists them:
//   address  stood over the ball: nothing moving
//   strike   the shot arriving to the end of its first moments
//            (sim/preflight.mjs START.seconds)
//   air      the ball in the air
//   ground   bouncing and rolling (a putt: all of it, after its strike)
//   after    the pause once it's stopped, to see where it finished
//   setup    the next shot set up (course.js newPosition), and the half
//            second after - and in any case the first frame begun after
//            it was told, however long the set-up took: that frame's
//            length is the set-up's (docs/STEADY-FRAMES-PLAN.md, 1.0a)
//   between  nothing to play: the hole's card, the cart, a flyover or a
//            look down the hole, a celebration
//   loading  a hole being built behind a card or the still
export const PARTS = ["address", "strike", "air", "ground", "after", "setup", "between", "loading"];
// The parts a flight is made of: the strike to the stop.
export const FLIGHT_PARTS = ["strike", "air", "ground"];
export const inFlight = (part) => FLIGHT_PARTS.includes(part);

// How long the strike and the set-up last (ms) once told.
export const STRIKE_MS = START.seconds * 1000;
export const SETUP_MS = 500;
// The longest the set-up waits for its frame (ms): no set-up takes this
// long (the owner's slowest, 938 ms) - past it no frame has begun because
// none is being drawn (the picture covered: the video's designer, a hole's
// still), and it's at address by the clock.
export const SETUP_HOLD_MS = 5000;

// The parts in words, for a report.
export const PART_WORDS = {
  address: "At address",
  strike: "The strike",
  air: "In the air",
  ground: "Bouncing and rolling",
  after: "The pause after",
  setup: "The next shot set up",
  between: "Between holes",
  loading: "Loading a hole",
};

export class PlayPhase {
  constructor({ strikeMs = STRIKE_MS, setupMs = SETUP_MS, setupHoldMs = SETUP_HOLD_MS } = {}) {
    Object.assign(this, { strikeMs, setupMs, setupHoldMs });
    this.reset();
  }

  reset() {
    this.told = "address";
    this.since = 0;
    // (A flight's ball come down: told while the strike's still on.)
    this.down = false;
    // (Frames told as they begin - the frame loop does - and one begun
    // since the set-up was told: begun.)
    this.framing = false;
    this.framed = false;
  }

  // A part beginning, at `now` (ms): "strike" (a shot on its way), "ground"
  // (its ball come down), "after" (stopped), "setup" (the next one set up),
  // "address" (nothing going on: a round started or left, another mode).
  // "air" follows a strike by itself; "between" and "loading" are what's
  // on show (at), not told.
  tell(part, now) {
    if (!PARTS.includes(part) || part === "air" || part === "between" || part === "loading") return;
    if (part === "ground") {
      // (Only a flight's ball comes down.)
      if (this.told === "strike") this.down = true;
      return;
    }
    this.told = part;
    this.since = Number.isFinite(now) ? now : 0;
    this.down = false;
    this.framed = false;
  }

  // A frame begun at `now` (the frame loop's, each drawn frame, once its
  // part's been asked): the first begun after a set-up was told carries
  // the set-up's length - a frame's length runs from the frame before it
  // began, and the set-up was done in that one (or between the two) - so
  // until one has, it's still the set-up's (at). A set-up of 938 ms was
  // counted to "at address" while SETUP_MS was a clock alone. (Never told
  // of frames, the set-up is the clock's alone: nothing to go by.)
  begun(now) {
    this.framing = true;
    if (this.told === "setup" && Number.isFinite(now) && now > this.since) this.framed = true;
  }

  // The part a frame at `now` belongs to, with what's on show:
  //   loading  a hole being built behind a card or the still
  //   between  the hole's card, the cart, a flyover, a celebration
  //   flying   whether a ball is on its way - false ends a flight nothing
  //            said had stopped (a round left mid-shot); leave it out
  //            where it isn't known
  at(now, { loading = false, between = false, flying = null } = {}) {
    if (loading) return "loading";
    if (this.told === "strike") {
      if (flying === false) return between ? "between" : "address";
      if (now - this.since < this.strikeMs) return "strike";
      return this.down ? "ground" : "air";
    }
    if (between) return "between";
    if (this.told === "setup") {
      const since = now - this.since;
      return since < this.setupMs || (this.framing && !this.framed && since < this.setupHoldMs) ? "setup" : "address";
    }
    return this.told;
  }
}

// The game's own: told from wherever a part begins, asked by the frame loop.
export const playPhase = new PlayPhase();
const clock = () => (typeof performance !== "undefined" ? performance.now() : Date.now());
export function tellPhase(part, now = clock()) {
  playPhase.tell(part, now);
}
