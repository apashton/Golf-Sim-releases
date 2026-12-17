// What a shot cost, from its arriving to its stopping
// (docs/STEADY-FRAMES-PLAN.md, 1.0): how long it waited before its first
// frame, and how much of that was working it out; the frames of its
// flight (how many, how many missed, the longest); what was made while the
// ball was on its way - shader programs, shapes and pictures sent to the
// graphics card, trees switched near and far, shadow maps drawn again, any
// of the quiet moments' work (there should be none) - and the page's
// memory at the strike and at the stop. And each shot set up: how long it
// took, and which part of it.
//
// A flight's frames are meant to carry the flight and nothing else; this
// is what says whether they do. Counters only: nothing here changes what's
// drawn or played. Told by the modes (course.js, range.js) and the frame
// loop (app.js); pure - given the clock and the facts, it keeps them.
//
// And (1.0a) what the first report with it couldn't say: the strike's
// wait in three - in the mode's onShot (working the shot out, and the
// rest of it), from there to the first frame beginning, and that frame -
// with whether the picture was resting when the shot came; each flight's
// first five frames named (their lengths, and what was in each); and its
// missed frames with the recording's picture drawn in the frame before
// and without. A set-up's parts are averaged over the set-ups each ran in.

import { inFlight } from "./playphase.mjs";
import { BAND_SLACK } from "./framerate.mjs";

// The latest flights and set-ups kept in full.
export const FLIGHTS_KEPT = 40;
export const SETUPS_KEPT = 40;
// The wait a strike is held to (ms): under the first 19 times in 20, never
// over the second (the plan's budget).
export const WAIT_MS = 50;
export const WAIT_MOST_MS = 100;
// A set-up's part is kept by name when it took this long (ms) - and only
// then counted as having run in that set-up (its average is over those):
// a call that found nothing to do (the green's shading, kept from the
// hole's first set-up on the green) isn't the part run.
export const SETUP_PART_MS = 0.5;
// A flight's first frames kept named, each with its length and what was
// in it: every shot in reports #729 and #733 had one of 67 - 120 ms there.
export const STRIKE_FRAMES = 5;

// A shot set up (course.js newPosition): which of its calls are timed, as
// which part (sim/calltimer.mjs) - what's in none of them is "club": the
// club and the aim worked out, the ball made again.
export const SETUP_CALLS = {
  updateStance: "stance",
  onClub: "told",
  growNest: "nest",
  growLongGrass: "longGrass",
  showFlag: "flag",
  drawMarkers: "markers",
  showGrid: "grid",
  showShade: "shade",
  renderLook: "look",
  drawAim: "aim",
  preparePutt: "putt",
  placeCamera: "camera",
  render: "panel",
  sendNewSoon: "other",
};
// Its parts in words.
export const SETUP_WORDS = {
  club: "the club and the aim worked out, the ball made again",
  stance: "the stance",
  told: "the club told to the page",
  nest: "the grass round the ball",
  longGrass: "the long grass",
  flag: "the flag",
  markers: "the markers",
  grid: "the green's grid",
  shade: "the green's shading",
  look: "the green's switches",
  aim: "the aim line",
  putt: "the putt's read",
  camera: "the camera",
  panel: "the side panel",
  other: "the rest",
};

const round1 = (v) => Math.round((Number(v) || 0) * 10) / 10;
const n0 = (v) => Math.max(0, Number(v) || 0);
const mem = (m) => (m && typeof m === "object" ? { heapMB: m.heapMB ?? null, shapes: m.geometries ?? null, pictures: m.textures ?? null } : null);
// Frames counted in a flight's missed-frame bands: how many, and how many
// over 25 (one missed), 33 and 50 ms.
const bandCount = () => ({ n: 0, over25: 0, over33: 0, over50: 0 });
function countBand(b, ms) {
  b.n++;
  if (ms > 25 + BAND_SLACK) b.over25++;
  if (ms > 33 + BAND_SLACK) b.over33++;
  if (ms > 50 + BAND_SLACK) b.over50++;
}
const addBand = (to, b) => {
  for (const k of ["n", "over25", "over33", "over50"]) to[k] += b?.[k] ?? 0;
};

// What one of a flight's first frames had in it (the frame loop's facts:
// see frame), short: shapes and pictures sent to the card, new shaders,
// trees switched, the shadow maps drawn again (and the whole hole's cause),
// sounds begun, the recording's picture drawn (ms), the
// quiet moments' steps, a camera cut - and the card's own time for it
// when the browser gives it (a holder filled a few frames later:
// cardtimer.js).
export function strikeFacts(f = {}) {
  const out = {};
  const put = (k, v) => {
    if (v) out[k] = v;
  };
  put("shapes", n0(f.geometries));
  put("pictures", n0(f.textures));
  put("shaders", Array.isArray(f.shaders) ? f.shaders.length : 0);
  put("trees", n0(f.trees));
  put("wide", n0(f.wide));
  put("near", n0(f.near));
  if (n0(f.wide) && f.why) out.why = String(f.why);
  put("sounds", n0(f.sounds));
  if (f.mirror) out.mirror = typeof f.mirror === "number" ? round1(f.mirror) : true;
  put("idleSteps", n0(f.idleSteps));
  put("cut", !!(f.cut || f.scene));
  if (f.card && typeof f.card === "object") out.card = f.card;
  return out;
}
// The card's own time, once known (a holder's ms), or null.
const cardMs = (c) => (c && typeof c === "object" ? (Number.isFinite(c.ms) ? round1(c.ms) : null) : Number.isFinite(c) ? round1(c) : null);

// Averages of a set of strikes' parts (the wait in three), and how often
// the wait and the strike's frames ran long. (toFrame and frame only of
// the shots whose first frame was told as it began - split: in the game
// always; a mode or tool that doesn't tell has none to give.)
const strikeSums = () => ({ n: 0, split: 0, wait: 0, inShot: 0, play: 0, toFrame: 0, frame: 0, over50: 0, over100: 0, framesOver50: 0, framesOver100: 0, worstFrame: 0 });
function addStrike(s, o) {
  s.n++;
  s.wait += n0(o.wait);
  s.inShot += n0(o.inShot);
  s.play += n0(o.play);
  if (o.toFrame != null && o.firstFrame != null) {
    s.split++;
    s.toFrame += n0(o.toFrame);
    s.frame += n0(o.firstFrame);
  }
  if (o.wait > WAIT_MS) s.over50++;
  if (o.wait > WAIT_MOST_MS) s.over100++;
  const longest = Math.max(0, ...o.strike.map((e) => n0(e.ms)));
  if (longest > 50 + BAND_SLACK) s.framesOver50++;
  if (longest > 100 + BAND_SLACK) s.framesOver100++;
  s.worstFrame = Math.max(s.worstFrame, round1(longest));
}
// (With the sums unrounded, for "since the last report": sim/sincereport.mjs
// takes one report's away from the next's.)
function strikeAverages(s) {
  const avg = (v, n = s.n) => (n ? round1(v / n) : 0);
  return {
    n: s.n,
    split: s.split,
    wait: avg(s.wait),
    inShot: avg(s.inShot),
    play: avg(s.play),
    rest: avg(Math.max(0, s.inShot - s.play)),
    toFrame: avg(s.toFrame, s.split),
    frame: avg(s.frame, s.split),
    over50: s.over50,
    over100: s.over100,
    framesOver50: s.framesOver50,
    framesOver100: s.framesOver100,
    worstFrame: s.worstFrame,
    sums: { wait: s.wait, inShot: s.inShot, play: s.play, toFrame: s.toFrame, frame: s.frame },
  };
}
// Whether a shadow map's cause (look/shadowwatch.js causeText) was trees.
export const forTrees = (why) => /tree|crown|trunk|leaf|leaves|bough/i.test(String(why ?? ""));
// Whether it was a change owed since and drawn now - as the ball stopped,
// at a cut or two seconds on (docs/STEADY-FRAMES-PLAN.md 1.3: look/
// shadowwatch.js says "(owed, ...)"), not in the frame that changed.
export const owedRedraw = (why) => /\(owed, /.test(String(why ?? ""));

// Which cause of a shadow map's drawing again has gone up since `seen`
// last looked (look/shadowwatch.js counts them: causes, "wide: trees:
// changed" -> how often): the first with `prefix`, without it, and `seen`
// brought up to date. null when none has.
export function risenCause(causes, seen, prefix = "wide: ") {
  let found = null;
  for (const [key, n] of causes ?? []) {
    if (found === null && (seen.get(key) ?? 0) < n && String(key).startsWith(prefix)) found = String(key).slice(prefix.length);
    seen.set(key, n);
  }
  return found;
}

export class FlightLog {
  // memory(): the page's memory and the card's counts now ({ heapMB,
  // geometries, textures }: app.js memoryNow), or null where not known.
  // resting(): whether the picture is resting now (nothing drawn while
  // nothing moves: sim/stillpicture.mjs), or null where not known - asked
  // as a shot arrives: the first frames after a rest look to cost more.
  constructor({ keep = FLIGHTS_KEPT, keepSetups = SETUPS_KEPT, memory = () => null, resting = () => null } = {}) {
    Object.assign(this, { keep, keepSetups, memory, resting });
    this.list = [];
    this.setups = [];
    this.total = 0;
    this.waits = { n: 0, over: 0, most: 0, worst: 0 };
    this.frames = { n: 0, over25: 0, over33: 0, over50: 0, worst: 0 };
    this.made = { shaders: 0, shapes: 0, pictures: 0, trees: 0, wide: 0, near: 0, wideForTrees: 0, wideOwed: 0, idleSteps: 0, backShapes: 0, backPictures: 0 };
    this.shaderNames = new Map();
    this.setupTotals = { n: 0, ms: 0, worst: 0, over33: 0, parts: new Map(), stand: {} };
    // The strikes' waits in three, all and by whether the picture was
    // resting as the shot came (rested) or drawing (awake).
    this.strikes = { all: strikeSums(), rested: strikeSums(), awake: strikeSums() };
    // A flight's frames by whether the recording's picture was drawn in the
    // frame before (the work a frame's length waits on).
    this.recPicture = { with: bandCount(), without: bandCount() };
    this.arriving = null;
    this.open = null;
    this.lastTime = null;
    this.lastMirror = false;
  }

  // A shot arriving (the mode's onShot entered), at `now` (ms).
  arrive(now) {
    const rested = this.resting?.();
    this.arriving = { at: now, play: 0, memory: mem(this.memory()), rested: rested == null ? null : !!rested };
  }

  // How long working it out took (ms: sim/courseplay.mjs playShot, or the
  // range's flight).
  worked(ms) {
    if (this.arriving) this.arriving.play += Math.max(0, Number(ms) || 0);
  }

  // The shot on its way, at `now`: what it is -
  //   mode ("course", "range"), hole (its number), stroke (which of the
  //   hole), putt, seconds (how long its flight and roll last), held (it
  //   waited for a hole still loading: its wait isn't a strike's).
  // An arrival that never gets here (no round, a card to answer first)
  // wasn't a shot.
  struck(now, { mode = null, hole = null, stroke = null, putt = false, seconds = null, held = false, at = Date.now() } = {}) {
    if (this.open) this.stop(now);
    const a = this.arriving;
    this.arriving = null;
    const from = mem(this.memory());
    this.open = {
      at,
      mode,
      ...(hole != null ? { hole } : {}),
      ...(stroke != null ? { stroke } : {}),
      ...(putt ? { putt: true } : {}),
      ...(held ? { held: true } : {}),
      ...(Number.isFinite(seconds) ? { seconds: round1(seconds) } : {}),
      wait: null,
      play: a ? round1(a.play) : null,
      // The wait in three (1.0a): in the mode's onShot from its arriving to
      // here (play is part of it), from here to the first frame beginning
      // (begin), and that frame - and whether the picture was resting as
      // it came.
      inShot: a ? round1(now - a.at) : null,
      toFrame: null,
      firstFrame: null,
      ...(a && a.rested != null ? { rested: a.rested } : {}),
      // Its first frames named (STRIKE_FRAMES), and its frames with the
      // recording's picture drawn in the frame before and without.
      strike: [],
      rec: bandCount(),
      noRec: bandCount(),
      // What the strike itself gave back (the hole just left, freed as the
      // shot arrived: course/flyover.js dropLastHole).
      back: { shapes: Math.max(0, (a?.memory?.shapes ?? 0) - (from?.shapes ?? 0)), pictures: Math.max(0, (a?.memory?.pictures ?? 0) - (from?.pictures ?? 0)) },
      frames: 0,
      over25: 0,
      over33: 0,
      over50: 0,
      worst: 0,
      shaders: [],
      shapes: 0,
      pictures: 0,
      trees: 0,
      decide: 0,
      wide: 0,
      near: 0,
      wideForTrees: 0,
      wideOwed: 0,
      why: {},
      idleSteps: 0,
      idleMs: 0,
      from,
      to: null,
      arrivedAt: a ? a.at : null,
      struckAt: now,
      begunAt: null,
    };
  }

  // A drawn frame beginning, at `now` (the frame loop's, before its update):
  // the first with a shot struck and not yet drawn ends that shot's wait
  // to here and starts its first frame's own time. Returns what waiting
  // does (for the long frames' causes).
  begin(now) {
    const o = this.open;
    if (o && o.wait == null && Number.isFinite(now)) o.begunAt = now;
    return this.waiting(now);
  }

  // A shot struck since the last frame and not yet drawn: { ms, play } -
  // how long it's waited so far and how much of that was working it out -
  // for the long frames' causes (sim/longframes.mjs frameCauses). null
  // otherwise.
  waiting(now) {
    const o = this.open;
    if (!o || o.wait != null || o.arrivedAt == null || o.held) return null;
    return { ms: Math.max(0, now - o.arrivedAt), play: o.play ?? 0 };
  }

  // Each drawn frame, once it's drawn and its facts gathered:
  //   time    the animation loop's (ms), drawn: the clock as its drawing
  //           ended - the first frame with a shot in it ends its wait
  //   part    the part of a shot it's in (sim/playphase.mjs)
  //   facts   what the frame made: shaders (names), textures and
  //           geometries (sent to the card), trees (switched), treesMs
  //           (deciding which), wide and near (shadow maps drawn again:
  //           how many of each) and why (the wide one's cause),
  //           idleSteps and idle (the quiet moments' steps, and ms) - and
  //           for a flight's first frames (strikeFacts): update and draw
  //           (its own work, ms), sounds (begun),
  //           mirror (the recording's picture drawn: ms, or true), cut,
  //           card (the card's own time: a holder, cardtimer.js)
  frame(time, drawn, part, facts = {}) {
    const last = this.lastTime;
    this.lastTime = time;
    // (Whether the frame before drew the recording's picture: this frame's
    // length is the wait on that frame's work.)
    const mirrorBefore = this.lastMirror;
    this.lastMirror = !!facts?.mirror;
    const o = this.open;
    if (!o) return;
    // The latest of its first frames: its length, now the next has begun.
    const pending = o.strike.at(-1);
    if (pending && pending.ms == null && last != null && time > last) pending.ms = round1(time - last);
    const first = o.wait == null;
    if (first) {
      o.wait = o.arrivedAt == null ? -1 : round1(drawn - o.arrivedAt);
      // (The wait to the frame's beginning, and the frame's own drawing.)
      if (o.begunAt != null && o.begunAt <= drawn) {
        o.toFrame = round1(Math.max(0, o.begunAt - o.struckAt));
        o.firstFrame = round1(drawn - o.begunAt);
      }
      if (o.arrivedAt != null && !o.held) {
        const w = this.waits;
        w.n++;
        if (o.wait > WAIT_MS) w.over++;
        if (o.wait > WAIT_MOST_MS) w.most++;
        w.worst = Math.max(w.worst, o.wait);
      }
    }
    if (!inFlight(part)) return;
    if (o.strike.length < STRIKE_FRAMES) o.strike.push({ ms: null, work: round1(n0(facts.update) + n0(facts.draw)), ...strikeFacts(facts) });
    // Its length: not the first's, which is the wait.
    const ms = first || last == null ? null : time - last;
    if (ms != null && ms > 0) {
      o.frames++;
      o.worst = Math.max(o.worst, round1(ms));
      if (ms > 25 + BAND_SLACK) o.over25++;
      if (ms > 33 + BAND_SLACK) o.over33++;
      if (ms > 50 + BAND_SLACK) o.over50++;
      countBand(mirrorBefore ? o.rec : o.noRec, ms);
    }
    const shaders = Array.isArray(facts.shaders) ? facts.shaders : [];
    for (const s of shaders) {
      const name = String(s || "unnamed");
      if (o.shaders.length < 24) o.shaders.push(name);
      this.shaderNames.set(name, (this.shaderNames.get(name) ?? 0) + 1);
    }
    o.newShaders = (o.newShaders ?? 0) + shaders.length;
    o.shapes += Math.max(0, Number(facts.geometries) || 0);
    o.pictures += Math.max(0, Number(facts.textures) || 0);
    o.trees += Math.max(0, Number(facts.trees) || 0);
    o.decide = Math.max(o.decide, round1(facts.treesMs));
    const wide = Math.max(0, Number(facts.wide) || 0);
    o.wide += wide;
    o.near += Math.max(0, Number(facts.near) || 0);
    if (wide) {
      const why = facts.why || "not said";
      o.why[why] = (o.why[why] ?? 0) + wide;
      // (For trees: said so, or drawn in the frame trees switched in - a
      // switched batch asks for the map again, look/trees.js shadowVersion,
      // and a tree's meshes have no names for the cause to say.)
      // (An owed one - trees switched earlier in the flight, their shadow
      // drawn two seconds on: 1.3 - counted apart.)
      if (owedRedraw(facts.why)) o.wideOwed += wide;
      else if (forTrees(facts.why) || Number(facts.trees) > 0) o.wideForTrees += wide;
    }
    o.idleSteps += Math.max(0, Number(facts.idleSteps) || 0);
    o.idleMs = round1(o.idleMs + (facts.idleSteps > 0 ? Math.max(0, Number(facts.idle) || 0) : 0));
  }

  // The ball stopped (or the flight was cut short by the next shot).
  stop(now) {
    const o = this.open;
    if (!o) return null;
    this.open = null;
    o.to = mem(this.memory());
    o.newShaders ??= 0;
    // (The strike's wait in three, and its first frames: a shot that
    // arrived, wasn't held for its hole, and drew a frame - one stopped
    // with none drawn, the picture covered, has no wait to give.)
    if (o.arrivedAt != null && !o.held && Number.isFinite(o.wait) && o.wait >= 0) {
      addStrike(this.strikes.all, o);
      if (o.rested != null) addStrike(o.rested ? this.strikes.rested : this.strikes.awake, o);
    }
    addBand(this.recPicture.with, o.rec);
    addBand(this.recPicture.without, o.noRec);
    delete o.arrivedAt;
    delete o.struckAt;
    delete o.begunAt;
    this.total++;
    const f = this.frames;
    f.n += o.frames;
    f.over25 += o.over25;
    f.over33 += o.over33;
    f.over50 += o.over50;
    f.worst = Math.max(f.worst, o.worst);
    const m = this.made;
    m.shaders += o.newShaders;
    m.shapes += o.shapes;
    m.pictures += o.pictures;
    m.trees += o.trees;
    m.wide += o.wide;
    m.near += o.near;
    m.wideForTrees += o.wideForTrees;
    m.wideOwed += o.wideOwed ?? 0;
    m.idleSteps += o.idleSteps;
    m.backShapes += o.back.shapes;
    m.backPictures += o.back.pictures;
    this.list.push(o);
    if (this.list.length > this.keep) this.list.shift();
    return o;
  }

  // A shot set up (course.js newPosition): how long it took (ms) and its
  // parts ({ name: ms }: sim/frameparts.mjs PartClock), on hole `hole`;
  // stand: what it found of its grass made ready while the ball flew -
  // ready, nearly, late or none (sim/standprep.mjs), null where it grows
  // none.
  setup(parts = {}, { hole = null, at = Date.now(), stand = null } = {}) {
    const clean = {};
    let ms = 0;
    for (const [k, v] of Object.entries(parts ?? {})) {
      if (!Number.isFinite(v) || v < 0) continue;
      ms += v;
      if (v >= SETUP_PART_MS) clean[k] = round1(v);
      const p = this.setupTotals.parts.get(k) ?? { ms: 0, worst: 0, n: 0, ran: 0 };
      p.ms += v;
      p.worst = Math.max(p.worst, v);
      // (Run in this set-up: it took the time to count.)
      if (v >= SETUP_PART_MS) {
        p.n++;
        p.ran += v;
      }
      this.setupTotals.parts.set(k, p);
    }
    const t = this.setupTotals;
    t.n++;
    t.ms += ms;
    t.worst = Math.max(t.worst, ms);
    if (ms > 33 + BAND_SLACK) t.over33++;
    if (stand) t.stand[stand] = (t.stand[stand] ?? 0) + 1;
    const entry = { at, ...(hole != null ? { hole } : {}), ms: round1(ms), parts: clean, ...(stand ? { stand } : {}) };
    this.setups.push(entry);
    if (this.setups.length > this.keepSetups) this.setups.shift();
    return entry;
  }

  // For a report:
  //   shots     how many flights, this load of the page
  //   waits     { n, over (over WAIT_MS), most (over WAIT_MOST_MS), worst }
  //   frames    { n, over25, over33, over50, worst } - the flights' own
  //   made      what all the flights made between them (see struck)
  //   shaders   [[name, n]] the programs first built in a flight, most first
  //   latest    the latest flights in full, oldest first
  //   setups    { n, ms (the average), worst, over33, total (ms, all the
  //             set-ups'), parts: [[name, ms (its average over the
  //             set-ups it ran in), worst, n (how many it ran in)]]
  //             dearest first, latest: [{ at, hole, ms, parts, stand }],
  //             stand: { ready, nearly, late, none } - what the set-ups
  //             found of their grass made ready (only those found) }
  //   strikes   the strike's wait in three, averaged: { all, rested,
  //             awake } each { n, wait, inShot (in the mode's onShot),
  //             play (working the shot out, part of it), rest (the rest of
  //             it), toFrame (from there to the first frame beginning),
  //             frame (that frame's own), over50 / over100 (waits over
  //             WAIT_MS / WAIT_MOST_MS), framesOver50 / framesOver100
  //             (shots with one of their first frames that long),
  //             worstFrame, split (the shots toFrame and frame are
  //             averaged over: their first frame told as it began), sums
  //             (unrounded: wait, inShot, play, toFrame, frame) } -
  //             rested: the picture resting as the shot came, awake:
  //             drawing
  //   recPicture  a flight's frames by whether the recording's picture
  //             was drawn in the frame before: { with, without } each
  //             { n, over25, over33, over50 }
  report() {
    const t = this.setupTotals;
    const band = (b) => ({ ...b });
    const strikeOut = (e) => (e.card !== undefined ? { ...e, card: cardMs(e.card) } : { ...e });
    return {
      shots: this.total,
      waits: { ...this.waits, worst: round1(this.waits.worst) },
      frames: { ...this.frames },
      made: { ...this.made },
      shaders: [...this.shaderNames].sort((a, b) => b[1] - a[1]).slice(0, 12),
      latest: this.list.map((o) => ({ ...o, shaders: o.shaders.slice(), why: { ...o.why }, strike: (o.strike ?? []).map(strikeOut), rec: band(o.rec), noRec: band(o.noRec) })),
      setups: {
        n: t.n,
        ms: t.n ? round1(t.ms / t.n) : 0,
        worst: round1(t.worst),
        over33: t.over33,
        total: round1(t.ms),
        parts: [...t.parts].map(([k, p]) => [k, p.n ? round1(p.ran / p.n) : 0, round1(p.worst), p.n]).sort((a, b) => b[1] - a[1]),
        latest: this.setups.slice(),
        stand: { ...t.stand },
      },
      strikes: { all: strikeAverages(this.strikes.all), rested: strikeAverages(this.strikes.rested), awake: strikeAverages(this.strikes.awake) },
      recPicture: { with: band(this.recPicture.with), without: band(this.recPicture.without) },
    };
  }
}

// The game's own: told by the modes and the frame loop.
export const flightLog = new FlightLog();
