// Last One Holing on your own (docs/LAST-ONE-HOLING-PLAN.md, step 1): you
// against 7 to 99 made-up golfers, everyone playing the hole at once, the
// worst scores on it going out each hole. The referee (sim/knockoutroom.mjs)
// runs it on this PC: it's told when your hole's up, each stroke and your
// score, and says who's out; the made-up golfers' holes come from its seed.
// This part starts the round, keeps the referee up to date (a quarter-second
// tick), holds the next hole until the hole's closed, shows your own clock
// and the two lists over the picture, and the card when you're out.
// Part of CourseMode (course.js), split out of it: these methods are
// added to CourseMode.prototype there and run with `this` the course.

import { cleanKnockoutSettings, settingsWords, ordinal, toParWords, KNOCKOUT_SETTINGS, WHO, CLOCK_WAYS, GOLFERS_RANGE, holesFor, moveAllTimes } from "../sim/knockout.mjs";
import { newRoom, openHole, holeUp, stroke, finished, tick, alive, view, placeOf, playOut, realLeft, skipToLast, watch, openExtra, openPin, pinShot, holeTimeLeft } from "../sim/knockoutroom.mjs";
import { saveSetting, loadSetting, esc } from "../util.js";
import { setHtml } from "../domwrite.js";
import { YARD } from "../sim/flight.mjs";
import { FOOT } from "../sim/putting.mjs";
import { teeSpot } from "../sim/tees.mjs";
import * as THREE from "three";
import { toWorld } from "../scenery.js";
import { EYE } from "../sim/eye.mjs";
import { clearOfTrees } from "../view.js";
import { crowdColour } from "./crowd.js";
import { watchDrift } from "../sim/knockoutshots.mjs";

const dir = new THREE.Vector3();
const flag = new THREE.Vector3();
const side = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

const TICK_MS = 250;
// How long the cut's said big over the picture (knockoutCut), ms.
const CUT_MS = 4000;
// By "Out as it stands" when someone level on the hole is in it: ties on a
// hole are split on the round so far once 12 or fewer are left
// (sim/knockout.mjs knockedOut).
const COUNTBACK_WORDS = " · level on the hole: the round so far decides";
// And when the field's behind pace and a tie's split by who took longest
// over the hole (sim/knockout.mjs knockedOut, the last tie-break).
const PACE_WORDS = " · level: the slowest over the hole go";

// How far box b (a sign) must move down to sit `gap` px clear below box a
// (the clock's bar) - both { left, right, top, bottom } - where the two
// overlap side to side; 0 when it's clear already or beside it.
export function clearBelow(a, b, gap = 8) {
  if (b.right <= a.left || b.left >= a.right) return 0;
  if (b.top >= a.bottom + gap || b.bottom <= a.top) return 0;
  return a.bottom + gap - b.top;
}
const YOU = "you";
// Names shown in each list over the picture (about 19 fit at 1920 x 1080), and
// in the zone, the nearest the line.
const LEFT_ROWS = 19;
const RIGHT_ROWS = 12;
const ZONE_ROWS = 5;
const now = () => performance.now() / 1000;
// Whose the referee says this PC is: you on your own; with friends, your
// id in the room (course/knockoutnet.js).
const meOf = (ko) => ko?.me ?? YOU;
// The open hole finished at once, the field as their clocks would have had it.
function playOutHole(room) {
  const H = room.hole;
  const end = Math.max(...Object.values(H.at).map((a) => a.ends ?? a.deadline ?? 0)) + 1;
  tick(room, Math.max(end, H.opens + 1e4));
}
// A finished hole's score as the knockout counts it: net of handicap
// strokes. Where a stroke's given, the strokes taken (a gimme counted) are
// said too - "3 · −1 net" - so a net score never reads as a missing stroke.
const scoreWords = (p) => (p.real && p.given && p.gross != null ? `${p.gross} · ${toParWords(p.net)} net` : toParWords(p.net));
// The round's own tee on the hole (course.js teeAt, without knockoutTeeAt).
const teeSpotOf = (course, r) => teeSpot(r.hole.layout?.teeSpots, r.tees).at;
const clockWords = (s) => (Number.isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}` : "no clock");

export class CourseKnockout {
  // ---- Starting one ---------------------------------------------------------------

  knockoutSettings() {
    return cleanKnockoutSettings(loadSetting("knockout", KNOCKOUT_SETTINGS));
  }

  // Plays a knockout on the course picked, with the settings as they are:
  // you (the course's first player) against the made-up golfers.
  async playKnockout() {
    const id = this.settings.courseId;
    if (!id) return this.onToast("Pick a course first", 2500);
    const name = this.players[0] ?? "You";
    if (!(await this.leaveRound("Start Last One Holing?"))) return;
    // Your handicap: your rounds', else one typed in (the plan: the game's
    // own comes first).
    const who = await this.seasonHandicap(name);
    const index = Number.isFinite(who?.index) ? who.index : Number.isFinite(who?.realIndex) ? who.realIndex : null;
    if (index == null) this.onToast("No handicap yet: you play off scratch until your rounds give you one", 4000);
    this.pendingKnockout = { settings: this.knockoutSettings(), seed: (Date.now() & 0xffffff) | 1, name, index };
    this.startRound(id);
  }

  // Called by startRound: the round's knockout, its referee made for the
  // course's holes (as many as it plays).
  knockoutStart(course) {
    const k = this.pendingKnockout;
    this.pendingKnockout = null;
    if (!k) return null;
    const holes = course.holes.slice(0, Math.min(k.settings.holes, course.holes.length));
    const card = holes.map((h) => ({ par: h.spec?.par ?? h.layout?.par ?? 4, yards: h.spec?.yards ?? 0, si: h.spec?.si }));
    // With friends: the room's card and players, its seed - the same copy
    // of the referee as every bay's (course/knockoutnet.js).
    if (k.net) return this.knockoutNetStart(k);
    const room = newRoom({ seed: k.seed, settings: { ...k.settings, holes: card.length === 18 ? 18 : 9 }, card, real: [{ id: YOU, name: k.name, index: k.index }] });
    const ko = { room, me: YOU, start: { ...k, seed: (Date.now() & 0xffffff) | 1 }, struck: 0, el: null, timer: null };
    ko.timer = setInterval(() => this.knockoutTick(ko), TICK_MS);
    this.onToast(`Last One Holing: ${settingsWords({ ...room.settings, golfers: room.n })}. The worst scores on each hole go out`, 5000);
    return ko;
  }

  // The knockout's over for this PC (the round over or another started).
  endKnockout(ko = this.round?.knockout) {
    if (!ko) return;
    clearInterval(ko.timer);
    clearTimeout(ko.afterCut);
    if (ko.net) this.knockoutNetLeave(ko);
    this.crowdDrop(ko);
    ko.el?.remove();
    ko.el = null;
    this.renderKnockoutBox(null);
  }

  // Whether the round's last hole is done (the knockout's over, or its card's
  // holes played): for nextHole and lastOfRound.
  knockoutOver(r = this.round) {
    const ko = r?.knockout;
    return !!ko && (ko.room.over || (!ko.room.sudden && r.index + 1 >= ko.room.card.length));
  }

  // Sudden death's hole next (nextHole asks, as it moves on): the round's
  // place set just before it, wherever it is on the card.
  knockoutToSudden(r = this.round) {
    const ko = r?.knockout;
    if (ko?.sudden?.want && !ko.room.over && !ko.out) r.index = ko.sudden.index - 1;
  }

  // ---- Keeping the referee up to date ------------------------------------------------

  knockoutTick(ko) {
    const r = this.round;
    // (Its round over, or another started: this knockout's done with.)
    if (r?.knockout !== ko || r.finished) return this.endKnockout(ko);
    if (ko.net) return this.knockoutNetTick(ko);
    const room = ko.room;
    const t = now();
    // The next hole opens as it's up on this PC (nobody else's to wait for):
    // your clock and theirs from then.
    if (!room.over && room.h === r.index && r.hole && !this.switching && (room.h === 0 || room.hole?.closed)) {
      openHole(room, t);
      ko.struck = 0;
      this.crowdBuild(ko);
      // Out, and watching: your hole's done before it starts; the round
      // goes on with the field, hole by hole.
      if (ko.out) {
        if (this.me) this.me.done = true;
        r.done = true;
        r.pending = false;
        if (!ko.watching) this.knockoutWatch(this.knockoutPick(), { auto: true });
      } else {
        // (Nobody's ball but yours followed on your own tee: knockoutClosed
        // lets them go; this makes sure.)
        if (ko.watching) this.knockoutWatch(null, { still: true });
        holeUp(room, YOU, t);
      }
    }
    // Sudden death's hole up on this PC: it opens for those level.
    if (ko.sudden?.want && r.index === ko.sudden.index && r.hole && !this.switching && room.hole?.closed && !room.over) {
      ko.sudden.want = false;
      if (room.sudden.stage === "pin") openPin(room, t, ko.sudden.yards ?? this.yardsOf(r.index));
      else openExtra(room, t);
      ko.struck = 0;
      this.crowdBuild(ko);
      holeUp(room, YOU, t);
    }
    const H = room.hole;
    const me = this.me;
    const mine = H && !H.closed && (H.extra || H.pin ? H.index === r.index : H.h === r.index + 1);
    if (mine && me && !ko.out) {
      if (me.strokes > ko.struck) (ko.struck = me.strokes), stroke(room, YOU, me.strokes, t);
      // (Nearest the pin's shot is told as it comes to rest: knockoutPinRest.)
      if (me.done && me.scores[r.index] != null && !H.pin) finished(room, YOU, me.scores[r.index], t);
      // (A ball struck in time counts, wherever it's still rolling: the
      // clock waits for it to stop - but the field plays on meanwhile, the
      // lists kept up, as a bay's copy does: nobody real judged, nothing
      // closed till it's down.)
      this.knockoutEvents(tick(room, t, undefined, { mirror: !!this.flying }));
    } else if (H && !H.closed && ko.out) this.knockoutEvents(tick(room, t));
    // Watching on its own: on to someone worth seeing once they've holed out.
    if (ko.watching && ko.auto && H && !H.closed) {
      const w = H.at[ko.watching];
      if (w && (w.done || w.late)) this.knockoutWatch(this.knockoutPick(), { auto: true });
    }
    this.renderKnockout(t);
  }

  // What the referee said.
  knockoutEvents(events) {
    for (const e of events) {
      if (e.type === "late" && e.id === meOf(this.round?.knockout)) this.knockoutOutOfTime(e);
      if (e.type === "closed") this.knockoutClosed(e);
    }
  }

  // Your time's up with the hole not finished: it's picked up there, and
  // scored one worse than the worst of those who finished.
  // (refused: the room took the hole off you - sim/knockoutnet.mjs's checks -
  // said why, and scored as out of time.)
  knockoutOutOfTime({ refused = null } = {}) {
    const r = this.round;
    const p = this.me;
    if (refused) this.onToast(`${refused} - the room's scored your hole as out of time`, 6000);
    if (!p || p.done) return;
    this.finishHole(p, { text: "Picked up" });
    r.message = refused ? "Hole not counted" : "Out of time";
    if (!refused) this.onToast("Out of time - scored one worse than the worst who finished", 4000);
  }

  // The hole's closed: who's out. You through: on to the next hole once your
  // own's done. You out: the card that says where you came.
  knockoutClosed(e) {
    const r = this.round;
    const room = r.knockout.room;
    const you = placeOf(room, meOf(r.knockout));
    const out = e.out?.length ?? 0;
    // (Your hole done, the green watched: on from it now - knockoutOnGreen.)
    const green = r.knockout.onGreen;
    r.knockout.onGreen = false;
    const onFromGreen = () => green && r.done && this.round === r && !r.finished && this.moveOn();
    // Still in: whoever you were watching is let go as the hole closes, so
    // your next tee is your own ball, not theirs (out, you go on watching
    // the field).
    if (!r.knockout.out && r.knockout.watching) this.knockoutWatch(null, { still: true });
    if (you.out === e.h) {
      this.showKnockoutOut(you);
      onFromGreen();
      return;
    }
    // Out already, watching: on with the field.
    if (r.knockout.out) {
      this.onToast(`Hole ${e.h} closed: ${out ? `${out} out` : "nobody out"} - ${e.left} left`, 3500);
      this.knockoutCut(`Hole ${e.h} closed`, e);
      r.holding = false;
      return this.knockoutAfterCut(() => this.nextHole());
    }
    if (room.over) {
      r.holding = false;
      this.knockoutCardBack();
      if (r.done) this.nextHole();
      return;
    }
    if (room.sudden) return this.knockoutSudden(e);
    this.onToast(`Hole ${e.h} closed: ${out ? `${out} out` : "nobody out"} - ${e.left} left. You're through`, 4000);
    this.knockoutCut("You're through", e);
    // (Said over the green just finished, then on to the next tee - not the
    // next hole straight up under it.)
    const held = r.holding;
    r.holding = false;
    // (The green still the view meanwhile.)
    r.knockout.onGreen = green;
    this.knockoutAfterCut(() => (held ? r.done && this.nextHole() : onFromGreen()));
  }

  // On once the cut's been seen (knockoutCut): CUT_MS on the green just
  // finished, the cut taken down as the round moves on.
  knockoutAfterCut(next) {
    const r = this.round;
    const ko = r.knockout;
    clearTimeout(ko.afterCut);
    ko.afterCut = setTimeout(() => {
      ko.afterCut = null;
      ko.cut = null;
      ko.onGreen = false;
      if (this.round === r && !r.finished && r.knockout === ko) next();
    }, CUT_MS);
  }

  // The cut, said big over the picture for a few seconds (the mode's
  // biggest moment, not only the message bubble's): "You're through",
  // "13 out · 87 left".
  knockoutCut(title, e) {
    const ko = this.round?.knockout;
    if (!ko) return;
    const out = e.out?.length ?? 0;
    ko.cut = { title, line: `${out ? `${out} out` : "Nobody out"} · ${e.left} left`, until: performance.now() + CUT_MS };
    this.renderKnockout();
  }

  // Level, and still in: sudden death's next hole - the extra one, or
  // nearest the pin (again from nearer, nobody on). Your card's scores are
  // kept as the round's own, and put back once it's decided.
  knockoutSudden(e) {
    const r = this.round;
    const ko = r.knockout;
    const S = ko.room.sudden;
    ko.saved ??= this.me.scores.slice();
    const pin = S.stage === "pin";
    const index = pin ? S.pin : S.extra;
    ko.sudden = { index, want: true, yards: pin && S.goes ? S.yards : null, from: r.index };
    const level = alive(ko.room).length - 1;
    const yards = (y) => `${Math.round(y)} yards`;
    const words = !e.extra && !e.pin
      ? `Level on the last with ${level} more: sudden death - the ${ordinal(index + 1)}${S.pin != null ? `, then nearest the pin on the ${ordinal(S.pin + 1)}` : ""}`
      : e.extra && !pin
      ? `Still level: another extra hole - the ${ordinal(index + 1)}`
      : e.extra
      ? `Still level with ${level} more: nearest the pin on the ${ordinal(index + 1)}. On the green beats off it`
      : e.next === ko.room.hole?.yards
      ? `Level on the green - again from ${yards(e.next)}`
      : `Nobody on the green - again from ${yards(e.next)}`;
    this.onToast(words, 6000);
    r.message = words;
    // (A hole's card up while the hole closed: it says what's next now.)
    const eyebrow = this.holeCard?.el.querySelector(".hc-eyebrow");
    if (eyebrow) eyebrow.textContent = this.knockoutNextWords().eyebrow;
    r.holding = false;
    if (r.done) this.nextHole();
  }

  // The hole's card's top line (course.js showHoleCard) once sudden
  // death's on: the hole just played, whatever the round's place has been
  // moved to for the next (knockoutToSudden), and what's next - "Hole 18
  // done · sudden death next: the 10th, an extra hole". Null otherwise.
  knockoutNextWords() {
    const ko = this.round?.knockout;
    const S = ko?.room.sudden;
    if (!S || ko.room.over || ko.out || !ko.sudden?.want) return null;
    const number = (i) => this.course?.holes?.[i]?.spec?.number ?? i + 1;
    const next = S.stage === "pin"
      ? `nearest the pin next: the ${ordinal(number(ko.sudden.index))}${ko.sudden.yards ? `, ${Math.round(ko.sudden.yards)} yards` : ""}`
      : `sudden death next: the ${ordinal(number(ko.sudden.index))}, an extra hole`;
    return { eyebrow: `Hole ${number(ko.sudden.from ?? this.round.index)} done · ${next}` };
  }

  // Sudden death decided: your card back as the round left it.
  knockoutCardBack() {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko?.saved || !this.me) return;
    this.me.scores = ko.saved;
    ko.saved = null;
    ko.sudden = null;
    r.index = ko.room.card.length - 1;
  }

  // Nearest the pin: your tee shot's come to rest (course.js, as any shot
  // does) - on the green or not, and how near - told to the referee, and the
  // hole's over for you. True when it was one (so it's not played on).
  knockoutPinRest(p, res, holed) {
    const r = this.round;
    const ko = r?.knockout;
    const H = ko?.room.hole;
    if (!H?.pin || H.closed || H.index !== r.index || p !== this.me) return false;
    const rest = res.rest ?? p.ball;
    const on = !!res.holed || (!res.penalty && (holed || p.lie === "green"));
    const far = res.holed ? 0 : res.penalty ? 99 : Math.hypot(rest[0] - r.hole.cup.x, rest[1] - r.hole.cup.z);
    if (ko.net) ko.net.send({ op: "rest", on, far, at: this.koNow(ko) });
    else pinShot(ko.room, YOU, { on, far }, now());
    const text = res.holed ? "In the hole!" : on ? `On the green - ${Math.max(1, Math.round(far / FOOT))} ft` : "Off the green";
    // (Ended as a hole picked up, so it's no ace or birdie: the banner
    // says where it stopped - knockoutBanner.)
    ko.pinText = text;
    this.finishHole(p, { text: "Picked up" });
    r.message = text;
    return true;
  }

  // The hole's banner (finishHole asks): nearest the pin's shot, said.
  knockoutBanner(desc) {
    const ko = this.round?.knockout;
    if (!ko?.pinText) return;
    desc.title = ko.pinText;
    desc.subtitle = "Nearest the pin";
    ko.pinText = null;
  }

  // Nearest the pin from nearer than the tee: the ball set down that far
  // from the hole, on the line from the tee (teeAt asks). Null: the tee.
  knockoutTeeAt() {
    const r = this.round;
    const ko = r?.knockout;
    const y = ko?.sudden?.yards;
    if (!y || ko.sudden.index !== r.index || !r.hole) return null;
    const tee = teeSpotOf(this, r);
    const cup = r.hole.cup;
    const dx = tee[0] - cup.x;
    const dz = tee[1] - cup.z;
    const d = Math.hypot(dx, dz);
    const want = y * YARD;
    return d <= want ? tee : [cup.x + (dx / d) * want, cup.z + (dz / d) * want];
  }

  // Your hole's done and the field's still playing it (moveOn asks, before
  // the cart or the card): the camera stays on the green, watching the
  // others putt out, till the hole closes (knockoutClosed moves on). True
  // while it does.
  knockoutOnGreen() {
    const r = this.round;
    const ko = r?.knockout;
    const H = ko?.room.hole;
    if (!ko || ko.out || ko.room.over || !H || H.closed) return false;
    if (!ko.onGreen) {
      ko.onGreen = true;
      r.message = "On the green till the hole closes - tap a name to watch them";
      this.render?.();
    }
    return true;
  }

  // The green from the approach, a little above: where the field putts out.
  greenView(r) {
    const cup = r.hole.cup;
    const tee = this.teeAt();
    let dx = cup.x - tee[0];
    let dz = cup.z - tee[1];
    const d = Math.hypot(dx, dz) || 1;
    dx /= d;
    dz /= d;
    // Back down the hole 18 m and a few to one side, 7 m up.
    const x = cup.x - dx * 18 - dz * 5;
    const z = cup.z - dz * 18 + dx * 5;
    toWorld(cup.x, this.heightAt(cup.x, cup.z), cup.z, flag);
    toWorld(x, this.heightAt(x, z) + 7, z, this.camWant);
    this.keepAboveGround(this.camWant, 3);
    clearOfTrees(this.cameraTrees, this.camWant, flag);
    this.lookWant.copy(flag);
  }

  // Held at the end of a hole until it closes (nextHole asks): the card's
  // button says so. True while holding.
  knockoutHold() {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko || !r.done || r.index < 0) return false;
    const H = ko.room.hole;
    if (!H || H.closed || ko.room.over) {
      r.holding = false;
      return false;
    }
    r.holding = true;
    const b = this.holeCard?.el.querySelector("button[data-act=next]");
    if (b) {
      b.disabled = true;
      b.textContent = "Waiting for the hole to close...";
    }
    return true;
  }

  // Nobody else real to wait for: the hole closed now, the field finishing
  // as its clock would have had them.
  knockoutSkipWait() {
    const ko = this.round?.knockout;
    const H = ko?.room.hole;
    // (Only once your own hole's done: it never runs your clock out.)
    if (!H || H.closed || !(H.at[ko.me]?.done || H.at[ko.me]?.late)) return;
    // (With friends, the room closes it - once nobody real's still playing.)
    if (ko.net) return ko.net.send({ op: "skip" });
    const end = Math.max(...Object.values(H.at).map((a) => (a.ends ?? a.deadline ?? 0))) + 1;
    this.knockoutEvents(tick(ko.room, Math.max(end, now())));
  }

  // You're out: where you came, and who won it (the rest played out at
  // once, from the made-up golfers' scores). Watching comes with the plan's
  // next part; for now the round ends with its card.
  showKnockoutOut(you) {
    const r = this.round;
    const ko = r.knockout;
    const how = you.how === "time" ? " - out of time" : you.how === "load" ? " - the hole didn't load in time" : you.how === "refused" ? " - a hole the room didn't count" : you.how === "pace" ? " - level, but slowest over the hole" : "";
    const room = ko.room;
    // (Short, for the bar and the round's banner: the title says the place,
    // the line under it how - kept apart so neither runs off the screen.)
    const none = room.over && room.sudden && !room.winners.length;
    ko.outPlace = none ? "No winner" : `${ordinal(you.place)} of ${you.of}`;
    ko.outHow = none ? "Nobody found the green from 25 yards" : room.sudden ? "Beaten in sudden death" : `Out on the ${ordinal(you.out)}${how}`;
    ko.outWords = none ? ko.outPlace : `${ko.outHow} - ${ko.outPlace}`;
    ko.out = true;
    r.holding = false;
    // The last hole, or sudden death: nothing left to watch.
    if (room.over || room.sudden) return this.knockoutLeave();
    this.renderKnockout();
  }

  // Out, and done with it: the rest played out at once from the made-up
  // golfers' scores, and the round's card - where you came, who won.
  knockoutLeave() {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko) return;
    const room = ko.room;
    this.knockoutWatch(null);
    // (With friends still playing, it isn't decided yet: only this PC leaves.)
    const going = ko.net && !room.over && realLeft(room);
    if (ko.net) this.knockoutNetLeave(ko);
    if (!room.over && !going) playOut(room);
    this.knockoutCardBack();
    const won = room.field.filter((p) => room.winners?.includes(p.id));
    const winner = going ? "still being played" : won.length ? `won by ${won.map((p) => p.name).join(" and ")}${won.length > 1 ? ", sharing it" : ""}` : "";
    ko.result = { words: ko.outPlace ?? "Left the round", winner: [ko.outHow, winner].filter(Boolean).join(" · ").replace(/^won/, "Won") };
    r.holding = false;
    this.endRound({ ask: false });
  }

  // Out, watching, nobody real left in: every hole but the last played out
  // at once, and on to the last.
  knockoutSkipToLast() {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko?.out || realLeft(ko.room) || ko.room.h >= ko.room.card.length - 1) return;
    // (With friends, the room plays them out: course/knockoutnet.js, as it says so.)
    if (ko.net) return ko.net.send({ op: "last" });
    const H = ko.room.hole;
    if (H && !H.closed) playOutHole(ko.room);
    skipToLast(ko.room);
    this.knockoutWatch(null);
    r.index = ko.room.card.length - 2;
    r.done = true;
    r.holding = false;
    this.nextHole();
  }

  // ---- Watching ------------------------------------------------------------------------

  // Who's worth seeing: still playing, the one nearest the line (the most
  // strokes for their hole so far), else the lead.
  knockoutPick() {
    const ko = this.round?.knockout;
    const v = ko && view(ko.room, ko.me, this.koNow(ko));
    if (!v) return null;
    // (Anyone but you whose ball can be followed: friends too.)
    const can = (p) => p.id !== ko.me && !!ko.crowd?.shots.get(p.id)?.length;
    const playing = v.playing.filter(can);
    if (playing.length) return [...playing].sort((a, b) => b.strokes - a.strokes)[Math.min(1, playing.length - 1)].id;
    return v.finished.find(can)?.id ?? null;
  }

  // Watches a made-up golfer (id), or nobody: the camera behind their ball,
  // and after it in the air. auto: picked by the game (and moved on when
  // they hole out) rather than by you.
  // Your stroke, told to the referee the moment it's struck (course.js, as
  // the stroke's counted): a ball struck in the clock's last second counts.
  knockoutStruck(p, entry) {
    const ko = this.round?.knockout;
    if (!ko || p !== this.me || ko.out) return;
    ko.struck = p.strokes;
    // (With friends: told with its flight, once that's worked out - knockoutFlew.)
    if (ko.net) return this.knockoutNetStruck(ko, p, entry);
    stroke(ko.room, YOU, p.strokes, now());
  }

  // (still: the camera left where it is - the hole's closing, and the next
  // one puts it behind your ball.)
  knockoutWatch(id, { auto = false, still = false } = {}) {
    const ko = this.round?.knockout;
    if (!ko) return;
    ko.watching = id && ko.crowd?.shots.has(id) ? id : null;
    ko.auto = !!ko.watching && auto;
    if (ko.net) ko.net.send({ op: "watch", target: ko.watching });
    else watch(ko.room, YOU, ko.watching);
    if (!ko.watching && !still && this.round?.hole && this.me && !ko.out) this.placeCamera?.(true);
    this.renderKnockout();
  }

  // The next one still playing after whoever's watched.
  knockoutWatchNext() {
    const ko = this.round?.knockout;
    const v = ko && view(ko.room, ko.me, this.koNow(ko));
    if (!v) return;
    const list = [...v.playing, ...v.finished].filter((p) => p.id !== ko.me && ko.crowd?.shots.get(p.id)?.length);
    if (!list.length) return;
    const at = list.findIndex((p) => p.id === ko.watching);
    this.knockoutWatch(list[(at + 1) % list.length].id);
  }

  // Each frame: the crowd's clock and balls, and the camera where the
  // watched golfer would stand - behind their ball looking at the flag, or
  // after it in the air.
  stepKnockout() {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko?.crowd || r.finished) return;
    const t = this.koNow(ko);
    // (A new hole's still being shown: last hole's crowd stays where it was.)
    if (ko.crowd.hole !== r.hole) return;
    this.crowdStep(ko, t, ko.watching);
    if (!ko.watching) {
      if (ko.onGreen) this.greenView(r);
      return;
    }
    const b = this.crowdBall(ko, ko.watching, t);
    if (!b) return;
    const ball = b.pos;
    const cup = r.hole.cup;
    toWorld(cup.x, this.heightAt(cup.x, cup.z), cup.z, flag);
    if (b.flying && b.lift > 0) {
      const s = b.shots[b.shot - 1];
      const from = toWorld(s.from[0], this.heightAt(s.from[0], s.from[1]), s.from[1]);
      dir.set(ball.x - from.x, 0, ball.z - from.z);
      if (dir.lengthSq() < 1) dir.set(flag.x - from.x, 0, flag.z - from.z);
      dir.normalize();
      this.camWant.copy(ball).addScaledVector(dir, -24).add(new THREE.Vector3(0, Math.max(3, b.lift * 0.6 + 3), 0));
      this.keepAboveGround(this.camWant, 2.5);
      clearOfTrees(this.cameraTrees, this.camWant, ball);
      this.lookWant.copy(ball);
    } else {
      const green = r.hole.lieAt?.(b.at[0], b.at[1]) === "green";
      dir.set(flag.x - ball.x, 0, flag.z - ball.z);
      const far = dir.length();
      dir.normalize();
      // Between their shots, not a still: the camera drifts slowly round
      // behind the ball and in and out, the ball and the flag kept in view.
      const drift = watchDrift(t);
      side.copy(dir).applyAxisAngle(UP, drift.turn);
      this.camWant.copy(ball).addScaledVector(side, (green ? -2.6 : -EYE.back) * drift.back).add(new THREE.Vector3(0, (green ? 1.3 : EYE.up) * drift.up, 0));
      this.keepAboveGround(this.camWant, green ? 0.8 : 1.5);
      clearOfTrees(this.cameraTrees, this.camWant, ball);
      this.lookWant.copy(ball).addScaledVector(dir, green ? Math.min(far, 10) : Math.min(60, far)).setY(ball.y - (green ? 0.6 : EYE.drop));
    }
  }

  // The round's end, said: the knockout's line for the round's celebration.
  knockoutEndWords() {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko) return null;
    if (ko.result) return ko.result;
    const room = ko.room;
    const you = placeOf(room, ko.me);
    const how = room.sudden ? (room.sudden.goes ? " - on nearest the pin" : " - on the extra hole") : "";
    if (you?.won) {
      const shared = room.winners.length > 1;
      return shared ? { words: "Shared win", winner: `Level with ${room.winners.length - 1} more after it all` } : { words: "Last one holing!", winner: `You beat all ${room.n - 1}${how}` };
    }
    return you?.out ? { words: `${ordinal(you.place)} of ${you.of}`, winner: `Out on the ${ordinal(you.out)}` } : null;
  }

  // ---- On the screen ------------------------------------------------------------------

  // Your clock and the two lists over the picture: who's still playing on the
  // left (you first, then the latest to hit), who's finished on the right,
  // best first, with the elimination zone pinned at its bottom in red.
  renderKnockout(t = this.koNow()) {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko || !ko.room.hole) return;
    if (!ko.el) {
      ko.el = document.createElement("div");
      ko.el.className = "ko-lists";
      ko.el.addEventListener("click", (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        const name = e.target.closest("li[data-ko]");
        if (act === "ko-skip") this.knockoutSkipWait();
        else if (act === "ko-next") this.knockoutWatchNext();
        else if (act === "ko-back") this.knockoutWatch(null);
        else if (act === "ko-watch") this.knockoutWatch(this.knockoutPick(), { auto: true });
        else if (act === "ko-leave") this.knockoutLeave();
        else if (act === "ko-last") this.knockoutSkipToLast();
        else if (name && name.dataset.ko !== ko.me) this.knockoutWatch(name.dataset.ko);
      });
      this.view.appendChild(ko.el);
    }
    const v = view(ko.room, ko.me, t);
    const me = v.playing.find((p) => p.id === ko.me) ?? v.finished.find((p) => p.id === ko.me);
    const left = v.playing.slice(0, LEFT_ROWS);
    const eye = (n) => (n > 0 ? ` <i class="ko-eye" title="${n} watching">👁${n > 1 ? n : ""}</i>` : "");
    const scoreOf = (p) => (p.pin !== undefined ? (p.late ? "Out of time" : !p.done ? "" : p.pin?.on ? `${Math.max(1, Math.round(p.pin.far / FOOT))} ft` : "Off") : p.done ? (p.late ? "Out of time" : scoreWords(p)) : p.strokes);
    const colourOf = (p) => (p.id === ko.me ? "" : crowdColour(ko.room.field.findIndex((q) => q.id === p.id)));
    const row = (p, extra = "") => `<li data-ko="${esc(p.id)}" class="${p.id === ko.me ? "me" : ""}${p.id === ko.watching ? " watched" : ""}${extra}"><span>${p.id === ko.me ? "" : `<i class="ko-dot" style="background:${colourOf(p)}"></i>`}${esc(p.name)}${eye(p.watched)}</span><b>${scoreOf(p)}</b></li>`;
    const safe = v.finished.filter((p) => !v.zone.has(p.id));
    const zone = v.finished.filter((p) => v.zone.has(p.id));
    const near = zone.slice(0, ZONE_ROWS);
    const shown = safe.slice(0, RIGHT_ROWS);
    if (me && me.done && !v.zone.has(ko.me) && !shown.includes(me)) shown.push(me);
    if (me && v.zone.has(ko.me) && !near.includes(me)) near.push(me);
    const yourTime = me && !me.done && !ko.out && v.timeLeft != null ? clockWords(v.timeLeft) : "";
    // The clock, big: amber under 30 seconds, red and pulsing under 10; at
    // nought with your ball still going, it's said that it counts.
    // Finished (or out, watching): the hole's own clock instead - how long
    // till the last still playing it runs out of time - on every screen the
    // lists are (the owner, 20 December 2026: "I also need to see the shot
    // clock on screen once you've finished as well").
    const fieldSecs = yourTime ? null : holeTimeLeft(ko.room, t);
    const secs = yourTime ? v.timeLeft : fieldSecs;
    const flying = yourTime && secs === 0 && this.flying;
    const clockCls = !Number.isFinite(secs) ? "" : secs <= 10 ? " last" : secs <= 30 ? " low" : "";
    const clock = yourTime
      ? `<span class="ko-clock${clockCls}"><small>Hole time</small>${yourTime}${flying ? "<em>Struck in time - it counts</em>" : ""}</span>`
      : fieldSecs != null && !v.closed
      ? `<span class="ko-clock field${clockCls}"><small>Hole closes</small>${clockWords(fieldSecs)}</span>`
      : "";
    // For a recording's own panel (knockoutRecFeed, recknockout.js): the same
    // lists as words.
    const recRow = (p) => ({ id: p.id, name: p.name, colour: colourOf(p), score: String(scoreOf(p) ?? ""), me: p.id === ko.me, watched: p.id === ko.watching });
    const recHead = v.sudden ? (v.sudden.pin ? `Nearest the pin · ${v.left} level` : `Sudden death · ${v.left} level`) : `${v.left} ${v.closed || ko.room.over ? "played" : "left"} · about ${v.about} go`;
    ko.recFeed = { head: recHead, clock: yourTime || (fieldSecs != null && !v.closed ? `closes ${clockWords(fieldSecs)}` : ""), playing: left.map(recRow), finished: shown.map(recRow), zone: near.map(recRow), countedBack: !!v.countedBack, onPace: !!v.onPace?.size, zoneN: zone.length };
    // Someone level on the hole going out: why, by the zone's title.
    const why = v.onPace?.size ? PACE_WORDS : v.countedBack ? COUNTBACK_WORDS : "";
    const closed = v.closed || ko.room.over;
    // (With friends, only once nobody else real is still playing it.)
    const waiting = !closed && r.done && me?.done && !ko.out && !(ko.net && v.playing.some((p) => p.real && p.id !== ko.me));
    // Being watched: you're told, and by how many.
    const seen = v.watchers > 0 ? ` · <span class="ko-seen">👁 ${v.watchers} watching you</span>` : "";
    const watched = ko.watching && ko.room.field.find((p) => p.id === ko.watching);
    const bar = ko.out
      ? `<div class="ko-bar"><b>${esc(ko.outWords ?? "Out")}</b>${watched ? ` · Watching <b>${esc(watched.name)}</b> <button data-act="ko-next">Next</button>` : ` <button data-act="ko-watch" class="primary" title="Follow the field to the end, hole by hole: whoever's worth seeing, or tap a name">Watch</button>`}${!realLeft(ko.room) && ko.room.h < ko.room.card.length - 1 ? ` <button data-act="ko-last" title="Everybody real is out: every hole but the last played out at once, and on to the last">Skip to the last hole</button>` : ""} <button data-act="ko-leave" title="The rest played out at once, and the round's card">Leave</button></div>`
      : watched
      ? `<div class="ko-bar">Watching <b>${esc(watched.name)}</b> <button data-act="ko-next">Next</button> <button data-act="ko-back" class="primary">Back to my ball</button></div>`
      : "";
    // Sudden death, said big over the picture all the while it's on: what
    // it is now, and what wins it.
    const stage = v.sudden
      ? `<div class="ko-stage">${v.sudden.pin ? `<b>Nearest the pin</b><span>${Math.round(v.sudden.yards)} yards · one shot · on the green beats off it</span>` : `<b>Sudden death</b><span>Extra hole: the ${ordinal(v.sudden.index + 1)} · lowest score wins</span>`}</div>`
      : "";
    // The hole just closed, said big for a few seconds: knockoutCut.
    if (ko.cut && performance.now() > ko.cut.until) ko.cut = null;
    const cut = ko.cut && !v.sudden ? `<div class="ko-cut"><b>${esc(ko.cut.title)}</b><span>${esc(ko.cut.line)}</span></div>` : "";
    // (Each part moved or sized on the game screen - gamearrange.js, Shift +
    // B - kept where it was put as the lists are written again.)
    const placed = keptPlaces(ko.el);
    ko.el.innerHTML = `${stage}${cut}<div class="ko-top">${clock}${v.sudden ? `Sudden death · ${v.sudden.pin ? `nearest the pin from ${Math.round(v.sudden.yards)} yards` : `the ${ordinal(v.sudden.index + 1)}, lowest wins`} · ${v.left} level` : `${v.left} ${closed ? "played" : "left"} - ${closed ? "hole closed" : `about ${v.about} go here`}`}${seen}${waiting ? ` <button data-act="ko-skip" title="Nobody else real is playing: the field finishes the hole now, as their clocks would have had it">Skip the wait</button>` : ""}${bar}</div>
      <div class="ko-left"><h4>Playing · ${v.playing.length}</h4><ol>${left.map((p) => row(p)).join("")}</ol></div>
      <div class="ko-right"><h4>Finished · ${v.finished.length}</h4><ol>${shown.map((p) => row(p)).join("")}</ol>
        ${zone.length ? `<div class="ko-zone"><h5>Out as it stands · ${zone.length}${why}</h5><ol>${near.map((p) => row(p, " out")).join("")}</ol></div>` : ""}</div>`;
    putPlaces(ko.el, placed);
    this.knockoutClearOfClock();
    this.renderKnockoutBox(v, { stage, clock, near, zone, shown, left, row });
  }

  // Sudden death's sign kept under the clock's bar, never under it (the
  // bar grows with the big clock and its words; the trailer's second take
  // had it over the sign's top edge): moved down just clear when the two
  // would touch.
  // And clear of the bay's words: who's playing moved down under the shot's words on the
  // left (the note, the lie, the slope - as many lines as there are), and
  // both lists stopped short of the numbers along the bottom.
  knockoutClearOfClock() {
    const el = this.round?.knockout?.el;
    const bar = el?.querySelector(".ko-top");
    // (Wherever the bay's words show over the picture: bay view, and the
    // note in the ordinary view.)
    const overlay = this.view?.querySelector(".bay-overlay");
    if (el && overlay && getComputedStyle(overlay).display !== "none") {
      const left = el.querySelector(".ko-left");
      const shown = (e) => !e.hidden && e.offsetHeight > 0 && e.textContent.trim();
      for (const words of overlay.querySelectorAll(".bay-top, .bay-note, .bay-group, .bay-lie, .bay-slope")) {
        // (Moved on the game screen by hand: left where it was put.)
        if (!left || !shown(words) || "gaMoved" in left.dataset) continue;
        const gap = clearBelow(words.getBoundingClientRect(), left.getBoundingClientRect(), 10);
        if (gap > 0) left.style.top = `${left.offsetTop + gap}px`;
      }
      const stats = overlay.querySelector(".bay-stats");
      const floor = stats && shown(stats) ? stats.getBoundingClientRect().top - 10 : this.view.getBoundingClientRect().bottom - 10;
      for (const list of el.querySelectorAll(".ko-left, .ko-right")) list.style.maxHeight = `${Math.max(0, floor - list.getBoundingClientRect().top)}px`;
    }
    for (const sign of el?.querySelectorAll(".ko-stage, .ko-cut") ?? []) {
      if (!bar) return;
      const a = bar.getBoundingClientRect();
      const b = sign.getBoundingClientRect();
      const gap = clearBelow(a, b, 8);
      if (gap > 0) sign.style.top = `${sign.offsetTop + gap}px`;
    }
  }

  // What of the knockout is over the picture, for a recording to draw as the
  // game window shows it (course/buggy.js pictureCards; the owner, 19
  // December 2026: "how to score the playing and elimination table when
  // recording"): each panel on its own, not the whole picture's layer.
  // Only its big moments now - sudden death's sign and the cut - as they
  // show over the game's picture. The clock and the lists aren't copied
  // from the picture: a recording has a panel of its own for them, down one
  // side in the scenes' look (knockoutRecFeed; the owner, 20 December 2026:
  // "it needs to be like an added feature that you add on to the recording
  // screens ... Probably just down one side").
  knockoutCards() {
    const el = this.round?.knockout?.el;
    return el ? [...el.querySelectorAll(":scope > .ko-stage, :scope > .ko-cut")] : [];
  }

  // What a recording's Last One Holing panel shows (compositor.js,
  // recknockout.js): { head, clock, playing, finished, zone }, kept up as
  // the lists are drawn (renderKnockout); null with no knockout on.
  knockoutRecFeed() {
    const ko = this.round?.knockout;
    return ko?.el && !this.round.finished ? (ko.recFeed ?? null) : null;
  }

  // The control centre's Last One Holing box (a .cc-only section of the
  // course panel, course/panel.js): the same as over the picture, so it's
  // followed from the mat too - your clock, sudden death, who's playing and
  // who's finished with those going out in red. Emptied (no box) once the
  // knockout's over for this PC.
  renderKnockoutBox(v, { stage, clock, near, zone, shown, left, row } = {}) {
    const body = this.panel?.querySelector("#course-kolive .cc-body");
    if (!body) return;
    const ko = this.round?.knockout;
    if (!v || !ko?.el) return setHtml(body, "");
    // (A name tapped there: watched, as over the picture.)
    if (!body.dataset.wired) {
      body.dataset.wired = "1";
      body.addEventListener("click", (e) => {
        const li = e.target.closest("li[data-ko]");
        if (li && li.dataset.ko !== this.round?.knockout?.me) this.knockoutWatch(li.dataset.ko);
      });
    }
    const head = `${clock ?? ""}${v.sudden ? `${v.left} level` : `${v.left} left - about ${v.about} go here`}${v.watchers > 0 ? ` · 👁 ${v.watchers} watching you` : ""}`;
    setHtml(
      body,
      `<div class="ko-box">${stage}<p class="ko-box-top">${head}</p>${ko.out ? `<p class="ko-box-out">${esc(ko.outWords ?? "Out")}</p>` : ""}
        <div class="ko-box-cols"><div><h4>Playing · ${v.playing.length}</h4><ol>${left.slice(0, 12).map((p) => row(p)).join("")}</ol></div>
        <div><h4>Finished · ${v.finished.length}</h4><ol>${shown.slice(0, 8).map((p) => row(p)).join("")}</ol>${zone.length ? `<h5>Out as it stands · ${zone.length}${v.onPace?.size ? PACE_WORDS : v.countedBack ? COUNTBACK_WORDS : ""}</h5><ol>${near.map((p) => row(p, " out")).join("")}</ol>` : ""}</div></div></div>`,
    );
  }

  // ---- The panel's section ---------------------------------------------------------------

  // Last One Holing in the course panel: the five settings (the last ones
  // used remembered), Start, and a room with friends. (The Online tab's
  // Host a game has the same settings - knockoutSettingsInto - and is told
  // when they or the room change: onKnockoutChange.)
  renderKnockoutPanel() {
    this.onKnockoutChange?.();
    const el = this.panel?.querySelector("#course-knockout-body");
    if (!el) return;
    el.innerHTML = `<p class="muted small">A knockout for up to 100 - on your own against made-up golfers, or with friends in a room of your own: everyone plays each hole at once, and the worst scores on it go out - every hole, from the 1st - until two or three are left for the last.</p>
      <div class="ko-settings"></div>
      <div class="row-buttons"><button id="ko-play" class="primary">Start Last One Holing</button></div>
      ${this.renderKnockoutRoom()}`;
    this.knockoutSettingsInto(el.querySelector(".ko-settings"));
    this.wireKnockoutRoom(el);
    el.querySelector("#ko-play").addEventListener("click", () => this.playKnockout());
  }

  // The settings, drawn into el and wired: each change kept, and the panel
  // (and the Online tab, if it's showing them) drawn again.
  knockoutSettingsInto(el) {
    if (!el) return;
    const s = this.knockoutSettings();
    const save = (next) => {
      saveSetting("knockout", cleanKnockoutSettings(next));
      this.renderKnockoutPanel();
    };
    const opts = (map, v) => Object.entries(map).map(([k, n]) => `<option value="${k}" ${k === v ? "selected" : ""}>${esc(n)}</option>`).join("");
    const c = s.clock;
    el.innerHTML = `<label title="How many in the field, you among them: made-up golfers fill the places">Golfers <input id="ko-golfers" type="number" min="${GOLFERS_RANGE[0]}" max="${GOLFERS_RANGE[1]}" value="${s.golfers}"></label>
      <label title="Nine or eighteen holes, whatever the field's size (a course of nine plays its nine)">Holes <select id="ko-holes"><option value="9" ${s.holes === 9 ? "selected" : ""}>9</option><option value="18" ${s.holes === 18 ? "selected" : ""}>18</option></select></label>
      <label title="Who can enter: everyone together, launch monitors only, or mouse, finger and controller only (it matters once friends can join)">Who can enter <select id="ko-who">${opts(WHO, s.who)}</select></label>
      <label title="Each hole scored net of handicap strokes, at this share of each handicap">Handicaps <select id="ko-hcp"><option value="off" ${!s.handicap.on ? "selected" : ""}>Off</option>${[1, 0.95, 0.9, 0.85, 0.8, 0.75, 0.7, 0.65, 0.6, 0.55, 0.5].map((v) => `<option value="${v}" ${s.handicap.on && s.handicap.share === v ? "selected" : ""}>${Math.round(v * 100)}%</option>`).join("")}</select></label>
      <label title="Your own clock on each hole, from when it's up: by par (2, 3 and 4 minutes to start), the same every hole, or none. Not finished in time scores one worse than the worst who finished">Time a hole <select id="ko-clock">${opts(CLOCK_WAYS, c.way)}</select></label>
      ${c.way === "par" ? `<p class="small">Par 3, 4, 5: ${c.par.map((m, i) => `<input class="ko-par" data-i="${i}" type="number" min="1" max="10" step="0.5" value="${m}" title="Minutes for a par ${i + 3}">`).join(" ")} min</p>` : ""}
      ${c.way === "same" ? `<label title="Minutes on every hole">Minutes <input id="ko-same" type="number" min="1" max="10" step="0.5" value="${c.same}"></label>` : ""}
      ${c.way !== "off" ? `<label title="This share of a hole's time added for each hole played, up to a quarter more (2½, 3¾ and 5 minutes from the 4th hole on at 10%)">More each hole <select id="ko-more">${[0, 0.05, 0.1, 0.15, 0.2].map((v) => `<option value="${v}" ${c.more === v ? "selected" : ""}>${v ? `${Math.round(v * 100)}%` : "None"}</option>`).join("")}</select></label>
      <div class="row-buttons"><button id="ko-less" title="Every hole's time half a minute shorter">All holes −</button><button id="ko-more-time" title="Every hole's time half a minute longer">All holes +</button><button id="ko-reset" title="The start values: 30 golfers, nine holes, handicaps on, 2, 3 and 4 minutes by par and 10% more each hole">Back to the start values</button></div>` : ""}
      <p class="small muted">${esc(settingsWords(s))}</p>`;
    const val = (sel) => el.querySelector(sel)?.value;
    el.querySelector("#ko-golfers").addEventListener("change", (e) => {
      const golfers = Number(e.target.value);
      save({ ...s, golfers, holes: holesFor(golfers) });
    });
    el.querySelector("#ko-holes").addEventListener("change", () => save({ ...s, holes: Number(val("#ko-holes")) }));
    el.querySelector("#ko-who").addEventListener("change", () => save({ ...s, who: val("#ko-who") }));
    el.querySelector("#ko-hcp").addEventListener("change", () => {
      const v = val("#ko-hcp");
      save({ ...s, handicap: v === "off" ? { on: false, share: s.handicap.share } : { on: true, share: Number(v) } });
    });
    el.querySelector("#ko-clock").addEventListener("change", () => save({ ...s, clock: { ...c, way: val("#ko-clock") } }));
    for (const input of el.querySelectorAll(".ko-par")) input.addEventListener("change", () => save({ ...s, clock: { ...c, par: c.par.map((m, i) => (i === Number(input.dataset.i) ? Number(input.value) : m)) } }));
    el.querySelector("#ko-same")?.addEventListener("change", () => save({ ...s, clock: { ...c, same: Number(val("#ko-same")) } }));
    el.querySelector("#ko-more")?.addEventListener("change", () => save({ ...s, clock: { ...c, more: Number(val("#ko-more")) } }));
    el.querySelector("#ko-less")?.addEventListener("click", () => save(moveAllTimes(s, -1)));
    el.querySelector("#ko-more-time")?.addEventListener("click", () => save(moveAllTimes(s, 1)));
    el.querySelector("#ko-reset")?.addEventListener("click", () => save(KNOCKOUT_SETTINGS));
  }

  // How many are still in (for the hole card): "23 left of 30".
  knockoutLine() {
    const ko = this.round?.knockout;
    return ko ? `${alive(ko.room).length} left of ${ko.room.n}` : "";
  }
}

// The game screen's arrangement of the clock and the lists (gamearrange.js
// sets each one's translate, scale and width), read before they're written
// again and put back on the new ones - so a list moved by hand stays put
// as it's kept up.
const PLACED = [".ko-top", ".ko-left", ".ko-right"];
function keptPlaces(el) {
  return PLACED.map((sel) => {
    const part = el.querySelector(`:scope > ${sel}`);
    return part ? { translate: part.style.translate, scale: part.style.scale, width: part.style.width, moved: "gaMoved" in part.dataset } : null;
  });
}
function putPlaces(el, placed) {
  PLACED.forEach((sel, i) => {
    const p = placed[i];
    const part = el.querySelector(`:scope > ${sel}`);
    if (!p || !part) return;
    Object.assign(part.style, { translate: p.translate, scale: p.scale, width: p.width });
    if (p.moved) part.dataset.gaMoved = "";
  });
}
