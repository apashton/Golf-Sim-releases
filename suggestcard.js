// A suggestion at a natural stop on the PC (docs/MENU-BUILD.md session 5;
// rough cut 5 in docs/roughcuts/menus.html): a card over the picture's
// bottom-left corner - not a dialog: play goes on round it - with what just
// finished, one line and one button to the next thing, and Not now. It goes
// when either is pressed, or after the next shot. With the screens separate
// it's on the command centre (app.js screens' parts; the owner, 30
// November 2026: "when the command centre is used the home screen etc is on
// that not the projector screen"), never on the projector's picture - and
// there, where it covers nothing the player needs (the top bar, This shot,
// the messages, the game screen and the shot's tiles, the mode's panel:
// sim/suggest.mjs freeSpot). On the game window it keeps clear of the top
// bar and the shot's words along the picture's foot.
//
// Thin: which suggestion, if any, is sim/suggest.mjs suggestion; its look
// is in home.css with Home's.

import { suggestion, needsPlan, clearOfBar, fitSpot, overlaps, RANGE_MIN } from "./sim/suggest.mjs";
import { barRects } from "./belowbar.js";
import { esc } from "./util.js";

// A moment after the stop before it's worked out: the mode just changed,
// or a round may be starting from the button that ended the last thing.
const SETTLE_MS = 1200;
const KEEP_CLEAR_MS = 500;
// Narrower widths it can be drawn at on a small command centre, in pixels
// (as it comes first), to fit an empty column's foot.
const NARROWER = [420, 360, 320];
// The game window's words over the picture's foot that the card keeps clear
// of (bay.js): the numbers, the shot's line, its note and lie.
const SHOT_WORDS = ".bay-overlay .bay-stats, .bay-overlay .bay-guide, .bay-overlay .bay-note, .bay-overlay .bay-lie, .bay-overlay .bay-slope";
// The command centre's boxes it never covers (screens.js moves them there):
// the top bar (one box, or its two halves as Arrange draws it), This shot,
// the messages, each of the boxes of the game screen, the shot's tiles and
// the cameras, and what's in the mode's box (its heading and its sections -
// the box itself isn't: the empty foot of a column in it is free) - and the
// side drawers.
const COMMAND_BOXES =
  "body > header.topbar, header.topbar .bar-group, body > .shot-details, body > .msg-box, .cc-widgets > *, .camera-boxes > *, aside > :not(div), aside section, .cc-modebox-head, .cc-drawer, #bay-toggle";
const shown = (e) => e.checkVisibility?.() !== false;
const boxesOf = (doc, sel, not) =>
  [...doc.querySelectorAll(sel)]
    .filter((e) => e !== not && !not.contains(e) && shown(e))
    .map((e) => e.getBoundingClientRect())
    .filter((b) => b.width > 0 && b.height > 0);

export class SuggestCard {
  // facts(): { tour, online, round } as the game knows them now (app/
  // playfrom.js suggestFacts); plan(): the practice plan's next session
  // from the stats (a promise - asked for only when nothing before it would
  // be shown); go(go): the button's activity (playFromHome); on(): the
  // setting, Suggestions when you finish. parent: over the picture. wait:
  // the moment after a stop before it is worked out.
  constructor({ facts = () => ({}), plan = null, go = () => {}, on = () => true, parent = document.body, wait = SETTLE_MS } = {}) {
    Object.assign(this, { facts, plan, go, on, wait });
    this.el = parent.ownerDocument.createElement("div");
    this.el.className = "corner-card suggest-card";
    this.el.hidden = true;
    this.el.setAttribute("role", "region");
    this.el.setAttribute("aria-label", "A suggestion");
    this.el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]");
      if (b?.dataset.act === "go") this.press();
      else if (b?.dataset.act === "later") this.show(null);
    });
    parent.appendChild(this.el);
    // The one on show ({ key, button, ... }), the key the last stop showed
    // (not the same one twice running), the last stop's own (one a stop),
    // and the balls hit on the range since its last session ended.
    this.shown = null;
    this.last = null;
    this.lastStop = null;
    this.rangeShots = 0;
    this.shots = 0;
    this.n = 0;
  }

  get open() {
    return !this.el.hidden;
  }

  // A shot: the card goes (after the next shot), and a range ball counted
  // for its session's line - only to say how many, nothing kept.
  shot(mode) {
    this.shots++;
    if (this.open) this.show(null);
    if (mode === "range") this.rangeShots++;
  }

  // The range session over (left, or cleared): a stop, with its balls.
  rangeEnded() {
    const shots = this.rangeShots;
    this.rangeShots = 0;
    this.stop({ kind: "range", shots });
  }

  // The range cleared without its session ending (the warm-up's balls as
  // the game starts, before Who's playing): counted from none again.
  rangeCleared() {
    this.rangeShots = 0;
  }

  // A stop: { kind, id (the same stop twice is one - a round's card closed
  // again after its highlights), and what it says: shots, course }.
  stop(stop) {
    const id = stop.id ?? `${stop.kind}:${++this.n}`;
    if (id === this.lastStop) return;
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.settle(stop, id), this.wait);
  }

  async settle(stop, id) {
    // (Off, or a range visit too short to be a session: not a stop at all.
    // Something being played - a round begun, the round's highlights:
    // not now, and the same stop may come again once it's over.)
    const on = !!this.on();
    if (!on || (stop.kind === "range" && !(stop.shots >= RANGE_MIN)) || this.facts()?.round) return;
    this.lastStop = id;
    const now = () => ({ stop, ...(this.facts() ?? {}), last: this.last, on });
    let s = suggestion(now());
    if (!s && needsPlan(now())) {
      const shots = this.shots;
      const plan = await Promise.resolve(this.plan?.()).catch(() => null);
      // (A shot hit while the stats were asked: play's gone on - none.)
      if (this.shots !== shots) return;
      s = suggestion({ ...now(), plan });
    }
    this.last = s?.key ?? null;
    this.show(s);
  }

  // s: sim/suggest.mjs suggestion, or null to put it away.
  show(s) {
    this.shown = s ?? null;
    clearInterval(this.keep);
    if (!s) {
      const doc = this.el.ownerDocument;
      if (this.el.contains(doc.activeElement)) doc.activeElement.blur();
      this.el.hidden = true;
      return;
    }
    this.el.innerHTML = `<span class="k">${esc(s.head)}</span>
      <b class="suggest-title">${esc(s.title)}</b>
      <span class="suggest-line">${esc(s.line)}</span>
      <div class="suggest-buttons"><button class="primary" data-act="go">${esc(s.button.label)}</button><button class="quiet" data-act="later">${esc(s.later)}</button></div>`;
    this.el.hidden = false;
    this.place();
    // (The shot's words can come or grow a moment later - a putt's line
    // once it's stopped: kept clear of while it's up.)
    this.keep = setInterval(() => this.open && this.place(), KEEP_CLEAR_MS);
    this.keep.unref?.();
  }

  press() {
    const go = this.shown?.button?.go;
    this.show(null);
    if (go) this.go(go);
  }

  // Clear of the top bar's boxes (in the controls window Arrange can put
  // them anywhere), and of the last shot's numbers and words along the
  // picture's foot (a challenge's score, the putt's line): moved up above
  // one it would cover, or below the bar.
  place() {
    const el = this.el;
    if (el.ownerDocument.body?.classList.contains("controls-window")) return this.placeOnCommand();
    el.style.left = "";
    el.style.width = "";
    el.style.bottom = "";
    el.style.top = "";
    const win = el.ownerDocument.defaultView;
    if (!win) return;
    const r = el.getBoundingClientRect();
    const H = win.innerHeight;
    const want = H - r.bottom;
    const doc = el.ownerDocument;
    const low = [...doc.querySelectorAll(SHOT_WORDS)].map((e) => e.getBoundingClientRect()).filter((b) => b.width > 0 && b.height > 0 && b.top > H * 0.45);
    const at = clearOfBar({ left: r.left, right: r.right, height: r.height }, [...barRects(doc), ...low], H, { want });
    if (at.top != null) {
      const from = el.offsetParent?.getBoundingClientRect().top ?? 0;
      el.style.bottom = "auto";
      el.style.top = `${at.top - from}px`;
    } else if (at.bottom !== want) {
      el.style.bottom = `${(parseFloat(win.getComputedStyle(el).bottom) || 0) + at.bottom - want}px`;
    }
  }

  // On the command centre: where it covers nothing the player needs - the
  // corner its style asks for if that's clear, else the clear place
  // nearest the window's foot (sim/suggest.mjs freeSpot). Left where it is
  // while that's still clear (checked again while it's up: Arrange moves
  // boxes), so it doesn't hop about.
  placeOnCommand() {
    const el = this.el;
    const doc = el.ownerDocument;
    const win = doc.defaultView;
    if (!win) return;
    const boxes = boxesOf(doc, COMMAND_BOXES, el);
    const now = el.getBoundingClientRect();
    if (el.style.left && !overlaps({ left: now.left, top: now.top, width: now.width, height: now.height }, boxes, 8)) return;
    el.style.left = "";
    el.style.top = "";
    el.style.bottom = "";
    el.style.width = "";
    const r = el.getBoundingClientRect();
    // Each width it could be drawn at, and how tall it is then.
    const sizes = [{ width: r.width, height: r.height }];
    for (const w of NARROWER.filter((w) => w < r.width)) {
      el.style.width = `${w}px`;
      sizes.push({ width: w, height: el.getBoundingClientRect().height });
    }
    el.style.width = "";
    const at = fitSpot(sizes, boxes, { width: win.innerWidth, height: win.innerHeight }, { prefer: { left: r.left, top: r.top } });
    if (!at) return;
    if (at.width !== r.width) el.style.width = `${at.width}px`;
    el.style.left = `${at.left}px`;
    el.style.top = `${at.top}px`;
    el.style.bottom = "auto";
  }
}
