// Work done in the picture's quiet moments (the owner: "buffered loading
// when screen is paused, pre loading next load ... when the CPU/GPU aren't
// under full load they are utilised to make things smoother that are
// upcoming"): the next hole built while you're stood over the ball, its
// shaders and shapes sent to the graphics card - so moving on costs
// nothing when it comes. Pure: how much time there is to spare in a frame,
// and a queue of jobs run a step at a time within it.
//
// A job is a generator: each `yield` is a place it can stop and carry on
// from in a later frame. Yielding WAIT says it's waiting on something
// else (the graphics card building its shaders): nothing more of it this
// frame. Such a wait should give up after a while - a job finished at once
// (finish) runs straight through them. Yielding HEAVY says the step after
// it may hold the page for a while (a shader drawn for the first time:
// look/gpuprep.js): it's run only in a frame that can take that
// (heavyAllowed), the job waiting till one comes. It's never stopped
// part-way through a step, so a step should be short; a step longer than
// the time there is still runs (once a frame at most), its time taken off
// the next frames'.
//
// A job whose steps are long whatever's done - building a hole: its ground,
// its paths, its trees, a tenth to most of a second each - says so (long),
// and runs only in a frame where a hold can't be seen (longAllowed): the
// picture resting, a card up to load behind, the cart ride. Never in a
// frame that's being drawn for the player to watch, however long it's
// waited: a PC whose picture never rested (the owner's, 16 - 21 November
// 2026: every report "resting 0% of the time") had the next hole built a
// step every few frames the moment the ball was down - frames of 213 - 707
// ms, six in six seconds, 10 - 20 a second "whilst the screen settles"
// where it drew 75 - and each course's first hole kept the same way for
// minutes after an update. There the hole is built behind the scorecard
// and on the cart ride instead, as it is when the next hole's asked for
// before it's ready - and, since 12 December 2026, in still frames once
// their time has stepped up (STILL_RAMP): a static picture at address may
// dip, a flight never.

// Milliseconds a frame can give:
//   rest     the picture resting (nothing moving, no frame being drawn -
//            sim/stillpicture.mjs): most of a frame
//   spare    while frames are drawn - only with the picture never resting
//            (its setting off), as a step can run longer than this: what's
//            left of a frame under its target, less a margin, never more
//            than this
//   margin   kept free in a drawn frame (the browser's own work)
//   pause    a pause that's there to load in (the scorecard after each
//            hole: course.js showHoleCard): most of a 60 Hz frame's worth
//            and more - the picture behind it isn't what's watched
//   between  between holes with the next one still being built - the cart
//            ride, watching the cart drive (course/buggy.js buildingBetween):
//            a resting frame's worth, moving picture or not. Nothing's
//            played meanwhile, and on the trickle a phone took minutes to
//            build the hole while its Next hole waited (the owner, 1
//            November 2026: "Huge pause/frozen loading next hole from the
//            golf cart")
//   trickle  what a drawn frame gives anyway once the work has had nothing
//            for `starve` ms - with the picture never resting, or a frame
//            never under its target (a machine running flat out), the next
//            hole was never built ahead, so moving on built it all at once,
//            every shader with it, in one frame: a freeze of seconds on a
//            Windows card (found playing a round headless: 27 shaders
//            built in the first frame of the next hole)
//   heavyStarve  how long (ms) work waits before a heavy step (HEAVY) may
//            run in a drawn frame, and the least between two of them: with
//            the picture never resting (recording, rain, the green's grid)
//            its hitch comes once in this long rather than every one at
//            once when the hole comes - a report's green: a dozen shapes
//            and three or four new shaders drawn in one step while
//            putting, 374 - 2112 ms each, seven steps running
//   settle   how long (ms) after a screen appears - the loading screen
//            gone, a mode come into - before any of it runs, resting or
//            not: the first hole built ahead took a 521 ms step a tenth of
//            a second after the loading screen went, through its fade, and
//            the first second showed 4 frames
//   after    what any frame not given over to something moving gives the
//            jobs marked for it (pause: the next shot's grass made ready in
//            the pause after the ball stops, or brought in late - docs/
//            STEADY-FRAMES-PLAN.md 1.2b), on top of what the frame gives
//            the rest: their steps are a few milliseconds each, and they're
//            wanted before the next shot - on a PC whose picture never
//            rests (recording) they'd otherwise wait for the trickle
//   still    what a still frame gives (sim/stillpicture.mjs stillFrame: a
//            frame drawn with nothing in it moving, kept drawing only by a
//            recording, rain or the green's grid), without waiting to be
//            starved - the owner, 1 December 2026: "We can afford dips when
//            the player is taking a shot. The position is static. And FPS
//            doesn't matter as much, but FPS during ball flight /movement
//            is really key." A recording's picture never rests, so with one
//            on the next hole had the trickle at most and was never built
//            ahead (docs/STEADY-FRAMES-PLAN.md 1.9a). Under `rest`, so a
//            long job and a heavy step keep their own rules (longAllowed,
//            heavyAllowed): half a second is a freeze, not a dip
export const IDLE = { rest: 12, spare: 4, margin: 3, pause: 40, between: 12, trickle: 2, starve: 15000, heavyStarve: 20000, settle: 2500, after: 4, still: 6 };

// A still frame's time, stepped up while the work waits and the picture
// keeps up (the owner, 12 December 2026, a recording on: "even whilst
// recording, the picture can essentially 'rest' once each shot is loaded
// ... The FPS can be heavily dropped when stationary ... but needs to work
// smooth when the ball is in flight", and "Can we step into it smartly and
// drop down as required if the system is struggling. I fail to see how
// 20fps will look bad on a practically static screen"). From IDLE.still,
// `step` ms more each still frame while there's work waiting, up to `most`
// - a static picture at about 20 - 30 frames a second; halved (never under
// IDLE.still) after a frame that came slower than `slowest` ms; back to
// IDLE.still the moment anything moves. Given that much (IDLE.rest and
// over), a still frame takes a long job's steps too - a hole built ahead
// that went long, the Challenges' scenery (longAllowed) - so with a
// recording on the next hole's built while you stand over the ball, not
// left for between holes. A heavy step (a shader's first drawing, seconds
// on a Windows card) keeps its own rule: still time isn't a rest for it.
export const STILL_RAMP = { step: 2, most: 30, slowest: 50 };
//   prev     the still time given last frame (ms)
//   still    this frame's a still frame (sim/stillpicture.mjs stillFrame)
//   waiting  there's work in the queue
//   gapMs    how long the last frame took, start to start (ms)
export function stillTime(prev = IDLE.still, { still = false, waiting = false, gapMs = 0 } = {}) {
  const was = Number.isFinite(prev) && prev >= IDLE.still ? prev : IDLE.still;
  if (!still) return IDLE.still;
  if (gapMs > STILL_RAMP.slowest) return Math.max(IDLE.still, was / 2);
  if (!waiting) return was;
  return Math.min(STILL_RAMP.most, was + STILL_RAMP.step);
}

// The most steps one frame runs, however quick they are.
const MAX_STEPS = 500;

// Yielded by a job waiting on something outside it.
export const WAIT = Symbol("wait");
// A step this long (ms) or more is kept for a report (noteSlow).
export const SLOW_STEP_MS = 50;
// How many kinds of slow step (a job and what it said it did) are kept.
const SLOW_KINDS = 300;
// Yielded by a job before a step that may hold the page for a while (a
// shader's first drawing): run only in a frame that can take it.
export const HEAVY = Symbol("heavy");

// Whether a frame can take a heavy step: one the picture rests in, or
// that's behind a card there to load in (IDLE.rest and over - nothing is
// being watched that a hold would spoil), or - the picture never resting -
// once work has been waiting IDLE.heavyStarve, and then one such step
// every IDLE.heavyStarve at most (sinceHeavy: ms since the queue last ran
// one, IdleQueue.sinceHeavy), so the hitches are spread out rather than
// one a frame. Never one with no time at all (anything that must stay
// smooth under way).
export function heavyAllowed({ budget = 0, starved = 0, sinceHeavy = Infinity } = {}) {
  if (!(budget > 0)) return false;
  return budget >= IDLE.rest || (starved >= IDLE.heavyStarve && sinceHeavy >= IDLE.heavyStarve);
}

// Whether a frame can take a long job's steps (a job added with long: a
// hole being built): one given a resting frame's time or more - the picture
// resting, a card up to load behind, the cart ride (IDLE.rest, IDLE.pause,
// IDLE.between), a still frame whose time has stepped up (STILL_RAMP) -
// never what a moving frame spares or the trickle.
export function longAllowed(budget = 0) {
  return budget >= IDLE.rest;
}

// A job whose steps are cut small (stepDue: a few ms each) says so: short
// (docs/STEADY-FRAMES-PLAN.md, 1.9). It runs where any job does - a drawn
// frame's spare and the trickle too, so a hole is built ahead with a
// recording on, whose picture never rests - not only where a hold can't
// be seen. But a step of over `over` ms, measured as it runs, `times`
// times where a hold would show (not where a long job may run), and it's
// long again for the rest of it (slower, never a stutter): the report says
// which step (slowReport's wentLong).
// In a still frame (IDLE.still: nothing's moving, so a dip isn't a
// stutter) a step counts only past `still` ms - the game's own mark for a
// long frame (sim/longframes.mjs LONG_MS): a still frame may dip, not
// freeze. "Made ready"'s steps ran 10 - 16 ms on the laptop with a
// recording on, and sent every hole long at its first steps (docs/STEADY-
// FRAMES-PLAN.md 1.9a). (First set at 33 ms, a frame a recording at 30 a
// second would lose: measured there, the links ground's step ran 56 ms and
// the pictures sent to the card 34 - 20 to 35 on a quiet page - and those
// two sent the hole long again. On a PC as quick as the owner's no step of
// a hole's reaches 50: sim/idlework.mjs SLOW_STEP_MS, the plan's 1.4.)
export const SHORT = { over: 8, times: 2, still: 100 };

// Whether a job's being run straight through now (finish, runAll): nothing
// it waits on can come while it runs, so a wait should give up at once
// (and what it waited for be done there and then).
let hurrying = 0;
export function hurried() {
  return hurrying > 0;
}
function straightThrough(it) {
  hurrying++;
  try {
    let r = it.next();
    while (!r.done) r = it.next();
    return r.value;
  } finally {
    hurrying--;
  }
}

// The time a frame can give to the queue now.
//   resting   the picture isn't being drawn (nothing's moving)
//   busy      something that must stay smooth is under way (a ball in the
//             air or rolling, a flyover, a shot coming in): nothing
//   frameMs   how long the last drawn frame took
//   targetMs  how long a frame may take (1000 / the screen's rate)
//   rests     whether the picture rests at all (sim/stillpicture.mjs's
//             setting): if it does, the work waits for it to
//   pause     a card is up that's there to load behind: the most of all,
//             whatever's moving behind it
//   between   between holes, the next still being built (the cart ride):
//             IDLE.between, whatever's moving - but nothing while busy
//   starved   how long (ms) the work's been waiting with nothing given it
//             (IdleQueue's starved): from IDLE.starve on, never less than
//             IDLE.trickle - but still nothing while busy
//   shownFor  how long (ms) the screen has been on show (since the loading
//             screen went, or the mode was come into): nothing until
//             IDLE.settle - but behind a card, which is there to load in
//   still     a still frame (sim/stillpicture.mjs stillFrame): IDLE.still
//             at least, starved or not - but nothing while busy or in a
//             screen's first moments, as any drawn frame
//   sinceStill  how long (ms) since a still frame last gave the work its
//             time (IdleQueue.sinceStill; never: Infinity). The trickle is
//             for work that's had nothing: fed by still frames it isn't
//             starved, however long it's been waiting to finish - so none
//             of it runs in the frames between them (the moment after a
//             shot, the camera on a move), where a hold would show: not
//             on the trickle, and not on what such a frame has to spare
//             either. (Left running there, the next hole's steps - 10 - 16
//             ms each on the laptop with a recording on - ran a couple at
//             a time after each shot, and by the 8 ms rule those sent it
//             long, out of the still frames too: found measuring 1.9a,
//             first on the trickle, then on the spare - which a PC whose
//             card is the limit always has, its own work being short.)
//   stillMs   a still frame's time, stepped up while the work waits
//             (stillTime): IDLE.still unless said
export function idleBudget({ resting = false, busy = false, frameMs = 0, targetMs = 1000 / 60, rests = true, pause = false, between = false, starved = 0, shownFor = Infinity, still = false, sinceStill = Infinity, stillMs = IDLE.still } = {}) {
  if (pause) return IDLE.pause;
  if (busy) return 0;
  if (shownFor < IDLE.settle) return 0;
  if (resting) return IDLE.rest;
  if (between) return IDLE.between;
  // (Still frames feeding the work: one came within the time the trickle
  // waits.)
  const fed = sinceStill < IDLE.starve;
  const floor = Math.max(starved >= IDLE.starve && !fed ? IDLE.trickle : 0, still ? Math.max(IDLE.still, stillMs) : 0);
  if (rests || !(frameMs > 0) || !(targetMs > 0)) return floor;
  if (fed && !still) return floor;
  return Math.max(floor, Math.min(IDLE.spare, targetMs - frameMs - IDLE.margin));
}

// Whether the time a drawn frame gave the queue was given at the frame's
// own cost, on purpose: a still frame's (IDLE.still), a card's that's there
// to load behind, the cart ride's. Such a frame may run slow for it by the
// game's own choice - it isn't the picture being slow - so the safety valve
// doesn't count it, either way (fps.js; docs/STEADY-FRAMES-PLAN.md 1.9a,
// added after report #755: the valve steps the picture down on 20 s under
// 40 frames a second, with a recording on whatever "Don't adjust
// automatically" says - and about 40 is where a still frame holds address
// while a hole's built ahead. Left counted, building ahead while recording
// would ease the look at address.)
//   steps: how many steps of the work ran in the frame. None, and the frame
//   wasn't slowed by it, whatever it was offered: with a recording on a
//   long job is always waiting (the card's bytes counted: it wants a rest),
//   so time is offered in every still frame - and, taken as given on that
//   alone, no frame at address was ever counted: the laptop's valve, whose
//   own picture is slow, never worked (found on the first run with this).
export function givenAtCost({ budget = 0, steps = 0, still = false, pause = false, between = false } = {}) {
  return budget > 0 && steps > 0 && (!!still || !!pause || !!between);
}

// The jobs waiting, run a step at a time in the time given.
export class IdleQueue {
  // now(): milliseconds, for the budget (performance.now in the page).
  constructor({ now = () => Date.now() } = {}) {
    this.now = now;
    this.jobs = [];
    // Time a step overran by, owed by the frames after it.
    this.owed = 0;
  }

  // Adds a job: id (another of the same id is replaced), steps (a
  // generator, or a function making one: made when it first runs),
  // done(result) when it finishes, failed(err) if a step throws, and
  // after: not started before this time (now()'s ms) - a moment's grace
  // for what's just begun on screen - and priority: higher goes first (what
  // the next shot needs before the next hole) - and long: its steps are
  // long ones (a hole being built), run only in a frame where a hold can't
  // be seen (longAllowed).
  // pause: its steps are short and wanted soon - it runs in the time any
  // frame not given to something moving gives (IDLE.after: runPause) as
  // well as where the others run.
  // short: its steps are cut small (SHORT) - long only if they turn out
  // not to be.
  // Returns the job, whose `cancelled` and `finished` say how it went.
  add({ id, steps, done = () => {}, failed = () => {}, after = 0, priority = 0, long = false, short = false, pause = false }) {
    this.cancel(id);
    const job = { id, steps, done, failed, after, priority, long: !!long && !short, short: !!short, pause: !!pause, overran: 0, it: null, cancelled: false, finished: false, ran: 0 };
    const at = this.jobs.findIndex((j) => j.priority < priority);
    if (at < 0) this.jobs.push(job);
    else this.jobs.splice(at, 0, job);
    return job;
  }

  has(id) {
    return this.jobs.some((j) => j.id === id);
  }

  // Hands a job over: taken out of the queue with its steps as they stand
  // (started, if they weren't), for the caller to run on - a hole wanted
  // before it was built ahead, finished a slice at a time behind a card
  // (course.js nextHole) rather than all at once (finish). Returns the
  // job ({ it, done, failed, ... }) or null.
  take(id) {
    const job = this.jobs.find((j) => j.id === id) ?? null;
    if (!job) return null;
    this.jobs = this.jobs.filter((x) => x !== job);
    job.it ??= typeof job.steps === "function" ? job.steps() : job.steps;
    return job;
  }

  // A step that took SLOW_STEP_MS or more: kept with its job and what it
  // said it did (the label it yielded: "building the trees") - the
  // slowest since takeSlowest last asked, for that frame's long-frame
  // facts (app.js, sim/longframes.mjs).
  noteSlow(id, r, ms) {
    const what = typeof r?.value === "string" ? r.value : r?.value === WAIT ? "waiting" : r?.done ? "finishing" : "";
    if (!this.slowest || ms > this.slowest.ms) this.slowest = { id, what, ms: Math.round(ms) };
    // And for the session, by job and step: how many, and the longest
    // (slowReport) - a shot that arrives while one runs waits for it
    // (docs/STEADY-FRAMES-PLAN.md, 1.0 and 1.4).
    this.slowSteps ??= new Map();
    const key = `${id}|${what}`;
    const s = this.slowSteps.get(key) ?? { id, what, count: 0, longest: 0 };
    s.count++;
    s.longest = Math.max(s.longest, Math.round(ms));
    this.slowSteps.set(key, s);
    // (Never more than a few hundred kinds kept.)
    if (this.slowSteps.size > SLOW_KINDS) this.slowSteps.delete(this.slowSteps.keys().next().value);
  }
  // For a report: every step of SLOW_STEP_MS or more this session -
  // { total, longest, steps: [{ id, what, count, longest }] } - the
  // longest first, `keep` of them at most.
  slowReport(keep = 24) {
    const all = [...(this.slowSteps?.values() ?? [])].sort((a, b) => b.longest - a.longest || b.count - a.count);
    return { total: all.reduce((a, s) => a + s.count, 0), longest: all[0]?.longest ?? 0, steps: all.slice(0, keep).map((s) => ({ ...s })), ...(this.longAgain?.size ? { wentLong: [...this.longAgain.values()].map((s) => ({ ...s })) } : {}) };
  }
  // A short job gone long again (SHORT): its job and the step that tipped
  // it, how often, and how long that step was - for a report. (still: it
  // was in a still frame, where a step counts only past SHORT.still.)
  noteLong(id, r, ms, still = false) {
    const what = typeof r?.value === "string" ? r.value : r?.done ? "finishing" : "";
    this.longAgain ??= new Map();
    const key = `${id}|${what}`;
    const s = this.longAgain.get(key) ?? { id, what, count: 0, longest: 0 };
    s.count++;
    if (still) s.still = true;
    s.longest = Math.max(s.longest, Math.round(ms));
    this.longAgain.set(key, s);
    if (this.longAgain.size > SLOW_KINDS) this.longAgain.delete(this.longAgain.keys().next().value);
  }
  takeSlowest() {
    const s = this.slowest ?? null;
    this.slowest = null;
    return s;
  }

  // Stops a job before its next step (and lets it tidy up: its generator's
  // finally blocks run).
  cancel(id) {
    for (const j of this.jobs.filter((x) => x.id === id)) {
      j.cancelled = true;
      try {
        j.it?.return?.();
      } catch {
        // Gone either way.
      }
    }
    this.jobs = this.jobs.filter((x) => x.id !== id);
  }

  get idle() {
    return this.jobs.length === 0;
  }

  // Ms since a heavy step last ran (Infinity if none has): for
  // heavyAllowed's spacing.
  sinceHeavy() {
    return this.heavyAt == null ? Infinity : this.now() - this.heavyAt;
  }

  // How long (ms) there's been work ready to run - since the queue last
  // had none (0 if none is): for idleBudget's trickle, and for
  // heavyAllowed. (Not reset as a step runs: from IDLE.starve on, the
  // trickle goes on every frame until the work's done. Reset each step, it
  // gave one step then waited another 15 s - the next hole never built
  // ahead while recording, so moving on finished it all at once: a long
  // freeze. A job held at a heavy step is ready: it's waiting for a frame
  // that can take it - as a long job is, for one where a hold can't be
  // seen.)
  starved() {
    if (!this.next(true, true)) {
      this.fedAt = null;
      return 0;
    }
    this.fedAt ??= this.now();
    return this.now() - this.fedAt;
  }

  // The first job that can run now (not waiting this frame, not held at a
  // heavy step unless heavy steps may run: heavy - and not a long job
  // unless this frame can take one: long).
  next(heavy = this.heavy, long = this.long, pauseOnly = this.pauseOnly) {
    const t = this.now();
    return this.jobs.find((j) => !(j.after > t) && !(j.waitingUntil != null && j.waitingUntil === this.frame) && (heavy || !j.heavyWait) && (long || !j.long) && (!pauseOnly || j.pause)) ?? null;
  }

  // Whether a job marked pause is ready to run (runPause).
  get pauseWaiting() {
    const t = this.now();
    return this.jobs.some((j) => j.pause && !(j.after > t));
  }

  // The jobs marked pause run for IDLE.after ms more (less what the frame's
  // run already gave them: `given`) - in a frame where nothing that must
  // stay smooth is under way (busy), the others not run. Returns how many
  // steps ran.
  runPause({ busy = false, given = 0 } = {}) {
    if (busy || !this.pauseWaiting) return 0;
    const budget = IDLE.after - Math.max(0, given);
    if (budget <= 0) return 0;
    this.pauseOnly = true;
    try {
      return this.run(budget);
    } finally {
      this.pauseOnly = false;
    }
  }

  // Whether there's a long job waiting for a frame that can take it (for a
  // report: the work held back while the picture never rests).
  get longWaiting() {
    const t = this.now();
    return this.jobs.some((j) => j.long && !(j.after > t));
  }

  // The next run is in a still frame, or isn't (the frame loop says each
  // frame, just before its run: app.js - whose run line older tests hold as
  // it is). Taken by that run alone: one from anywhere else (the phone's
  // slices between frames, RestRunner) isn't in one.
  inStillFrame(still) {
    this.stillNext = !!still;
  }

  // Ms since a still frame last gave the work its time (Infinity if none
  // has): for idleBudget's trickle - work fed by still frames isn't starved.
  sinceStill() {
    return this.stillAt == null ? Infinity : this.now() - this.stillAt;
  }

  // Runs steps, the first job's first, for up to `budget` ms (less what's
  // owed). heavy: whether this frame can take a heavy step (heavyAllowed).
  // long: whether it can take a long job's steps (longAllowed: by the time
  // it's given, unless said).
  // forgive: nothing owed from before (the page has been let go since:
  // RestRunner). still: a still frame (sim/stillpicture.mjs stillFrame) - a
  // short job's step counts as run over only past SHORT.still there; said
  // here, or just before by inStillFrame. Returns how many steps ran.
  run(budget, { heavy = false, long = longAllowed(budget), forgive = false, still = !!this.stillNext } = {}) {
    this.stillNext = false;
    this.still = !!still;
    // (When a still frame last gave the work its time: sinceStill.)
    if (this.still && budget > 0) this.stillAt = this.now();
    this.frame = (this.frame ?? 0) + 1;
    this.heavy = !!heavy;
    this.long = !!long;
    if (forgive) this.owed = 0;
    // (Steps that did something - not a wait on another core - this run.)
    this.lastWorked = 0;
    let left = budget - this.owed;
    this.owed = Math.max(0, -left);
    if (left <= 0 || !this.next()) return 0;
    const start = this.now();
    let steps = 0;
    for (;;) {
      const job = this.next();
      if (!job) break;
      let r;
      const t0 = this.now();
      // (Resumed at its heavy step: that's the step run now.)
      const heavyStep = !!job.heavyWait;
      try {
        job.it ??= typeof job.steps === "function" ? job.steps() : job.steps;
        if (job.heavyWait) this.heavyAt = t0;
        job.heavyWait = false;
        // (Its own clock started: stepDue.)
        stepBegins();
        r = job.it.next();
      } catch (err) {
        this.jobs = this.jobs.filter((x) => x !== job);
        job.finished = true;
        job.failed(err);
        continue;
      }
      steps++;
      this.lastWorked++;
      // (Which job last did something: the loading sign's words -
      // sim/loadingsign.mjs.)
      if (r.value !== WAIT) this.lastId = job.id;
      const took = this.now() - t0;
      job.ran += took;
      // (A slow one noted: which job, and what the step said it did.)
      if (took >= SLOW_STEP_MS) this.noteSlow(job.id, r, took);
      // (A short job's step over SHORT.over, SHORT.times: long again - a
      // step run where a hold would show, that is. Behind a card, the
      // picture resting or on the ride, where any long job's steps run, its
      // length is no stutter: a hole built ahead began behind the card
      // between holes, its first long steps counted there, and with a
      // recording on it was then never built in play.)
      // (In a still frame, only past SHORT.still: a dip there is allowed.
      // And never a heavy step - a shader's first drawing: it's let run by
      // its own rule, one in IDLE.heavyStarve at most, and can't be cut;
      // counted here, a hole with two new shaders in it went long at the
      // second and, with a recording on, wasn't built ahead.)
      if (job.short && !job.long && !this.long && !heavyStep && took > (this.still ? SHORT.still : SHORT.over) && r.value !== WAIT && ++job.overran >= SHORT.times) {
        job.long = true;
        this.noteLong(job.id, r, took, this.still);
      }
      if (r.done) {
        this.jobs = this.jobs.filter((x) => x !== job);
        job.finished = true;
        job.done(r.value);
      } else if (r.value === WAIT) {
        // Its turn over this frame; the others carry on.
        job.waitingUntil = this.frame;
        this.lastWorked--;
      } else if (r.value === HEAVY) {
        // Its next step waits for a frame that can take it (this one, if
        // it can); the others carry on.
        job.heavyWait = true;
      }
      const used = this.now() - start;
      // (A clock that doesn't move - steps quicker than it ticks - still
      // stops somewhere.)
      if (used >= left || steps >= MAX_STEPS) {
        this.owed = Math.max(0, Math.min(budget * 4, used - left));
        break;
      }
    }
    return steps;
  }

  // Every step of every job, now (a hole wanted before it was ready).
  finish(id = null) {
    for (const job of [...this.jobs]) {
      if (id != null && job.id !== id) continue;
      try {
        job.it ??= typeof job.steps === "function" ? job.steps() : job.steps;
        const value = straightThrough(job.it);
        this.jobs = this.jobs.filter((x) => x !== job);
        job.finished = true;
        job.done(value);
      } catch (err) {
        this.jobs = this.jobs.filter((x) => x !== job);
        job.finished = true;
        job.failed(err);
      }
    }
  }
}

// A generator run to its end at once (a hole built the usual way).
export function runAll(steps) {
  return straightThrough(steps);
}

// ---- A step's own clock (docs/STEADY-FRAMES-PLAN.md, 1.4) ----------------------
//
// A step is never stopped part-way (IdleQueue.run), and a launch monitor
// gives no warning of a shot: one arriving in a step of half a second waits
// for it. So work that's long whatever's done - a grid of the ground's
// heights, a hole's lies read cell by cell, a path laid point by point -
// asks stepDue() as it goes (a row or a piece at a time, not each point)
// and yields when it says so: no step then runs much past STEP_MS, on any
// machine. Nothing's changed by it - the same work in the same order, only
// stopped between. The queue starts the clock as each step begins
// (IdleQueue.run); run any other way (runAll, a slice behind a card) it
// says yes at most once each STEP_MS.
export const STEP_MS = 4;
const realClock = () => globalThis.performance?.now?.() ?? Date.now();
let stepClock = realClock;
let stepFrom = -Infinity;
// Whether the step running has had its time (ms, STEP_MS unless said):
// yes once each `ms`, the clock starting again as it says so.
export function stepDue(ms = STEP_MS) {
  const t = stepClock();
  if (t - stepFrom < ms) return false;
  stepFrom = t;
  return true;
}
// A step begins now (IdleQueue.run).
export function stepBegins() {
  stepFrom = stepClock();
}
// The clock stepDue reads (tests): fn() in ms; nothing for the page's own.
export function useStepClock(fn = null) {
  stepClock = fn ?? realClock;
  stepFrom = -Infinity;
}
// A part of a job worked out a step at a time (a generator that stops now
// and then without saying what it's done), each of its steps named
// `label` (for a report's slow steps) - its answer handed back at its end.
export function* named(steps, label) {
  for (let r = steps.next(); ; r = steps.next()) {
    if (r.done) return r.value;
    yield label;
  }
}
// A generator run to its end, here and now, as a plain call - the same
// work as its steps, for whoever wants the answer at once (a hole made
// ready on another core, the editor). Not "hurried" (runAll): nothing in it
// is told to give up a wait.
export function stepsThrough(it) {
  let r = it.next();
  while (!r.done) r = it.next();
  return r.value;
}

// The quiet moments' work run between the frames too while the picture
// rests (the owner, 1 November 2026: "Some times where we get a loading
// screen, need to see how we can really reduce the loading time of a hole
// on mobile"). Run only from the frame loop, the work had a resting frame's
// IDLE.rest each time a frame came - and while nothing's drawn the frames
// can come slowly: in a page measured with nothing on screen changing, once
// a second, so the next hole took over nine minutes to build ahead where its
// steps were under four seconds' work (and the cart's ground, read first,
// a third of a second's, took a minute and a quarter). This runs it in
// slices of its own (`slice` ms, a resting frame's worth) one after another,
// the page let go between each (schedule: a task posted, not a frame), for
// as long as canRun() says the picture's resting and there's work - so the
// time a phone stands still over the ball goes on the next hole, whatever
// the frames do. A slice with nothing to run (every job waiting on another
// core or the card) tries again after `backoff` ms.
//   queue: the IdleQueue; canRun(): resting, nothing moving, the page
//   shown; schedule(fn, ms): fn run as its own task after ms (0: as soon as
//   the page is free).
export const REST_RUN = { slice: IDLE.rest, backoff: 30 };

export class RestRunner {
  constructor({ queue, canRun = () => false, schedule, slice = REST_RUN.slice, backoff = REST_RUN.backoff }) {
    Object.assign(this, { queue, canRun, schedule, slice, backoff });
    this.pending = false;
    // Slices run and steps taken, for a report.
    this.slices = 0;
    this.steps = 0;
  }

  // From the frame loop each frame (and whenever the picture may have come
  // to rest): starts the slices if there's work and they can run.
  poke() {
    if (this.pending || this.queue.idle || !this.canRun()) return false;
    this.pending = true;
    this.schedule(() => this.tick(), 0);
    return true;
  }

  tick() {
    this.pending = false;
    if (this.queue.idle || !this.canRun()) return;
    // (Resting: a heavy step's hold spoils nothing. Nothing owed: the page
    // was let go between this slice and the last.)
    const steps = this.queue.run(this.slice, { heavy: true, forgive: true });
    this.slices++;
    this.steps += steps;
    if (this.queue.idle) return;
    this.pending = true;
    // (Only waits this slice - every job waiting on another core or the
    // card: a moment before asking again, not straight away for ever.)
    this.schedule(() => this.tick(), this.queue.lastWorked > 0 ? 0 : this.backoff);
  }
}
