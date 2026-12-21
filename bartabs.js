// The top bar's five tabs (docs/MENU-BUILD.md session 3; rough cut 2 in
// docs/roughcuts/menus.html): Home, Play, Practice, Tour, Online. Home opens
// Home; Play and Practice each open a short list under the tab - Esc or a
// click away closes it, a row does its activity (app/playfrom.js
// playFromHome) - and the one that owns the mode you're in is lit and says
// where. The Tour's and Online's tabs are app.js's (their panels, the dot
// and the badge). On the phone in the new style the tabs fold into one
// button saying where you are, which opens the phone's Home (uistyle.js).
//
// With the screens separate the top bar is in the controls window
// (screens.js), and the list opens there, in whichever page the tab is.
//
// Thin: what's on it is sim/bartabs.mjs; its look is bartabs.css.

import { TABS, litTab, placeNow, placesList, tabList, tabPick, whereNow } from "./sim/bartabs.mjs";
import { esc } from "./util.js";

export class BarTabs {
  // nav: the top bar's <nav>; facts(): what the game's doing ({ mode,
  // game, upDown, plan, underway, course, homeOpen }); carry(): the round
  // to carry on with ({ course }) or null, read as a list opens; go(go):
  // an activity done; home(): the Home tab pressed; onPick(): a row picked,
  // before it's done (the panels over the picture put away); picker: the
  // phone's folded button ({ show(where) }); version: "pc", "phone" or
  // "web" (what the lists leave out).
  constructor({ nav, facts = () => ({}), carry = () => null, go = () => {}, home = () => {}, onPick = () => {}, picker = null, version = "pc" } = {}) {
    Object.assign(this, { nav, facts, carry, go, onPick, picker, version });
    this.tabs = new Map(TABS.map((t) => [t.id, nav?.querySelector(`[data-tab="${t.id}"]`) ?? null]));
    this.shown = "";
    this.door = null;
    this.drop = null;
    if (!nav) return;
    this.tabs.get("home")?.addEventListener("click", () => home());
    for (const t of TABS.filter((x) => x.list)) {
      const el = this.tabs.get(t.id);
      el?.addEventListener("click", () => this.toggle(t.id));
    }
    // (Its own handlers, kept to take off as it closes.)
    this.away = (e) => {
      if (!this.drop?.contains(e.target) && !this.anchor()?.contains(e.target)) this.close();
    };
    this.keys = (e) => this.key(e);
    this.gone = () => this.close();
  }

  get open() {
    return !!this.door;
  }

  // What the open list hangs from: its tab, or (Play's and Practice's
  // together) the strip's where you are.
  anchor() {
    return this.door === "places" ? this.placesAt : this.tabs.get(this.door);
  }

  // The tabs drawn again: which is lit and where it says you are - and the
  // phone's folded button. Cheap: only what's changed is touched.
  refresh() {
    let f = {};
    try {
      f = this.facts() ?? {};
    } catch {
      return;
    }
    const lit = litTab(f);
    const where = whereNow(f);
    const key = JSON.stringify([lit, where, this.door]);
    if (key === this.shown) return;
    this.shown = key;
    for (const t of TABS) {
      const el = this.tabs.get(t.id);
      if (!el) continue;
      const on = lit === t.id;
      if (t.id === "home") {
        el.classList.toggle("active", on);
        el.setAttribute("aria-pressed", String(on));
        continue;
      }
      if (!t.list) continue;
      el.classList.toggle("active", on);
      el.setAttribute("aria-expanded", String(this.door === t.id));
      const at = on && where?.door === t.id && where.at ? where.at : "";
      const words = el.querySelector(".tab-at");
      if (words) {
        words.textContent = at;
        words.hidden = !at;
      }
    }
    this.picker?.show(where);
  }

  toggle(door) {
    if (this.door === door) return this.close();
    this.openList(door);
  }

  // A door's list, under its tab - in that tab's page (the controls window
  // with the screens separate), over whatever's under it.
  // door "places": Play's and Practice's lists together, under at (the
  // control centre's strip's where you are - strip.js).
  openList(door, { focus = false, at = null } = {}) {
    if (door === "places") this.placesAt = at;
    const tab = door === "places" ? at : this.tabs.get(door);
    if (!tab) return;
    this.close();
    const doc = tab.ownerDocument;
    let f = {};
    try {
      f = this.facts() ?? {};
    } catch {
      f = {};
    }
    let carry = null;
    try {
      carry = this.carry();
    } catch {
      carry = null;
    }
    const opts = { version: this.version, carry, place: placeNow(f) };
    const rows = door === "places" ? placesList(opts) : tabList(door, opts);
    if (!this.drop) {
      this.drop = doc.createElement("div");
      this.drop.className = "bar-drop";
      this.drop.setAttribute("role", "menu");
      this.drop.addEventListener("click", (e) => {
        const b = e.target.closest?.("button[data-id]");
        if (b) this.pick(b.dataset.id);
      });
    }
    const drop = this.drop;
    drop.setAttribute("aria-label", door === "places" ? "Play and Practice" : TABS.find((t) => t.id === door).name);
    drop.innerHTML = rows
      .map((r) =>
        r.head
          ? `<div class="bar-drop-head" role="presentation">${esc(r.head)}</div>`
          :
          `${r.rule ? '<hr aria-hidden="true">' : ""}<button type="button" role="menuitem" data-id="${esc(r.id)}"${r.on ? ' class="on" aria-current="true"' : ""}><span class="bar-drop-name">${esc(r.label)}</span>${
            r.key ? `<kbd>${esc(r.key)}</kbd>` : r.note ? `<small>${esc(r.note)}</small>` : ""
          }</button>`,
      )
      .join("");
    doc.body.appendChild(drop);
    drop.hidden = false;
    this.door = door;
    if (door === "places") tab.setAttribute("aria-expanded", "true");
    this.place(tab);
    this.shown = "";
    this.refresh();
    doc.addEventListener("pointerdown", this.away, true);
    doc.addEventListener("keydown", this.keys, true);
    doc.defaultView?.addEventListener("resize", this.gone);
    doc.defaultView?.addEventListener("blur", this.gone);
    if (focus) (drop.querySelector("button.on") ?? drop.querySelector("button"))?.focus({ preventScroll: true });
  }

  // Under its tab, kept inside the window.
  place(tab) {
    const drop = this.drop;
    const win = tab.ownerDocument.defaultView;
    const r = tab.getBoundingClientRect();
    drop.style.top = `${Math.round(r.bottom + 6)}px`;
    const w = drop.offsetWidth;
    const room = (win?.innerWidth ?? 0) - w - 8;
    drop.style.left = `${Math.round(Math.max(8, Math.min(r.left, room)))}px`;
  }

  close() {
    if (!this.door) return;
    const doc = this.drop.ownerDocument;
    doc.removeEventListener("pointerdown", this.away, true);
    doc.removeEventListener("keydown", this.keys, true);
    doc.defaultView?.removeEventListener("resize", this.gone);
    doc.defaultView?.removeEventListener("blur", this.gone);
    const had = this.drop.contains(doc.activeElement);
    this.drop.hidden = true;
    const tab = this.anchor();
    if (this.door === "places") tab?.setAttribute("aria-expanded", "false");
    this.door = null;
    this.shown = "";
    this.refresh();
    if (had) tab?.focus({ preventScroll: true });
  }

  pick(id) {
    const go = tabPick(id);
    this.close();
    if (!go) return;
    this.onPick(id);
    // (Drawn again once it's done: a game on a green is set after its mode.)
    Promise.resolve(this.go(go))
      .catch(() => {})
      .finally(() => this.refresh());
  }

  // The list's own keys while it's open: ↑ ↓ move, Enter or Space picks,
  // Esc closes it. Every other key goes on as itself (a mode's key goes
  // there, and the list closes with the mode changed).
  key(e) {
    if (!this.door) return;
    const items = [...this.drop.querySelectorAll("button[data-id]")];
    const at = items.indexOf(this.drop.ownerDocument.activeElement);
    const stop = () => (e.preventDefault(), e.stopPropagation());
    if (e.key === "Escape") return stop(), this.close();
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      stop();
      const n = items.length;
      const next = at < 0 ? (e.key === "ArrowDown" ? 0 : n - 1) : (at + (e.key === "ArrowDown" ? 1 : n - 1)) % n;
      return items[next]?.focus({ preventScroll: true });
    }
    if ((e.key === "Enter" || e.key === " ") && at >= 0) return stop(), this.pick(items[at].dataset.id);
  }
}
