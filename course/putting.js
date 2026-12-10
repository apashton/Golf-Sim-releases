// Putting guidance on a course's green: getting a putt ready, the ideal line, the putt lines, the flag and the distance markers; the green's grid and slope shading.
// Part of CourseMode (course.js), split out of it: these methods are
// added to CourseMode.prototype there and run with `this` the course.

import { playsLike } from "../sim/weather.mjs";
import * as THREE from "three";
import { distanceToPin } from "../sim/courseplay.mjs";
import { FOOT } from "../sim/putting.mjs";
import { GreenGrid, slopeShade } from "../greengrid.js";
import { distanceMarks, COURSE_MARKERS, slopeSmoothing } from "../sim/greenread.mjs";
import { setFlagLook, toWorld } from "../scenery.js";
import { flagFor, flagLook } from "../sim/flagstick.mjs";
import { grainWords } from "../sim/rolls.mjs";
import { clearGroup } from "../look/dispose.js";
import { readLine } from "../look/readline.js";
import { clearOfTrees } from "../view.js";
import { courseGreen, lineFiguresSteps, lineText, feedbackText, idealLineSteps, idealText, Stepper } from "../sim/puttguide.mjs";
import { roughPutt } from "../sim/puttread.mjs";
import { holeProbe } from "../sim/holesite.mjs";
import { offload, canOffload } from "../look/offload.js";
import { puttLine } from "../puttline.js";
import { lookZone, greenLook, lookChips, chipPressed, lookToggled, lookWords, greenBox } from "../sim/greenlook.mjs";
import { readsWords } from "../sim/netrules.mjs";
import { saveSetting } from "../util.js";
import { BALL_R, PUTT_BALL_R } from "../course.js";
import { greenShadeBox, greenSampleSteps, greenReach, worldReach, guardedInside } from "../sim/greensamples.mjs";

export class CoursePutting {
  // On the green: the line from the ball to the cup as figures (how much
  // uphill or downhill, what it plays like) and the ideal line, kept by
  // where they're from - the figures first. Worked out on another core
  // (sim/puttread.mjs) where there is one, else a little each frame here
  // (update). (Worked out all at once, the figures stopped the picture for
  // most of a second on a phone as each ball came onto the green; a
  // little each frame, every frame there was held up for some seconds -
  // each try is a whole roll.) Off the green, none - unless the putter's
  // picked there (course.js putting): read rolling over its grass first
  // (sim/puttguide.mjs courseGreen).
  preparePutt() {
    const r = this.me;
    this.puttGuide = null;
    if (!r || r.done || !this.putting || this.round.done) {
      this.sections.setPutt(null);
      this.drawIdeal();
      return;
    }
    const guide = this.puttGuideAt(r.ball);
    const { cg } = guide;
    guide.from = [...r.ball];
    guide.struck = false;
    this.puttGuide = guide;
    this.drawIdeal();
    // The line to look along a section at a time, in the putt's own frame
    // (heights from the hole's green); back to the view behind the ball,
    // wherever that is when it's asked for; never in a tree or a bank.
    this.sections.setPutt({
      green: cg.green,
      distance: cg.distance,
      toWorld: (x, y, z, out) => {
        const [hx, hz] = cg.toHole(x, z);
        return toWorld(hx, y, hz, out);
      },
      address: () => ({ position: this.camWant.clone(), look: this.lookWant.clone() }),
      adjust: (position, look) => {
        this.keepAboveGround(position, 0.8);
        clearOfTrees(this.cameraTrees, position, look);
      },
    });
  }

  // The putt's read from `ball` on this hole's green, kept by where it's
  // from (ideals) - set going if it isn't there or on its way: by
  // preparePutt as a putt's set up, or (course/greenahead.js) in the pause
  // after the ball stops there, so the set-up finds it asked for already.
  puttGuideAt(ball) {
    const hole = this.hole;
    const key = [this.course.id, this.round.index, ball[0].toFixed(3), ball[1].toFixed(3), hole.green.stimp].join(":");
    const known = this.ideals.get(key);
    const cg = known?.cg ?? courseGreen(hole, ball);
    const guide = known ?? { key, cg, fig: null, ideal: null };
    if (!(guide.fig && guide.ideal) && !guide.away?.length) this.readPutt(guide, ball);
    this.ideals.set(key, guide);
    return guide;
  }

  // The putt's read set going (preparePutt): on another core where it can
  // be - the figures and then the ideal line, each back as it's done
  // (stepIdeal) - else here, a little each frame.
  readPutt(guide, ball) {
    const hole = this.hole;
    const site = canOffload() ? this.offloadSite() : null;
    guide.away = null;
    if (site) {
      const probe = holeProbe((x, z) => this.heightAt(x, z), (x, z) => hole.lieAt(x, z), hole.layout);
      const ask = { site, probe, ball: [...ball], cup: { x: hole.cup.x, z: hole.cup.z, r: hole.cup.r }, stimp: hole.green.stimp };
      guide.away = [];
      if (!guide.fig) guide.away.push({ part: "fig", job: offload("puttRead", { part: "figures", ...ask }, { quick: true }) });
      if (!guide.ideal) guide.away.push({ part: "ideal", job: offload("puttRead", { part: "ideal", ...ask }, { quick: true }) });
    }
    this.readHere(guide);
  }

  // The read's parts not on their way from another core worked out here,
  // a little each frame.
  readHere(guide) {
    const { cg } = guide;
    const away = (part) => guide.away?.some((a) => a.part === part);
    const had = !!(guide.figJob || guide.job);
    guide.figJob = guide.fig || away("fig") ? null : (guide.figJob ?? new Stepper(lineFiguresSteps(cg.green, cg.distance)));
    guide.job = guide.ideal || away("ideal") ? null : (guide.job ?? new Stepper(idealLineSteps(cg.green, cg.distance, { holeRadius: this.hole.cup.r })));
    // (Counted for a report: reads the page works out itself.)
    if (!had && (guide.figJob || guide.job)) this.pageReads = (this.pageReads ?? 0) + 1;
  }

  // The read's parts from another core taken in as they come back - any
  // that couldn't be done there (no core after all, a hole that wasn't
  // this one) worked out here instead. One that's slow is waited for,
  // never taken over here: a step of a read is a whole roll, which can't
  // be split between frames, and worked out here a long putt's read held
  // frame after frame for a tenth of a second (#648) - the putt meanwhile
  // has its stand-in (plannedPutt), or its figures at once when struck
  // (puttFigures).
  takeRead(g) {
    let took = false;
    for (const a of [...g.away]) {
      if (!a.job.done) continue;
      g.away.splice(g.away.indexOf(a), 1);
      const ok = a.job.done && !a.job.error;
      if (!ok && a.job.error && !["no worker", "worker stopped"].includes(a.job.error.message)) console.warn("The putt's read was worked out on the page instead:", a.job.error);
      if (ok && a.part === "fig") g.fig ??= a.job.value;
      if (ok && a.part === "ideal") g.ideal ??= a.job.value;
      took ||= ok;
      if (!ok) this.readHere(g);
    }
    if (!took) return;
    if (g.ideal) {
      this.drawIdeal();
      this.render();
    }
    this.onChange?.();
  }

  // A little more of the figures' and then the ideal line's search, each
  // frame, until they're done; the words over the picture follow.
  stepIdeal() {
    const g = this.puttGuide;
    if (g?.away?.length) this.takeRead(g);
    if (g?.figJob) {
      if (!g.figJob.run(4)) return;
      g.fig = g.figJob.value;
      g.figJob = null;
      this.onChange?.();
      return;
    }
    if (!g?.job) return;
    if (!g.job.run(4)) return;
    g.ideal = g.job.value;
    g.job = null;
    this.drawIdeal();
    this.render();
    this.onChange?.();
  }

  // The steady test putt here, { speedMph, hla } (sim/courseplay.mjs
  // readPutt: the same ideal line), from the putt's own read: until that's
  // there, straight at the hole at what it plays like (sim/puttread.mjs
  // roughPutt: { feet, hla, rough }) once the figures are in - or, with
  // now (a swing's begun), at its distance even before them - else null.
  // Never the read finished at once: on a phone that held the swing up
  // for seconds. The swing pad's flag mark.
  plannedPutt({ now = false } = {}) {
    const g = this.puttGuide;
    if (!g || g.struck || !this.putting || this.flying) return null;
    if (g.ideal) return { speedMph: g.ideal.speedMph, hla: g.ideal.hla };
    return g.fig || now ? roughPutt(g.fig, g.cg.distance) : null;
  }

  // The read's ideal line if it's in, for a test putt from this ball (else
  // the test putt reads it itself).
  puttIdealNow(ball) {
    const g = this.puttGuide;
    if (!g?.ideal || g.struck || g.from[0] !== ball[0] || g.from[1] !== ball[1]) return null;
    return g.ideal;
  }

  // The putt's figures now, finished at once if they're still being
  // worked out (the putt's been struck before they were) - or, still on
  // their way from another core, worked out here.
  puttFigures() {
    const g = this.puttGuide;
    if (!g) return null;
    if (g.away?.length) this.takeRead(g);
    if (!g.fig && g.away?.some((a) => a.part === "fig")) {
      g.away = g.away.filter((a) => a.part !== "fig");
      this.readHere(g);
    }
    if (g.figJob) {
      g.fig = g.figJob.finish();
      g.figJob = null;
    }
    return g.fig;
  }

  // Whether the ideal line shows: before the putt with the setting at
  // "before and after"; after it, at either.
  get idealShowing() {
    const g = this.puttGuide;
    if (!g?.ideal || puttLine.level === "off") return false;
    if (g.struck) return !this.flying;
    // Online with line reads counted: before the putt only once one's been
    // spent on it (T), whatever the setting.
    if (this.me?.reads) return this.me.reads.at === g.key && !this.flying && !this.me.done;
    return puttLine.level === "always" && !this.flying && !this.me?.done;
  }

  // The ideal line on the green: a dashed line from the ball into the cup,
  // and a bead level with the hole where to aim to start it on it.
  drawIdeal() {
    if (!this.idealGroup) return;
    clearGroup(this.idealGroup);
    const g = this.puttGuide;
    if (!this.idealShowing || !g.ideal.path.length) return;
    const lift = (x, z) => this.heightAt(x, z) + 0.01;
    const pts = g.ideal.path.map(([x, z]) => {
      const [hx, hz] = g.cg.toHole(x, z);
      return toWorld(hx, lift(hx, hz), hz);
    });
    // (Dashes a few pixels wide all the way to the hole: look/readline.js.)
    this.idealGroup.add(readLine(pts));
    const [ax, az] = g.cg.toHole(g.cg.distance, g.ideal.aim);
    const bead = new THREE.Mesh(new THREE.SphereGeometry(0.03, 12, 8), new THREE.MeshBasicMaterial({ color: 0x4cc9f0 }));
    toWorld(ax, lift(ax, az) + 0.02, az, bead.position);
    this.idealGroup.add(bead);
  }

  // The guide lines for the green: the slope and plays-like before a putt,
  // how the last putt's pace compared after it (always), and the ideal
  // line with it on.
  puttLines() {
    const p = this.me;
    const r = this.round;
    if (!p || !r?.hole || r.finished) return [];
    const g = this.puttGuide;
    const lines = [];
    // What it plays like only with that help on (puttline.js): otherwise
    // the pace is the player's to judge, and said after the putt.
    if (g?.fig && !p.done) lines.push(lineText(g.fig, { playsLike: puttLine.playsLike }));
    // Which way the green's grain runs along this putt (sim/rolls.mjs).
    if (g && !p.done && !g.struck && this.hole?.green.grain) lines.push(`Grain: ${grainWords(this.hole.green.grain, g.cg.heading)}`);
    // Online with line reads counted: how many are left, before the putt.
    if (g && !p.done && !g.struck && p.reads) lines.push(readsWords(p.reads, g.key));
    if (p.puttFeedback && !this.flying) lines.push(feedbackText(p.puttFeedback));
    if (this.idealShowing) lines.push(idealText(g.ideal));
    // Looking from a stop along the line: where it is, its heights, its slope.
    if (!this.flying) lines.push(...this.sections.lines());
    return lines;
  }

  // The putter picked off the green, or put away again (course.js
  // setClub): set up for the putt as on the green - its read and ideal
  // line, the flag, the others' balls putting-size, the low view behind
  // the ball - or for the shot again. (The grid and the slope shading stay
  // the green's own: course/holescenery.js.)
  puttingChanged() {
    this.showFlag();
    this.drawMarkers();
    this.showGrid();
    this.showShade();
    this.preparePutt();
    this.placeCamera(false);
  }

  // ---- The green's layout on screen (sim/greenlook.mjs) --------------------------------

  // Where the ball is, for it: "on" (the green's read by itself), "near"
  // (within 40 yards: its switches offered), "far" (Shift + G).
  lookZone() {
    const r = this.me;
    if (!this.round?.hole || !r?.ball) return "far";
    return lookZone({ read: this.greenRead, toPin: this.yardsToPin });
  }
  // What's drawn now: { grid, shade, whole }.
  lookNow() {
    if (!this.round?.hole || !this.me?.ball) return { grid: false, shade: false, whole: false };
    return greenLook(this.lookZone(), this.settings, { far: this.farLook === this.round.index });
  }
  // The switches over the picture (Grid, Colours): there while there's a
  // shot to play from on the green or within 40 yards of the pin - not
  // while a ball's flying, a hole's done, or something else is up.
  renderLook() {
    const el = this.lookEl;
    if (!el) return;
    const r = this.round;
    const waiting = !!r?.hole && !r.finished && !r.done && !this.me?.done && !this.flying && !this.flyover && !this.lookDown && !this.relief && !r.pending && r.pick == null;
    const chips = waiting ? lookChips(this.lookZone(), this.settings) : [];
    el.hidden = !chips.length;
    if (!chips.length) return;
    const html = `<span class="gl-name">Green</span>${chips.map((c) => `<button type="button" data-look="${c.id}" class="${c.on ? "on" : ""}" aria-pressed="${c.on}" title="${c.title}">${c.label}</button>`).join("")}`;
    if (el.innerHTML !== html) el.innerHTML = html;
    this.placeLook();
  }
  // At the top of the picture in the middle - and under whatever of the
  // game's own words reaches there (the top row's plates, the note of the
  // hole and the lie, which can run to the middle): never over them. (Again
  // once those words are drawn: app.js refreshOverlay.)
  // Placed as the next frame's drawn, once however often it's asked for
  // before it: asked as the switches are drawn, as the panel is and as the
  // words over the picture are, each after its own writes to the page, a
  // shot's set-up had the page laid out three times over to read where the
  // words were (docs/WEEK-PLAN.md C4) - once is the frame's own layout.
  placeLook() {
    if (typeof requestAnimationFrame !== "function") return this.placeLookNow();
    if (this.lookPlacing) return;
    this.lookPlacing = requestAnimationFrame(() => {
      this.lookPlacing = null;
      this.placeLookNow();
    });
  }
  placeLookNow() {
    const el = this.lookEl;
    if (!el || el.hidden) return;
    const host = el.parentElement?.getBoundingClientRect();
    const mine = el.getBoundingClientRect();
    if (!host || !mine.width) return;
    let top = 8;
    for (const n of el.parentElement.querySelectorAll(".bay-top > *, .bay-note")) {
      const r = n.offsetParent ? n.getBoundingClientRect() : null;
      if (!r?.width || !r.height || r.top - host.top > 160) continue;
      if (r.right > mine.left - 8 && r.left < mine.right + 8) top = Math.max(top, r.bottom - host.top + 6);
    }
    el.style.top = `${Math.round(top)}px`;
  }
  // The read drawn again as it now is (the grid, the shading, the switches).
  lookChanged() {
    this.showGrid();
    this.showShade();
    this.renderLook();
    // (The panel's boxes are the same settings.)
    const $ = (id) => this.panel?.querySelector(id);
    if ($("#course-grid")) $("#course-grid").checked = !!this.settings.grid;
    if ($("#course-shade")) $("#course-shade").checked = !!this.settings.shade;
    this.onChange();
  }
  // A switch pressed.
  pressLook(id) {
    const change = chipPressed(this.lookZone(), this.settings, id);
    if (!change) return;
    Object.assign(this.settings, change);
    saveSetting("course", this.settings);
    this.lookChanged();
  }
  // Shift + G: the green's grid and colours on or off, from wherever the
  // ball is - from far off too, for the hole being played.
  toggleLook() {
    if (!this.round?.hole || this.round.finished) return;
    const zone = this.lookZone();
    const out = lookToggled(zone, this.settings, this.farLook === this.round.index);
    if (out.settings) {
      Object.assign(this.settings, out.settings);
      saveSetting("course", this.settings);
    } else this.farLook = out.far ? this.round.index : null;
    this.lookChanged();
    this.onToast(lookWords(zone, out.on), 2200, { quick: true });
  }

  // The grid over the green, while it's read (course.js greenRead:
  // putting, on the green or off it, or on the fringe with any club):
  // squared to the line from the ball to the hole, or (alongAim) to the
  // aim - the aim turned and left there a moment (sim/greenread.mjs
  // regridDue).
  showGrid({ alongAim = false } = {}) {
    if (this.grid) {
      this.world.remove(this.grid.group);
      this.grid.dispose();
      this.grid = null;
    }
    const look = this.lookNow();
    if (!look.grid) return;
    const r = this.me;
    this.gridAim = r.aim;
    this.aimTurnedAt = performance.now();
    const options = this.gridOptions(r.ball, { look, aim: alongAim ? r.aim : null });
    // (Its sums made in the pause after the ball stopped here, for these very
    // options, where they were: course/greenahead.js.)
    this.grid = new GreenGrid(options, this.gridAheadFor(options));
    this.world.add(this.grid.group);
  }

  // What the grid's laid from for a ball at `ball` ([x, z], the hole's), as
  // `look` (lookNow) has it: squared to the putt, from the ball towards the
  // hole - or, with `aim`, along it - and big enough to cover the whole
  // green whichever way that points. With `key`: the numbers it's made
  // from, so a grid made ahead is known to be this one.
  gridOptions(at, { look, aim = null }) {
    const L = this.hole.layout;
    const ball = toWorld(at[0], 0, at[1]);
    const toCup = Math.hypot(this.hole.cup.x - at[0], this.hole.cup.z - at[1]) || 1;
    const cup = aim != null ? toWorld(at[0] + Math.cos(aim) * toCup, 0, at[1] + Math.sin(aim) * toCup) : toWorld(this.hole.cup.x, 0, this.hole.cup.z);
    const g = toWorld(L.green.x, 0, L.green.z);
    const reach = Math.hypot(g.x - ball.x, g.z - ball.z) + Math.max(L.green.rx, L.green.rz) + 1;
    // Its heights and slopes from the green's samples once they're made
    // (greenSamplesSoon), else asked of the hole; and the hole asked
    // whether a spot's on the green only where a green can be, of those
    // its square reaches (sim/greensamples.mjs) - nothing past `reach`
    // either way across or along, whichever way it's squared.
    const samples = this.hole.greenSamples ?? null;
    const within = worldReach(greenReach(L), [ball.x, ball.z], reach * Math.SQRT2);
    const options = {
      heightAt: samples?.heightAt ?? this.worldHeight,
      gradientAt: samples?.gradientAt ?? this.worldGradient,
      inside: guardedInside((wx, wz) => this.hole.onGreen(-wz, wx), within),
      within,
      // (Looked at from off the green: laid only where the green is, however
      // far the ball - and all of it in full: sim/greenlook.mjs.)
      bounds: look.whole ? greenBox([ball.x, ball.z], [cup.x, cup.z], [g.x, g.z], Math.max(L.green.rx, L.green.rz) + 1) : { x0: -reach, x1: reach, z0: -reach, z1: reach },
      whole: look.whole,
      origin: [ball.x, ball.z],
      toward: [cup.x, cup.z],
      stimp: this.settings.stimp,
      // A distance mark every 5 ft to the hole, then every 10.
      marks: distanceMarks(distanceToPin(this.hole, at) / FOOT),
      // Markers only along the putt: over a whole green they speckled it
      // everywhere, faint as each one was. On real ground each reads the
      // slope smoothed over a couple of metres, so it shows the way the
      // green falls rather than the survey's roughness (sim/greenread.mjs).
      keep: COURSE_MARKERS,
      smooth: slopeSmoothing(this.hole.green.terrain?.cell),
      // Coloured by how steep, or plain (puttline.js gridColours).
      colours: () => puttLine.gridColours,
    };
    // (What it's made from, as numbers - the hole's own heights or its
    // green's samples, which give the same: sim/greensamples.mjs.)
    const key = JSON.stringify({ o: options.origin, t: options.toward, b: options.bounds, w: options.within, whole: options.whole, stimp: options.stimp, marks: options.marks, keep: options.keep, smooth: options.smooth, samples: !!samples });
    return Object.assign(options, { key });
  }

  // The green's heights and slopes sampled once a hole, in the quiet
  // moments as the hole comes up (sim/greensamples.mjs): what the grid is
  // laid from and the shading made from, so a set-up on the green asks the
  // hole for none of them (docs/STEADY-FRAMES-PLAN.md 1.2a). A few
  // milliseconds a step, ahead of the next hole's building; kept with the
  // hole (a hole kept for its replay keeps them). Until they're made, the
  // grid and shading ask the hole as they always did.
  greenSamplesSoon() {
    const q = this.idleWork;
    const hole = this.hole;
    if (!q || !hole?.layout?.green || hole.greenSamples) return;
    q.add({
      id: "green-samples",
      priority: 1,
      steps: () => this.greenSampleSteps(hole),
      done: (s) => {
        if (s && this.hole === hole) hole.greenSamples = s;
      },
      failed: (err) => console.warn("The green's heights weren't sampled ahead:", err),
    });
  }
  *greenSampleSteps(hole) {
    const it = greenSampleSteps({ heightAt: this.worldHeight, gradientAt: this.worldGradient, inside: (wx, wz) => hole.onGreen(-wz, wx), box: greenShadeBox(hole.layout.green) });
    for (;;) {
      // (Another hole come up meanwhile: let go.)
      if (this.hole !== hole) return null;
      const r = it.next();
      if (r.done) return r.value;
      yield r.value;
    }
  }

  // The green tinted by how steep it is (greengrid.js slopeShade), while
  // it's read (greenRead) and the setting's on: made the first time it's
  // wanted on a hole, and kept with it - from the green's samples once
  // they're made (greenSamplesSoon: the same numbers), else asking the hole.
  showShade() {
    const look = this.lookNow();
    const on = look.shade;
    if (on && !this.shade && this.hole) {
      // (Made in the pause after the ball stopped, for this hole and these
      // samples, where it was: course/greenahead.js.)
      this.shade = this.shadeAheadFor() ?? slopeShade(this.shadeOptions());
      this.world.add(this.shade);
    }
    if (this.shade) {
      this.shade.visible = on;
      // Faint beyond this putt's channel, as the grid is - looked at from
      // off the green, all of it in full.
      if (on) {
        const r = this.me;
        const ball = r?.ball && !look.whole ? toWorld(r.ball[0], 0, r.ball[1]) : null;
        const cup = toWorld(this.hole.cup.x, 0, this.hole.cup.z);
        this.shade.userData.setChannel(ball ? [ball.x, ball.z] : null, [cup.x, cup.z]);
      }
    }
  }

  // What the shading's made from, on this hole.
  shadeOptions() {
    const { bounds, cell } = greenShadeBox(this.hole.layout.green);
    return { heightAt: this.worldHeight, gradientAt: this.worldGradient, inside: (wx, wz) => this.hole.onGreen(-wz, wx), bounds, cell, samples: this.hole.greenSamples?.shade };
  }

  // The flag for the player to play (sim/flagstick.mjs): in for a shot
  // from off the green, out for a putt from any distance - taken out as
  // the putt's set up, so the hole's shadow map is drawn again then, once a
  // green, and never in a putt's flight (docs/STEADY-FRAMES-PLAN.md 1.2a).
  showFlag() {
    if (!this.me?.ball || !this.hole) return;
    this.flagPlan = flagFor({ putting: this.putting });
    setFlagLook(this.flag, flagLook(this.flagPlan));
  }

  // The other players' balls: a small ball in each one's colour where it
  // lies, on a thin stick with a bead on top so it can be picked out from
  // down the fairway. Putting, with the camera down by the ball, just the
  // ball, putting-size, so nothing stands in the line - and the ball alone
  // for a friend watched from behind it (course/watch.js). Nobody's marker
  // shows before they've teed off, or once they've finished.
  drawMarkers() {
    if (!this.markers) return;
    for (const m of this.markers.children) m.traverse((o) => (o.geometry?.dispose(), o.material?.dispose()));
    this.markers.clear();
    const r = this.round;
    if (!this.multi) return;
    const green = this.putting;
    r.players.forEach((p, i) => {
      // (Another bay's ball still flying is drawn as it flies.)
      if (i === r.turn || p.done || !p.strokes || p.inFlight) return;
      // A scramble: a ball each for the shots hit from the team's ball,
      // one for the team's ball itself.
      if (r.scr && !this.scrambleMarker(i)) return;
      const mat = new THREE.MeshLambertMaterial({ color: p.colour, emissive: p.colour, emissiveIntensity: 0.35 });
      const rad = green ? PUTT_BALL_R : BALL_R;
      const g = new THREE.Group();
      const bead = new THREE.Mesh(new THREE.SphereGeometry(rad, 16, 12), mat);
      bead.position.y = rad;
      bead.castShadow = true;
      // Kept about the same size on screen as the camera moves (update):
      // only where it stands redraws the shadow map (look/shadowwatch.js).
      bead.userData.shadowLoose = true;
      bead.userData.shadowNear = true;
      g.add(bead);
      if (!green && p !== this.watching) {
        const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.4, 6), mat);
        stick.position.y = 0.7;
        const top = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 8), mat);
        top.position.y = 1.45;
        g.add(stick, top);
      }
      toWorld(p.ball[0], this.heightAt(...p.ball), p.ball[1], g.position);
      // How near it keeps its size from (see update): a ball on the green
      // has to show from across it.
      g.userData.near = green ? 3 : 12;
      this.markers.add(g);
    });
  }
}
