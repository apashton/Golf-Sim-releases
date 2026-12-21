// Where the recording's picture's time goes in a recorded flight (docs/
// STEADY-FRAMES-PLAN.md, 1.9b). A flight not recorded ran at 69.8 frames a
// second on the owner's PC and a recorded one at 52.6 (report #750): the
// recording's picture is laid out after the game's is drawn, in the same
// task, 1 - 10 ms at a time - and nothing said which of its parts cost. So
// in a recorded flight each part of the layout is timed from outside
// (compositor.js timeFlight, sim/calltimer.mjs): the game's picture copied
// in and shrunk, the cameras, the words and tiles, the flight's path, the
// game's cards, and the frame handed to the encoder. What's left of a
// layout's time is the rest of it (the boxes, plates and frames, a change
// of scene). Pure: told each flight's figures, it keeps them.
//
// The page's clock sees only the page's part. A copy or a shrink the
// graphics card does later, and the encoder's own work on the card or the
// other cores, aren't in these: the flight test's switches (compositor.js
// testHooks) say what those are worth.

// The compositor's methods timed, and the part each is.
// (keepGame: the copy of the game's picture kept to hold if it's lost.)
// What was "the rest of the layout" (3.27 ms a picture on the owner's PC,
// 1.94 of it the rest: report #766) named since (build 6, 1.9b's remedy
// (a)): the boxes worked out - where each layer's box goes, its sets and
// seams (boxesOf); the words' sizes worked out - a set of stat boxes all
// one size, a scene's plates' words near one (statFits, lineFits); the
// game's words fetched (info, overlays: four times a second, and its
// cards and banner each picture); a change of scene and the game's
// video's words (drawTransition, drawReelWords). What's left is the plates,
// frames and lines between boxes, and the black under it all.
export const REC_PARTS = { drawGamePicture: "game", keepGame: "game", drawCamera: "cameras", drawWords: "words", drawFlight: "flight", drawCards: "cards", handOver: "handed", boxesOf: "boxes", statFits: "fits", lineFits: "fits", info: "fetched", overlays: "fetched", drawTransition: "scene", drawReelWords: "scene" };
// In a report's words, and the order they're said in when equal.
export const REC_PART_WORDS = {
  game: "the game's picture copied in",
  cameras: "the cameras",
  words: "the words and tiles",
  flight: "the flight's path",
  cards: "the game's cards",
  handed: "the frame handed to the encoder",
  boxes: "the boxes worked out",
  fits: "the words' sizes worked out",
  fetched: "the game's words fetched",
  scene: "a change of scene",
  other: "the plates and frames",
};
const ORDER = Object.keys(REC_PART_WORDS);

const n0 = (v) => (Number.isFinite(Number(v)) ? Math.max(0, Number(v)) : 0);

export class RecLayout {
  constructor() {
    this.flights = 0;
    this.frames = 0;
    this.ms = 0;
    this.worst = 0;
    this.parts = {};
  }

  // A recorded flight's: how many of the recording's pictures were laid out
  // in it, their time in all (ms) and the longest, and the time by part
  // ({ part: ms } - a part not named in REC_PART_WORDS is left out, as
  // calltimer's own "rest" is: that's the whole flight's).
  add({ frames = 0, ms = 0, worst = 0, parts = {} } = {}) {
    if (!(frames > 0)) return;
    this.flights++;
    this.frames += frames;
    this.ms += n0(ms);
    this.worst = Math.max(this.worst, n0(worst));
    let timed = 0;
    for (const [part, t] of Object.entries(parts ?? {})) {
      if (part === "other" || !(part in REC_PART_WORDS)) continue;
      this.parts[part] = (this.parts[part] ?? 0) + n0(t);
      timed += n0(t);
    }
    this.parts.other = (this.parts.other ?? 0) + Math.max(0, n0(ms) - timed);
  }

  // For a report: { flights, frames (pictures laid out in them), ms (one's
  // time on average), worst (the longest), parts: [[part, ms a picture]] -
  // the dearest first, those of a hundredth of a millisecond and over } -
  // or null with none.
  report() {
    if (!this.frames) return null;
    const r2 = (v) => Math.round(v * 100) / 100;
    const parts = ORDER.map((p) => [p, r2((this.parts[p] ?? 0) / this.frames)])
      .filter(([, ms]) => ms >= 0.01)
      .sort((a, b) => b[1] - a[1]);
    return { flights: this.flights, frames: this.frames, ms: r2(this.ms / this.frames), worst: r2(this.worst), parts };
  }
}

// "412 pictures laid out in 8 flights, 4.20 ms each on average (11.3 at
// most): the game's picture copied in 2.10, the words and tiles 0.90 ..."
// from a report's figures, or "" for none.
export function recLayoutWords(r) {
  if (!r || typeof r !== "object" || !(Number(r.frames) > 0)) return "";
  const f2 = (v) => n0(v).toFixed(2);
  const parts = (Array.isArray(r.parts) ? r.parts : []).filter((p) => Array.isArray(p) && p[0] in REC_PART_WORDS).map(([p, ms]) => `${REC_PART_WORDS[p]} ${f2(ms)}`);
  return `${Math.round(n0(r.frames))} pictures laid out in ${Math.round(n0(r.flights))} ${Math.round(n0(r.flights)) === 1 ? "flight" : "flights"}, ${f2(r.ms)} ms each on average (${n0(r.worst).toFixed(1)} at most)${parts.length ? `: ${parts.join(", ")}` : ""}`;
}

// What the browser says of encoding the recording (navigator
// .mediaCapabilities.encodingInfo, type "record"), in words: whether the
// graphics card can do it (powerEfficient) - then the encoder's work is the
// card's - or it falls to the processor's cores. "" when it wasn't asked,
// or the browser wouldn't say (its answer an error: videorec.js askEncoder
// keeps it as `error`).
export function encoderWords(e) {
  if (!e || typeof e !== "object" || e.error) return "";
  if (e.supported === false) return "the browser says it can't encode this format at this size";
  return e.powerEfficient ? `encoded on the graphics card, as the browser says${e.smooth === false ? " (not smoothly at this size and rate)" : ""}` : `not encoded on the graphics card, as the browser says: the processor's cores encode it${e.smooth === false ? " (not smoothly at this size and rate)" : ""}`;
}

// The game's own work in a flight's frame, part by part, recorded and not
// (the plan's 1.9b, added after report #755: 12 - 17 ms in a recorded
// flight's first frames against 8 - 11 not recorded - a 60 Hz frame missed
// on that alone, before the card's drawn anything). Every frame from the
// strike to the stop: the update's parts as the main loop laps them
// (sim/frameparts.mjs: the play, the sound, the scenery, the trees, the
// shadow check, the frame rate, the recording's picture ...) and the
// picture's drawing (the page's part of it: handing the frame to the card).
export const OWN_WORDS = {
  play: "the play",
  sound: "the sound",
  idle: "the quiet moments' work",
  scenery: "the scenery's motion",
  trees: "trees near and far",
  shadows: "the shadow check",
  draw: "the picture's drawing",
  rate: "the frame rate",
  recording: "the recording's picture",
  tape: "the shot's highlight video",
  other: "the rest of the update",
};

export class FlightOwn {
  constructor() {
    this.rows = [null, null];
  }

  // A flight's frame: its parts ({ part: ms }) and its drawing (ms), with
  // a recording being made or not.
  add(recording, parts, draw = 0) {
    const r = (this.rows[recording ? 1 : 0] ??= { recording: !!recording, frames: 0, ms: 0, parts: {} });
    r.frames++;
    for (const [part, t] of [...Object.entries(parts ?? {}), ["draw", draw]]) {
      r.parts[part] = (r.parts[part] ?? 0) + n0(t);
      r.ms += n0(t);
    }
  }

  // For a report: [{ recording, frames, ms (a frame's own work, on
  // average), parts: [[part, ms a frame]] - the dearest first, those of a
  // hundredth of a millisecond and over }], not recorded first; [] for none.
  report() {
    const r2 = (v) => Math.round(v * 100) / 100;
    return this.rows.filter(Boolean).map((r) => ({
      recording: r.recording,
      frames: r.frames,
      ms: r2(r.ms / r.frames),
      parts: Object.entries(r.parts)
        .map(([p, t]) => [p, r2(t / r.frames)])
        .filter(([, t]) => t >= 0.01)
        .sort((a, b) => b[1] - a[1]),
    }));
  }
}

// "not recorded (2,682 frames) 9.80 ms - the picture's drawing 4.10, the
// play 2.20 ...; recorded (2,177 frames) 14.90 ms - ..." from a report's
// rows, or "" for none.
export function flightOwnWords(rows) {
  const list = (Array.isArray(rows) ? rows : []).filter((r) => r && Number(r.frames) > 0);
  if (!list.length) return "";
  const f2 = (v) => n0(v).toFixed(2);
  const one = (r) => {
    const parts = (Array.isArray(r.parts) ? r.parts : []).filter((p) => Array.isArray(p)).map(([p, t]) => `${OWN_WORDS[p] ?? p} ${f2(t)}`);
    return `${r.recording ? "recorded" : "not recorded"} (${Math.round(n0(r.frames))} frames) ${f2(r.ms)} ms${parts.length ? ` - ${parts.join(", ")}` : ""}`;
  };
  return list.map(one).join("; ");
}
