// Home on the PC (docs/MENU-PLAN.md A; docs/MENU-BUILD.md session 2): over
// the picture as the Online panel is, below the top bar - the date, Carry
// on, the four doors with their live lines, and the small row (rough cut 1,
// docs/roughcuts/menus.html). Opened as the game starts (sim/home.mjs
// homeAtStart; Settings' Start on), by the top bar's Home tab (bartabs.js),
// the A² mark and the keyboard's Home key; Esc or a click on the picture around it goes back to the game. A
// door's button does its activity (app/playfrom.js playFromHome), Home put
// away first; Play's and Practise's headings open their door's own page
// (doorpage.js). With the screens separate it's in the controls window
// (app.js screens' parts).
//
// Thin: what's on it is sim/home.mjs homeView; its look is home.css.

import { homeView } from "./sim/home.mjs";
import { hasPage } from "./sim/doorpages.mjs";
import { esc } from "./util.js";
import { placeBelowBar } from "./belowbar.js";

export class Home {
  // facts(): what homeView is drawn from, as the game knows it now
  // ({ carry, tour, online, season, level }); plan(): the practice plan's
  // next session, fetched from the stats (a promise: drawn in once it
  // comes); go(go): an activity done (playFromHome); onShow(open): it came
  // or went (the Online and Tour panels put away). bar: the top bar, whose
  // tabs put it away. page(door): a door's heading pressed - Play's or
  // Practise's own page (doorpage.js), Home put away.
  constructor({ facts = () => ({}), plan = null, go = () => {}, onShow = () => {}, page = () => {}, doc = document, bar = null } = {}) {
    Object.assign(this, { facts, plan, go, onShow, page });
    this.suggestion = null;
    this.el = doc.createElement("div");
    this.el.className = "bay-help home-panel";
    this.el.hidden = true;
    this.el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-go]");
      if (b) return this.press(b.dataset.go);
      const p = e.target.closest("button[data-page]");
      if (p) return this.openPage(p.dataset.page);
      if (e.target === this.el) this.show(false);
    });
    doc.body.appendChild(this.el);
    // (The Tour's or Online's tab pressed while it's up: that, Home put
    // away - as their panels go. Home's own tab is its own, and Play's and
    // Practise's lists open over it: a row picked puts it away - bartabs.js.)
    bar?.addEventListener("click", (e) => e.target.closest?.("button:not([data-tab=home], [data-tab=play], [data-tab=practise])") && this.open && this.show(false));
  }

  get open() {
    return !this.el.hidden;
  }

  show(on = true) {
    if (on === this.open) return on && this.render();
    this.el.hidden = !on;
    this.onShow(on);
    if (!on) {
      const active = this.el.ownerDocument.activeElement;
      if (this.el.contains(active)) active.blur();
      return;
    }
    this.belowBar();
    this.render();
    this.el.querySelector(".home-door button")?.focus({ preventScroll: true });
    // (The plan from the stats: drawn in when it comes - never a made-up one.)
    Promise.resolve(this.plan?.())
      .then((s) => {
        this.suggestion = s ?? null;
        if (this.open) this.render();
      })
      .catch(() => {});
  }

  // Drawn again as things change while it's up (the Tour's week fetched,
  // someone waiting online) - not on a timer.
  refresh() {
    if (this.open) this.render();
  }

  // The top bar stays in reach: Home opens below it (in the controls
  // window, that window's - its two halves as Arrange placed them).
  belowBar() {
    placeBelowBar(this.el);
  }

  key(e) {
    if (!this.open) return false;
    if (e.key === "Escape" || e.key === "Home") {
      e.preventDefault();
      this.show(false);
      return true;
    }
    // A mode's key goes there, Home put away (and the key carries on).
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
    return homeView({ version: "pc", ...facts, plan: this.suggestion, date: new Date() });
  }

  press(id) {
    const v = this.lastView;
    const b = v?.carry && id === "carry" ? { go: { carry: true } } : [...(v?.doors.flatMap((d) => d.buttons) ?? []), ...(v?.row ?? [])].find((x) => x.id === id);
    if (!b) return;
    this.show(false);
    this.go(b.page ? { page: b.page } : b.go);
  }

  // A door's heading: its page, in Home's place.
  openPage(door) {
    if (!hasPage(door)) return;
    this.show(false);
    this.page(door);
  }

  render() {
    const v = (this.lastView = this.view());
    const live = (l) =>
      l ? `<p class="home-live"><span class="k">${esc(l.k)}</span>${esc(l.text)}${l.em ? `${l.text ? " · " : ""}<em>${esc(l.em)}</em>` : ""}</p>` : "";
    const door = (d) => `<section class="home-door${d.call ? " call" : ""}" data-door="${esc(d.id)}">
        <h3>${hasPage(d.id) ? `<button class="home-door-open" data-page="${esc(d.id)}" title="Everything in ${esc(d.name)}">${esc(d.name)}<span aria-hidden="true"> ›</span></button>` : esc(d.name)}</h3>
        <p class="home-line">${esc(d.line)}</p>
        <div class="home-buttons">${d.buttons.map((b) => `<button data-go="${esc(b.id)}"${b.primary ? ' class="primary"' : ""}>${esc(b.label)}</button>`).join("")}</div>
        ${live(d.live)}
      </section>`;
    this.el.innerHTML = `<div class="bay-help-box home-box" role="dialog" aria-label="Home">
      <header class="home-head"><h2>Home</h2><span class="home-date">${esc(v.date)}</span></header>
      ${
        v.carry
          ? `<div class="home-carry"><span class="k">Carry on</span><span><b>${esc(v.carry.course)}</b>${v.carry.line ? ` · ${esc(v.carry.line)}` : ""}</span><button class="primary" data-go="carry">${esc(v.carry.button)}</button></div>`
          : ""
      }
      <div class="home-doors">${v.doors.map(door).join("")}</div>
      <footer class="home-foot">${v.row.map((r) => `<button class="quiet" data-go="${esc(r.id)}">${esc(r.label)}</button>`).join("")}<span class="home-esc"><kbd>Esc</kbd> back to the game</span></footer>
    </div>`;
  }
}
