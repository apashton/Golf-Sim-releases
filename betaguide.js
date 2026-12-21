// The Beta checks box (the owner, 17 December 2026: "move it out of
// setting and put it in the sidebar like messages. Allow the beta to enter
// the hole being requested and do what's being requested. And feedback
// without having to go through setting ... I want to be able to confirm ok
// etc but it's just overwhelming"): A² Golf Beta's checks list
// (sim/betachecks.mjs) one check at a time, in a box of the command centre
// that starts in the drawer down the right, as Messages can be. Each check
// is its one line and where to try it; Take me there sets it up (the hole
// played, the hole builder opened, the mode); OK, or Not right with a few
// words, and the next one comes up. A box of its own words sends the
// answers so far, and anything else, to Claude as a report - no Settings
// on the way. The whole list, a group approved in one go, stays under
// Settings → System → Things to try in the Beta. Shown only in the Beta
// (showChecks); hidden otherwise, so it's no box at all.

import { CHECKS_KEPT, DEVICES, NOTE_MAX, SAY_MAX, checksView, nextCheck, guideOrder, goWords, goWants, withMark, withNote } from "./sim/betachecks.mjs";
import { readGraphics } from "./sim/graphics.mjs";
import { loadSetting, saveSetting, esc } from "./util.js";

export class BetaGuide {
  // system: the Windows app's SystemMenu (its betaChecks, showChecks() and
  // sendChecks()). go(go): set a check up (app.js). nameOf(id): a course's
  // name. onChange(): the box's size or showing changed.
  constructor({ system, go = async () => {}, nameOf = () => null, onChange = () => {} }) {
    this.system = system;
    this.go = go;
    this.nameOf = nameOf;
    this.onChange = onChange;
    this.el = document.createElement("section");
    this.el.className = "beta-guide";
    this.el.setAttribute("aria-label", "Beta checks");
    this.el.hidden = true;
    this.at = null;
    this.noting = false;
    this.msg = "";
    this.say = "";
    this.el.addEventListener("click", (e) => this.click(e));
    this.el.addEventListener("input", (e) => {
      if (e.target.dataset.say !== undefined) this.say = e.target.value;
    });
  }

  get checks() {
    return this.system?.betaChecks ?? null;
  }
  view() {
    return checksView(this.checks ?? [], loadSetting(CHECKS_KEPT, {}));
  }

  // The checks have come (or the Beta's said it's the Beta): shown.
  refresh() {
    const on = !!(this.system?.showChecks() && this.checks?.length);
    const was = this.el.hidden;
    this.el.hidden = !on;
    if (on) this.render();
    if (was !== this.el.hidden) this.onChange();
  }

  // The check showing: the one picked, if it's still there, else the next
  // still to do.
  current(v) {
    const all = guideOrder(v);
    return all.find((c) => c.id === this.at) ?? nextCheck(v, null);
  }

  render() {
    const v = this.view();
    const c = this.current(v);
    this.at = c?.id ?? null;
    const all = guideOrder(v);
    const done = all.length - v.toDo;
    const head = `<h3>Beta checks <span class="small muted">${done} of ${all.length} done</span></h3>`;
    const say = `<div class="bg-say"><textarea data-say rows="2" maxlength="${SAY_MAX}" placeholder="Anything else to tell Claude - goes with your answers" aria-label="Anything else to tell Claude">${esc(this.say)}</textarea>
      <div class="buttons"><button data-bg="send">Send to Claude</button></div></div>`;
    const msg = this.msg ? `<p class="small bg-msg">${esc(this.msg)}</p>` : "";
    if (!c) {
      this.el.innerHTML = `${head}<p>All checked - thank you. Send them to Claude, with anything else to say.</p>${say}${msg}`;
      return this.onChange();
    }
    const n = all.indexOf(c) + 1;
    const group = v.groups.find((g) => g.items.includes(c));
    const where = goWords(c.go, this.nameOf);
    const wants = goWants(c.go, readGraphics(loadSetting("graphics", {})).setting);
    const marked = c.mark === "fine" ? "Marked OK" : c.mark === "wrong" ? "Marked not right" : "";
    this.el.innerHTML = `${head}
      <p class="small muted">${esc(group?.name ?? "")} - ${n} of ${all.length} - on the ${esc(DEVICES[c.device] ?? DEVICES.pc)}${marked ? ` - ${marked}` : ""}</p>
      <p class="bg-title"><b>${esc(c.from || c.id)}</b></p>
      <p class="bg-short">${esc(c.short || c.ask)}</p>
      ${wants ? `<p class="small bg-wants">${esc(wants)}</p>` : ""}
      ${where ? `<div class="buttons"><button data-bg="go" title="Sets it up: ${esc(where)}">Take me there: ${esc(where)}</button></div>` : ""}
      <details><summary class="small">The full ask</summary><p class="small">${esc(c.ask)}</p></details>
      ${
        this.noting
          ? `<input type="text" data-bg-note maxlength="${NOTE_MAX}" value="${esc(c.note)}" placeholder="What's not right, in a few words" aria-label="What's not right">
      <div class="buttons"><button data-bg="wrong-save">Save and next</button><button data-bg="cancel">Back</button></div>`
          : `<div class="buttons bg-answer"><button data-bg="ok" class="primary">OK</button><button data-bg="wrong">Not right</button><button data-bg="skip">Skip</button>${n > 1 ? '<button data-bg="back">Back</button>' : ""}</div>`
      }
      ${say}${msg}`;
    if (this.noting) this.el.querySelector("[data-bg-note]")?.focus();
    this.onChange();
  }

  // The next check after this one (still to do), or the one before (Back).
  move(v, back = false) {
    const all = guideOrder(v);
    if (back) {
      const i = all.findIndex((c) => c.id === this.at);
      this.at = all[Math.max(0, i - 1)]?.id ?? null;
    } else this.at = nextCheck(v, this.at)?.id ?? null;
    this.noting = false;
  }

  async click(e) {
    const b = e.target.closest("button[data-bg]");
    if (!b) return;
    b.blur();
    const act = b.dataset.bg;
    const v = this.view();
    const c = this.current(v);
    this.msg = "";
    if (act === "go" && c?.go) {
      await this.go(c.go);
      return;
    }
    if (act === "send") {
      b.disabled = true;
      const r = await this.system.sendChecks(this.say);
      this.msg = r.ok ? `Sent as report #${r.number}. Thank you!` : r.queued ? (r.error ?? "Saved - it goes by itself when GitHub can be reached.") : (r.error ?? "Couldn't send it.");
      if (r.ok || r.queued) this.say = "";
      return this.render();
    }
    if (!c) return this.render();
    let kept = loadSetting(CHECKS_KEPT, {});
    if (act === "ok") {
      saveSetting(CHECKS_KEPT, withMark(kept, c.id, "fine"));
      this.move(this.view());
    } else if (act === "wrong") this.noting = true;
    else if (act === "cancel") this.noting = false;
    else if (act === "wrong-save") {
      kept = withMark(kept, c.id, "wrong");
      kept = withNote(kept, c.id, this.el.querySelector("[data-bg-note]")?.value ?? "");
      saveSetting(CHECKS_KEPT, kept);
      this.move(this.view());
    } else if (act === "skip") this.move(v);
    else if (act === "back") this.move(v, true);
    // (The list under Settings shows the same marks.)
    this.system.renderChecks?.();
    this.render();
  }
}
