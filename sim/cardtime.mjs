// The graphics card's own time for a frame, by the part of a shot it was
// drawn in (docs/STEADY-FRAMES-PLAN.md, 1.0a): what says outright whether
// the card is at its limit. A frame's length is the page's work, the
// card's and whatever else the PC is doing; the frame-rate table and the
// long frames know only the first. A quarter of a flight's frames on the
// owner's PC took two of the screen's while the game's own work was a few
// milliseconds - "outside the game" - and nothing could say whether that
// was the card.
//
// Timed where the browser gives it (cardtimer.js: a WebGL 2 timer query
// round each frame's drawing, EXT_disjoint_timer_query_webgl2); a report
// says when it doesn't. Pure: given the times, it keeps them.

import { PARTS } from "./playphase.mjs";

// A 60 Hz screen's frame (ms): a card that takes longer can't keep up.
export const CARD_FRAME_MS = 1000 / 60;

export class CardTimes {
  constructor() {
    // Whether the browser gives the card's time: true, false, or null
    // until it's been asked (cardtimer.js).
    this.given = null;
    // Results the card said were spoilt (the GPU's clock disturbed: its
    // power state changed, another program took it) - not counted.
    this.spoilt = 0;
    this.rows = new Map();
  }

  // A frame drawn in `part` took the card `ms`.
  add(part, ms) {
    if (!Number.isFinite(ms) || ms < 0) return;
    const key = PARTS.includes(part) ? part : "other";
    let r = this.rows.get(key);
    if (!r) this.rows.set(key, (r = { part: key, frames: 0, ms: 0, over: 0, worst: 0 }));
    r.frames++;
    r.ms += ms;
    if (ms > CARD_FRAME_MS) r.over++;
    r.worst = Math.max(r.worst, ms);
  }

  // For a report: { given, spoilt, parts: [{ part, frames, ms (the
  // average), over (frames over CARD_FRAME_MS), worst }] } in PARTS order.
  report() {
    const r1 = (v) => Math.round(v * 10) / 10;
    const at = (p) => (PARTS.indexOf(p) < 0 ? PARTS.length : PARTS.indexOf(p));
    return {
      given: this.given,
      spoilt: this.spoilt,
      parts: [...this.rows.values()].sort((a, b) => at(a.part) - at(b.part)).map((r) => ({ part: r.part, frames: r.frames, ms: r1(r.ms / r.frames), over: r.over, worst: r1(r.worst) })),
    };
  }
}
