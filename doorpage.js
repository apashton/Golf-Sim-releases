// A door's own page on the PC (docs/MENU-BUILD.md session 4; rough cut 4 in
// docs/roughcuts/menus.html): Play's or Practice's, opened from the door's
// heading on Home - over the picture as Home is, below the top bar, two
// cards side by side. A row's button does its activity (app/playfrom.js
// playFromHome), the page put away first; ‹ Home goes back to Home; Esc or
// a click on the picture around it goes back to the game. With the screens
// separate it's in the controls window, as Home is (app.js screens'
// parts): never on the projector's picture.
//
// Thin: what's on it is sim/doorpages.mjs doorPageView; its look is in
// home.css with Home's.

import { doorPageView, hasPage } from "./sim/doorpages.mjs";
import { esc } from "./util.js";
import { placeBelowBar } from "./belowbar.js";

export class DoorPage {
  // facts(): what the page is drawn from, as the game knows it now
  // ({ carry, season, ladder, place, running, level }); plan(): the
  // practice plan from the stats - its sessions, signed off or not, and
  // the next (practiceplan.js plan: a promise, drawn in once it comes);
  // go(go): an activity done; home(): back to Home; onShow(door):
  // it came (its door) or went (null). bar: the top bar, whose other
  // buttons put it away (as Home's do).
  constructor({ facts = () => ({}), plan = null, go = () => {}, home = () => {}, onShow = () => {}, doc = document, bar = null } = {}) {
    Object.assign(this, { facts, plan, go, home, onShow });
    this.door = null;
    this.suggestion = null;
    this.el = doc.createElement("div");
    this.el.className = "bay-help home-panel door-page";
    this.el.hidden = true;
    this.el.addEventListener("click", (e) => {
      if (e.target.closest?.("button[data-home]")) return this.back();
      const b = e.target.closest?.("button[data-row]");
      if (b) return this.press(b.dataset.row);
      if (e.target === this.el) this.show(false);
    });
    doc.body.appendChild(this.el);
    bar?.addEventListener("click", (e) => e.target.closest?.("button:not([data-tab=play], [data-tab=practise])") && this.open && this.show(false));
  }

  get open() {
    return !this.el.hidden;
  }

  // show("play") or show("practise"); show(false) puts it away.
  show(door = false) {
    const want = hasPage(door) ? door : null;
    if (!want) {
      if (!this.open) return;
      this.el.hidden = true;
      this.door = null;
      const active = this.el.ownerDocument.activeElement;
      if (this.el.contains(active)) active.blur();
      this.onShow(null);
      return;
    }
    const was = this.door;
    this.door = want;
    this.el.hidden = false;
    if (was !== want) this.onShow(want);
    placeBelowBar(this.el);
    this.render();
    this.el.querySelector(".page-card button[data-row]")?.focus({ preventScroll: true });
    // (Practice's plan from the stats: drawn in when it comes - never a
    // made-up one.)
    if (want !== "practise" || !this.plan) return;
    Promise.resolve(this.plan())
      .then((s) => {
        this.suggestion = s ?? null;
        if (this.door === "practise") this.render();
      })
      .catch(() => {});
  }

  back() {
    this.show(false);
    this.home();
  }

  refresh() {
    if (this.open) this.render();
  }

  key(e) {
    if (!this.open) return false;
    if (e.key === "Escape") {
      e.preventDefault();
      this.show(false);
      return true;
    }
    // A mode's key goes there, the page put away (and the key carries on).
    if (!e.shiftKey && /^[rpcox]$/i.test(e.key)) this.show(false);
    return false;
  }

  view() {
    let facts = {};
    try {
      facts = this.facts() ?? {};
    } catch {
      facts = {};
    }
    const plan = this.suggestion;
    return doorPageView(this.door, { version: "pc", ...facts, plan: plan?.next ?? null, sessions: plan?.sessions ?? null, now: Date.now() });
  }

  press(id) {
    const r = this.lastView?.cards.flatMap((c) => c.rows).find((x) => x.id === id && x.button);
    if (!r) return;
    this.show(false);
    this.go(r.button.go);
  }

  render() {
    const v = (this.lastView = this.view());
    if (!v) return;
    const rowHtml = (r) => {
      if (r.heading) return `<h4>${esc(r.heading)}</h4>`;
      const right = `${r.key ? `<kbd title="Its key">${esc(r.key)}</kbd>` : ""}<button data-row="${esc(r.id)}"${r.button.primary ? ' class="primary"' : ""}>${esc(r.button.label)}</button>`;
      return `<div class="page-row${r.on ? " on" : ""}${r.done ? " done" : ""}"${r.on ? ' aria-current="true"' : ""}>
          <span class="page-what"><span class="page-name">${r.done ? '<span class="page-tick" title="Signed off">✔</span>' : ""}<b>${esc(r.name)}</b>${r.on ? '<span class="page-here">You\'re here</span>' : ""}</span><small>${esc(r.line)}</small>${r.stand ? `<span class="page-stand">${esc(r.stand)}</span>` : ""}</span>
          <span class="page-do">${right}</span>
        </div>`;
    };
    const card = (c) => `<section class="page-card" data-card="${esc(c.id)}">
        <h3>${esc(c.title)}</h3>
        ${c.stand ? `<p class="page-count">${esc(c.stand)}</p>` : ""}
        ${c.note ? `<p class="page-note">${esc(c.note)}</p>` : ""}
        ${c.rows.map(rowHtml).join("")}
      </section>`;
    this.el.innerHTML = `<div class="bay-help-box home-box door-box" role="dialog" aria-label="${esc(v.name)}">
      <header class="home-head"><button class="quiet page-back" data-home title="Back to Home">‹ Home</button><h2>${esc(v.name)}</h2><span class="home-date">${esc(v.line)}</span></header>
      <div class="page-cards">${v.cards.map(card).join("")}</div>
      <footer class="home-foot"><span class="home-esc"><kbd>Esc</kbd> back to the game</span></footer>
    </div>`;
  }
}
