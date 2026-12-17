// The quiet moments' steps (sim/idlework.mjs) by the part of a shot they
// ran in and whether a recording was being made (docs/STEADY-FRAMES-
// PLAN.md, 1.0a): 1.9's before and after. The owner records often, and a
// picture being recorded never rests - so where the next hole gets built,
// if at all, while a recording is made is what 1.9 changes. Pure: told
// each frame's steps, it keeps them.
//
// And those run in still frames (sim/stillpicture.mjs stillFrame, 1.9a): a
// frame drawn with nothing moving is given more of the work, at the cost of
// a dip - so each such frame's own length is kept too, known as the next
// one begins: how many ran over 33 ms (a frame a recording at 30 a second
// would lose), and the longest.

import { PARTS } from "./playphase.mjs";
import { BAND_SLACK } from "./framerate.mjs";

// A still frame over this (ms) is a dip (frames come at 16.7, 33.3, 50 ...:
// 33.4 is one missed, not over - sim/framerate.mjs BAND_SLACK).
export const STILL_DIP_MS = 33;
// A gap this long (ms) to the next frame isn't the frame's length (the
// window hidden, the page held by something else): not counted.
const STILL_GAP_MS = 1000;

export class QuietParts {
  constructor() {
    this.rows = new Map();
    // Still frames' runs, not recording and recording; the one whose
    // frame's length is still to come.
    this.stills = [null, null];
    this.pending = null;
  }

  // A frame's run of the quiet moments' work: `steps` of it in `part`,
  // recording or not, taking `ms`.
  add(part, recording, steps, ms = 0) {
    if (!(steps > 0)) return;
    const p = PARTS.includes(part) ? part : "other";
    const key = `${p}|${recording ? 1 : 0}`;
    let r = this.rows.get(key);
    if (!r) this.rows.set(key, (r = { part: p, recording: !!recording, runs: 0, steps: 0, ms: 0 }));
    r.runs++;
    r.steps += steps;
    r.ms += Math.max(0, Number(ms) || 0);
  }

  // A still frame's run: `steps` taking `ms`, recording or not, in the
  // frame that began at `at` (the frame loop's time, ms).
  addStill(recording, steps, ms = 0, at = null) {
    if (!(steps > 0)) return;
    const i = recording ? 1 : 0;
    const r = (this.stills[i] ??= { recording: !!recording, runs: 0, steps: 0, ms: 0, over33: 0, worst: 0 });
    r.runs++;
    r.steps += steps;
    r.ms += Math.max(0, Number(ms) || 0);
    this.pending = Number.isFinite(at) ? { row: r, at } : null;
  }

  // A frame begins at `time`: the frame before, if it ran steps as a still
  // one, took from its own beginning to now.
  frameAt(time) {
    const p = this.pending;
    if (!p) return;
    this.pending = null;
    const ms = time - p.at;
    if (!(ms > 0) || ms > STILL_GAP_MS) return;
    if (ms > STILL_DIP_MS + BAND_SLACK) p.row.over33++;
    p.row.worst = Math.max(p.row.worst, ms);
  }

  // For a report: [{ part, recording, runs (frames with any), steps, ms }]
  // in PARTS order, not recording first.
  report() {
    const at = (p) => (PARTS.indexOf(p) < 0 ? PARTS.length : PARTS.indexOf(p));
    return [...this.rows.values()].sort((a, b) => a.recording - b.recording || at(a.part) - at(b.part)).map((r) => ({ ...r, ms: Math.round(r.ms) }));
  }

  // For a report, the still frames' runs: [{ recording, runs (frames with
  // any), steps, ms, over33 (of those frames, over 33 ms), worst (the
  // longest, ms) }], not recording first; [] for none.
  stillReport() {
    return this.stills.filter(Boolean).map((r) => ({ ...r, ms: Math.round(r.ms), worst: Math.round(r.worst) }));
  }
}

// "in still frames 340 in 120 frames (700 ms), 3 of those frames over 33 ms
// (41 at most)" for each of a report's still rows - not recording, then
// "while a recording was made: ..." - or "" for none.
export function stillWords(rows) {
  const list = (Array.isArray(rows) ? rows : []).filter((r) => r && Number(r.steps) > 0);
  if (!list.length) return "";
  const n = (v) => String(Math.round(Number(v) || 0));
  const words = (r) => `${n(r.steps)} in ${n(r.runs)} frames (${n(r.ms)} ms), ${n(r.over33)} of those frames over ${STILL_DIP_MS} ms (${n(r.worst)} at most)`;
  const off = list.find((r) => !r.recording);
  const on = list.find((r) => r.recording);
  return [off ? words(off) : "", on ? `while a recording was made: ${words(on)}` : ""].filter(Boolean).join("; ");
}
