// The loading sign under the frame rate (fps.js): while the quiet moments'
// work (sim/idlework.mjs) is given a still frame's time at the frame's own
// cost - the next hole built while you stand over the ball, the scorecard,
// the cart ride - the frame rate dips by the game's choice, to about 30 at
// address (STILL_RAMP), never in a flight. The owner, 18 December 2026,
// seeing it drop to 30 and climb back: "might be good to have a loading
// symbol just above or below the FPS counter so users can understand the
// drop in FPS". Pure: what it says, from which job was given the time, and
// for how long after (HOLD) so it doesn't flicker between frames.

// How long (ms) the sign stays after the last frame that gave the work its
// time: a still frame gives it most frames, not every one.
export const HOLD = 1200;

// A spinner, a quarter turn each time the readout's redrawn (a few times a
// second: fps.js REDRAW_MS) - turned by the text, not an animation, so it
// costs the page nothing it doesn't draw already.
export const SPIN = ["◐", "◓", "◑", "◒"];

// What each job of the quiet work is, in a player's words (its id: the
// queue's, IdleQueue.add). Anything not listed is "Loading ahead".
const WORDS = [
  [/^(next-hole|idle-hole)$/, "Loading the next hole"],
  [/^(green-ahead|green-samples)$/, "Loading the green"],
  [/^(stand-|hole-grass)/, "Getting the next shot ready"],
  [/^bake-first$/, "Getting the other courses ready"],
  [/^(later-modes|other-modes)$/, "Loading the other modes"],
];

export function loadingWords(id) {
  const s = String(id ?? "");
  for (const [re, words] of WORDS) if (re.test(s)) return words;
  return "Loading ahead";
}

export class LoadingSign {
  constructor() {
    this.at = -Infinity;
    this.words = "";
    this.turn = 0;
  }

  // Each drawn frame: given, whether the quiet work was given this frame's
  // time at its own cost (sim/idlework.mjs givenAtCost); id, the job that
  // last ran a step.
  frame(time, { given = false, id = null } = {}) {
    if (!given) return;
    this.at = time;
    this.words = loadingWords(id);
  }

  // Whether it shows at `time`.
  showing(time) {
    return time - this.at <= HOLD;
  }

  // Its line, a quarter turn on from the last ("" when it doesn't show).
  text(time) {
    if (!this.showing(time)) return "";
    this.turn = (this.turn + 1) % SPIN.length;
    return `${SPIN[this.turn]} ${this.words}`;
  }

  // Gone at once (the picture resting: nothing's dipping).
  clear() {
    this.at = -Infinity;
  }
}
