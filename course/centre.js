// The control centre's boxes for a round's scenes (sim/ccmoment.mjs, the
// drawings the owner agreed on 18 December 2026): This hole on the tee, To
// the pin in the fairway and round the green, and the round's stats and
// highlights when it's over - sections of the course's panel shown only in
// the control centre (.cc-only), filled here as the panel is drawn. The
// last putt's numbers go to the Last shot box through the overlay
// (centrePuttTiles).
// Part of CourseMode (course.js), split out of it: these methods are
// added to CourseMode.prototype there and run with `this` the course.

import { frontBack, holeFacts, puttTiles, roundStatRows } from "../sim/ccfacts.mjs";
import { distanceToPin } from "../sim/courseplay.mjs";
import { setHtml } from "../domwrite.js";
import { esc } from "../util.js";

const facts = (list) => `<div class="cc-facts">${list.map((f) => `<div><small>${esc(f.label)}</small><b>${esc(f.value)}</b></div>`).join("")}</div>`;

export class CourseCentre {
  // The sections, as the panel's drawn (course/panel.js render): each
  // empty - and so no box - where it has nothing for now.
  renderCentre() {
    const $ = (id) => this.panel.querySelector(id);
    const r = this.round;
    const p = this.me;
    const playing = !!(r?.hole && !r.finished && !r.done && p && !p.done);
    const onTee = playing && p.lie === "tee";
    setHtml($("#course-holefacts .cc-body"), onTee ? facts(holeFacts({ ...r.hole.layout, ...this.course.holes[r.index].spec }, this.yardsOf(r.index))) : "");
    const fb = playing && !onTee && !this.putting ? frontBack(r.hole, p.ball) : null;
    setHtml($("#course-topin .cc-body"), fb ? facts([{ label: "Front", value: String(fb.front) }, { label: "Pin", value: String(fb.pin) }, { label: "Back", value: String(fb.back) }]) : "");
    const card = r?.finished ? this.roundCards().find((c) => c.index === p?.index) ?? this.roundCards()[0] : null;
    setHtml($("#course-roundstats .cc-body"), card ? facts(roundStatRows(card)) : "");
    const reel = r?.finished ? this.reelClips() : [];
    setHtml($("#course-highlights .cc-body"), reel.length ? `<ul class="cc-reel">${reel.map((c) => `<li class="${c.tape ? "taped" : ""}">${esc(c.words)}</li>`).join("")}</ul>` : "");
  }

  // A putt just played, remembered for the Last shot box (settle).
  notePutt(p, shot, res) {
    if (!shot.putt) {
      p.lastPutt = null;
      return;
    }
    const fb = shot.feedback ?? null;
    p.lastPutt = {
      from: distanceToPin(this.round.hole, shot.from),
      leave: res.holed ? 0 : distanceToPin(this.round.hole, res.rest),
      holed: !!res.holed,
      speedMph: shot.entry?.ball?.speedMph ?? 0,
      hla: shot.entry?.ball?.hla ?? 0,
      pace: fb ? fb.pace : 0,
      runsAway: !!fb?.runsAway,
    };
  }

  // The last putt's numbers for the Last shot box: while this player's
  // last stroke was a putt and they're still on this hole's green (or it's
  // just dropped).
  centrePuttTiles() {
    const p = this.me;
    return p?.lastPutt ? puttTiles(p.lastPutt) : [];
  }
}
