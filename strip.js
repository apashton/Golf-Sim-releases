// The strip along the top of the control centre (the bay's screens plan's
// B2; sim/strip.mjs says what goes where): the top bar's own pieces - the
// A² mark, who's hitting, the club, Counts as, the launch monitor, Record,
// voice, sound, Settings - with where you are, the hole and ⋯, placed in
// one row at 1440 px and wider and two lines below. Only in the controls
// window (arrange.js places it, across the top, before every box); the one
// window's top bar is left as it is, and docking puts every piece back.
//
// They're the same elements with the same listeners, so each does what it
// did; this only places them and keeps their words up to date.

import { STRIP, MORE, placeStrip, recordPill, monitorTone, stripWords, markCount } from "./sim/strip.mjs";

const STYLE = ["left", "top", "width", "height"];

export class Strip {
  // header: the top bar. facts(): { where, hole, counts, monitor, rec:
  // { recording, elapsed, scene, minutes }, waiting }. places(anchor):
  // Play's and Practice's lists under where you are. arrange(anchor) and
  // power(anchor): what ⋯ offers (power only where canPower()). changed():
  // a piece's size changed (laid out again).
  constructor({ header, facts = () => ({}), places = () => {}, arrange = () => {}, power = () => {}, canPower = () => false, changed = () => {} }) {
    Object.assign(this, { header, facts, places, arrange, power, canPower, changed });
    this.$ = (sel) => header.querySelector(sel);
    this.where = this.$("#strip-where");
    this.hole = this.$("#strip-hole");
    this.more = this.$("#strip-more");
    this.count = this.$("#mark-count");
    this.drop = null;
    this.shown = "";
    this.where?.addEventListener("click", () => {
      this.where.blur();
      this.places(this.where);
    });
    this.more?.addEventListener("click", () => (this.drop && !this.drop.hidden ? this.closeMore() : this.openMore()));
    this.away = (e) => {
      if (!this.drop?.contains(e.target) && !this.more.contains(e.target)) this.closeMore();
    };
    this.keys = (e) => {
      if (e.key === "Escape") {
        e.preventDefault();
        e.stopPropagation();
        this.closeMore();
      }
    };
  }

  // The element a piece is placed by (its label, for a picker).
  boxOf(s) {
    return this.header.querySelector(s.box ?? s.sel);
  }

  // Placed across a window W wide, round a blank area (pixels, or null).
  // Returns the strip's height.
  place(W, blank) {
    const doc = this.header.ownerDocument;
    this.header.classList.add("strip");
    const view = doc.defaultView;
    const items = [];
    const els = {};
    for (const s of STRIP) {
      const el = this.boxOf(s);
      if (!el) continue;
      els[s.id] = el;
      el.classList.add("strip-piece");
      el.classList.remove("strip-off");
      for (const k of STYLE) el.style[k] = "";
      const off = el.hidden || view?.getComputedStyle(el).display === "none";
      if (off) continue;
      items.push({ id: s.id, w: Math.ceil(el.getBoundingClientRect().width) });
    }
    const plan = placeStrip({ W, items, blank });
    for (const [id, el] of Object.entries(els)) {
      const r = plan.at[id];
      if (!r) {
        if (plan.dropped.includes(id)) el.classList.add("strip-off");
        continue;
      }
      const narrowed = r.w < (items.find((i) => i.id === id)?.w ?? 0);
      Object.assign(el.style, { left: `${r.x}px`, top: `${r.y}px`, width: narrowed ? `${r.w}px` : "", height: `${r.h}px` });
    }
    this.header.style.height = `${plan.h}px`;
    this.plan = plan;
    // A piece's words growing or shrinking (the launch monitor's, a
    // course's name): placed again.
    if (!this.sizes && view?.ResizeObserver) {
      this.sizes = new view.ResizeObserver(() => this.changed());
      for (const el of Object.values(els)) this.sizes.observe(el);
    }
    return plan.h;
  }

  // Back in the one window's top bar, as it was.
  detach() {
    this.closeMore();
    this.sizes?.disconnect();
    this.sizes = null;
    this.header.classList.remove("strip");
    this.header.style.height = "";
    for (const s of STRIP) {
      const el = this.boxOf(s);
      if (!el) continue;
      el.classList.remove("strip-piece", "strip-off");
      for (const k of STYLE) el.style[k] = "";
    }
    this.plan = null;
  }

  // The words: where you are, the hole, the recording's pill, the launch
  // monitor's tone, the number on the mark. Cheap: only what's changed is
  // touched.
  refresh() {
    let f = {};
    try {
      f = this.facts() ?? {};
    } catch {
      return;
    }
    const w = stripWords(f);
    const rec = recordPill(f.rec ?? {});
    const tone = monitorTone(f.monitor);
    const n = markCount(f.waiting);
    const key = JSON.stringify([w, rec, tone, n]);
    if (key === this.shown) return;
    this.shown = key;
    if (this.where) {
      this.where.querySelector(".strip-door").textContent = w.door;
      this.where.querySelector(".strip-place").textContent = w.place;
    }
    if (this.hole) {
      this.hole.hidden = !w.hole;
      if (w.hole) {
        this.hole.querySelector(".strip-hole-line").textContent = w.hole.line;
        this.hole.querySelector(".strip-hole-length").textContent = w.hole.length;
      }
    }
    const recBtn = this.$("#video-rec");
    if (recBtn) {
      const sub = recBtn.querySelector(".rec-sub");
      if (sub) sub.textContent = rec.sub;
      recBtn.classList.toggle("room-low", rec.tone === "low");
    }
    this.$("#status")?.classList.toggle("strip-warn", tone === "warn");
    if (this.count) {
      this.count.textContent = n;
      this.count.hidden = !n;
    }
  }

  // ⋯: Arrange, and the power button where there is one.
  openMore() {
    const doc = this.more.ownerDocument;
    if (!this.drop || this.drop.ownerDocument !== doc) {
      this.drop?.remove();
      this.drop = doc.createElement("div");
      this.drop.className = "bar-drop strip-more-drop";
      this.drop.setAttribute("role", "menu");
      this.drop.setAttribute("aria-label", "More");
      this.drop.addEventListener("click", (e) => {
        const b = e.target.closest?.("button[data-more]");
        if (!b) return;
        const id = b.dataset.more;
        this.closeMore();
        if (id === "arrange") this.arrange(this.more);
        else if (id === "power") this.power(this.more);
      });
    }
    const rows = MORE.filter((m) => m.id !== "power" || this.canPower());
    this.drop.innerHTML = rows.map((m) => `<button type="button" role="menuitem" data-more="${m.id}"><span class="bar-drop-name">${m.name}</span>${m.id === "arrange" ? "<kbd>Shift + B</kbd>" : ""}</button>`).join("");
    doc.body.appendChild(this.drop);
    this.drop.hidden = false;
    const r = this.more.getBoundingClientRect();
    const win = doc.defaultView;
    this.drop.style.top = `${Math.round(r.bottom + 6)}px`;
    this.drop.style.left = `${Math.round(Math.max(8, Math.min(r.right - this.drop.offsetWidth, (win?.innerWidth ?? 0) - this.drop.offsetWidth - 8)))}px`;
    this.more.setAttribute("aria-expanded", "true");
    doc.addEventListener("pointerdown", this.away, true);
    doc.addEventListener("keydown", this.keys, true);
    this.drop.querySelector("button")?.focus({ preventScroll: true });
  }

  closeMore() {
    if (!this.drop || this.drop.hidden) return;
    const doc = this.drop.ownerDocument;
    doc.removeEventListener("pointerdown", this.away, true);
    doc.removeEventListener("keydown", this.keys, true);
    this.drop.hidden = true;
    this.more?.setAttribute("aria-expanded", "false");
  }
}
