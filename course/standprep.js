// The next shot's grass, ready before the camera (docs/STEADY-FRAMES-PLAN.md,
// 1.2b). Where the next shot's played from is known as a shot's struck
// (sim/nextstand.mjs), so its grass round the ball and long grass are
// placed on another core while the ball flies (look/offload.js, the
// standGrass task: sim/standgrass.mjs), made into meshes in the pause after
// it stops - a few milliseconds a frame (sim/idlework.mjs IDLE.after) - kept
// out of sight and sent to the card (look/gpuprep.js); and when the shot's
// set up (course/holescenery.js growNest, growLongGrass) they're shown as
// they are: nothing made in that frame. A hole's first shot, from its tee,
// is made ready the same way once the hole's built ahead (standTee). What a
// set-up finds - ready, nearly, late or none - is sim/standprep.mjs's; a
// late one is grown up from the ground over a second (look/standrise.js).
// Without a core to spare it's made there and then, as it always was.
//
// The grass across the hole (Low) is still asked for as the shot's set
// up: it's placed on another core already, and swapped in when it's back.

import { FROM_LOW, FROM_STANDARD, AT_MEDIUM } from "../look/quality.js";
import { offload, result, canOffload } from "../look/offload.js";
import { holeProbe } from "../sim/holesite.mjs";
import { WAIT } from "../sim/idlework.mjs";
import { nestFrom, dropNest } from "../look/lienest.js";
import { longGrassFrom, dropLongGrass } from "../look/longgrass.js";
import { STAND_RISE } from "../look/standrise.js";
import { hideInScene, showHidden, dropHidden, sendSteps } from "../look/gpuprep.js";
import { mirrorsChanged } from "../look/mirrors.js";
import { nextStand } from "../sim/nextstand.mjs";
import { standAnswer, sameSpot, riseAt, STAND } from "../sim/standprep.mjs";
import { distanceToPin } from "../sim/courseplay.mjs";

const CORES = (typeof navigator !== "undefined" && navigator.hardwareConcurrency) || 2;

export class CourseStandPrep {
  // Whether there's a core to place it on (sim/standprep.mjs: STAND.cores
  // or more, and the other cores not given up).
  standCores() {
    return CORES >= STAND.cores && canOffload();
  }

  // As a shot's first frame is drawn (course.js onShot, afterStrike): where
  // the next shot's played from, and its grass begun on another core - or,
  // with a choice first or the hole over, nothing (that set-up's grass
  // comes late, or from the next hole's tee: standTee). And on every
  // setting, the green's read made ready for it too (course/greenahead.js).
  standAhead(shot, { gimme = 0, maxStrokes, turns = "farthest" } = {}) {
    const r = this.round;
    if (!r?.hole) return;
    const players = r.players.map((q) => ({ ball: q.ball, lie: q.lie, strokes: q.strokes, done: !!q.done }));
    const stand = nextStand({
      result: shot.result,
      shooter: r.players.indexOf(shot.player),
      players,
      rules: { lieAt: (x, z) => r.hole.lieAt(x, z), leftM: (b) => distanceToPin(r.hole, b), gimmeFeet: gimme, maxStrokes, order: r.order, turns, multi: this.multi, scramble: !!r.scr },
    });
    this.greenAhead(stand);
    if (!FROM_LOW) return;
    if (stand.sure) this.standBegin(stand.spot);
    else this.standLetGo();
  }

  // The next hole built ahead (course.js prebuildNext): its first shot's
  // grass, from its tee, made ready in its own world - taken up as it's
  // shown (standTake), whatever's made ready on this hole meanwhile.
  standTee(pre) {
    this.standLetGo("standTeePrep");
    if (!FROM_LOW || !this.round || !pre?.hole || !this.standCores()) return;
    // (In the hole's own state: its hole, world, mower's line and shore -
    // course.js inPrebuild. Everyone tees off from the round's tees.)
    let prep = null;
    this.inPrebuild(pre, () => {
      const spot = this.teeAt();
      if (spot) prep = this.standAsk(spot, { tee: true });
    });
    if (prep) {
      this.standTeePrep = prep;
      this.standQueue(prep, "stand-tee");
    }
  }

  // The grass for a ball at rest at `spot` ([x, z]) asked of another core,
  // and its making queued for the pause (marked pause: sim/idlework.mjs).
  // late: it's for the set-up on screen now, to be shown when it comes.
  standBegin(spot, { late = false } = {}) {
    this.standLetGo();
    const prep = this.standAsk(spot, { late });
    if (!prep) return null;
    this.standPrep = prep;
    this.standQueue(prep, "stand-prep");
    return prep;
  }

  // What's asked of the other core, for this hole (or the one built ahead,
  // in its state: standTee) - the prep that follows it.
  standAsk(spot, { late = false, tee = false } = {}) {
    if (!FROM_LOW || !this.hole || !this.idleWork || !spot) return null;
    const site = this.offloadSite();
    if (!site) return null;
    const L = this.hole.layout;
    const probe = holeProbe((x, z) => this.heightAt(x, z), (x, z) => this.hole.lieAt(x, z), L);
    const level = { nest: FROM_LOW, long: FROM_STANDARD, ultra: AT_MEDIUM };
    const job = offload("standGrass", { site, probe, ball: [spot[0], spot[1]], paths: this.grassPaths(L), edge: FROM_STANDARD ? this.mownEdge : null, level, mapped: !!this.hole.mapped, floor: this.floorField() }, { quick: true });
    return { hole: this.hole, world: this.world, spot: [spot[0], spot[1]], job, state: "working", late, tee, nest: null, long: null, hidden: [] };
  }

  standQueue(prep, id) {
    this.idleWork.add({ id, priority: 3, pause: true, steps: () => this.standSteps(prep), failed: (err) => {
      prep.state = "failed";
      console.warn("The next shot's grass wasn't made ready:", err);
    } });
  }

  // The quiet moments' steps for it: wait for the other core (never while a
  // ball flies: nothing runs then), make the meshes out of sight, send them
  // to the card. A late one is shown as soon as it's made.
  *standSteps(prep) {
    const mine = () => this.standPrep === prep || this.standTeePrep === prep;
    while (!prep.job.done && mine()) yield WAIT;
    if (!mine()) return;
    // (No answer - not the page's hole, the core given up: the set-up makes
    // it there and then, as it always did.)
    const got = result(prep.job);
    if (!got) {
      prep.state = "failed";
      return;
    }
    prep.arrays = got;
    prep.state = "back";
    yield "the next shot's grass back";
    if (!mine()) return;
    this.standMake(prep);
    yield "the next shot's grass made";
    if (prep.late && this.standPrep === prep && this.hole === prep.hole) {
      this.standShow(prep);
      return;
    }
    // Sent to the card out of sight, so nothing's sent as it's shown.
    for (const h of prep.hidden) {
      if (!mine() || prep.taken) return;
      yield* sendSteps(this.renderer, this.scene, this.camera, h);
    }
  }

  // The meshes made from the arrays, in their hole's world but out of
  // sight (look/gpuprep.js hideInScene) - timed, for whether the next can
  // be made as a shot's set up (nearly).
  standMake(prep) {
    const t0 = performance.now();
    const { nest, long } = prep.arrays;
    prep.nest = nest ? nestFrom(nest) : null;
    prep.long = long ? longGrassFrom(long) : null;
    for (const o of [prep.nest, prep.long]) if (o) prep.hidden.push(hideInScene(prep.world, o));
    prep.arrays = null;
    prep.state = "built";
    this.standMakeMs = performance.now() - t0;
  }

  // Brought out of sight (gpuprep.js showHidden): the meshes as they're
  // to be shown.
  standOut(prep) {
    prep.taken = true;
    for (const h of prep.hidden) showHidden(h);
    prep.hidden = [];
  }

  // A late arrival shown: the stand's grass on the hole (this.nest,
  // this.longGrass), grown up from the ground.
  standShow(prep) {
    this.standOut(prep);
    dropNest(this.nest);
    dropLongGrass(this.longGrass);
    this.nest = prep.nest;
    this.longGrass = prep.long;
    if (prep.nest || prep.long) {
      STAND_RISE.value = 0;
      this.standRiseFrom = performance.now();
    }
    mirrorsChanged();
  }

  // What a shot's set up at `ball` finds of its grass (sim/standprep.mjs
  // standAnswer) - asked once a set-up (growNest asks, growLongGrass reads
  // it): ready or nearly, shown now; late, asked for now and shown as it
  // comes; none, made there and then. Returns { ball, answer, nest, long }:
  // the meshes to show now (ready, nearly), for growNest and growLongGrass
  // to take.
  standTake(ball) {
    // (This hole's next shot's, or - a hole's first - its tee's.)
    const tee = this.standTeePrep ?? null;
    const own = this.standPrep ?? null;
    const prep = tee && tee.hole === this.hole && sameSpot(tee.spot, ball) ? tee : own;
    STAND_RISE.value = 1;
    this.standRiseFrom = null;
    const answer = standAnswer({ prep, hole: this.hole, spot: ball, cores: this.standCores(), lastMakeMs: this.standMakeMs ?? Infinity });
    const taken = (this.standTaken = { ball, answer, nest: null, long: null });
    if (answer === "ready" || answer === "nearly") {
      this.idleWork?.cancel(prep === tee ? "stand-tee" : "stand-prep");
      if (answer === "nearly") this.standMake(prep);
      this.standOut(prep);
      taken.nest = prep.nest;
      taken.long = prep.long;
      if (prep === tee) this.standTeePrep = null;
      else this.standPrep = null;
    }
    // (The tee's made ready for a hole that's neither this one nor the one
    // built ahead any more - the round moved on another way - let go of.)
    if (tee && tee.hole !== this.hole && tee.hole !== this.prebuilt?.hole && tee.hole !== this.prebuilding?.hole) this.standLetGo("standTeePrep");
    // Late: what's under way for this very spot taken over, to be shown
    // when it comes - or, with nothing for it, asked for now.
    const under = answer === "late" && prep && prep.hole === this.hole && sameSpot(prep.spot, ball) && prep.state !== "failed" ? prep : null;
    if (under) this.standResume(under);
    else if (answer === "late") this.standBegin(ball, { late: true });
    else this.standLetGo();
    return taken;
  }

  // The work under way for a spot (another core's answer awaited, or back
  // and not yet made into meshes) taken over by a set-up there that found it
  // late: shown as soon as it's made, rather than asked for again.
  standResume(old) {
    this.idleWork?.cancel(old === this.standTeePrep ? "stand-tee" : "stand-prep");
    if (old === this.standTeePrep) this.standTeePrep = null;
    else this.standPrep = null;
    this.standLetGo();
    const prep = { ...old, late: true, nest: null, long: null, hidden: [] };
    this.standPrep = prep;
    this.standQueue(prep, "stand-prep");
  }

  // What was made ready let go of, unshown (another spot, another hole):
  // this hole's next shot's (standPrep), or the tee's (standTee).
  standLetGo(which = "standPrep") {
    const prep = this[which];
    this[which] = null;
    this.idleWork?.cancel(which === "standTeePrep" ? "stand-tee" : "stand-prep");
    if (!prep || prep.taken) return;
    for (const h of prep.hidden) dropHidden(h.root.parent ?? prep.world, h);
    prep.hidden = [];
    dropNest(prep.nest);
    dropLongGrass(prep.long);
    prep.nest = prep.long = null;
  }

  // Each frame (course.js update): a late arrival growing up from the
  // ground.
  standEase() {
    if (this.standRiseFrom == null) return;
    const k = riseAt(performance.now() - this.standRiseFrom);
    STAND_RISE.value = k;
    if (k >= 1) this.standRiseFrom = null;
  }
}
