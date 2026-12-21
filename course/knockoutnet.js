// Last One Holing with friends (docs/LAST-ONE-HOLING-PLAN.md, step 2): a
// room on the relay by code, 8 to 100 golfers, the empty places filled by
// made-up golfers. The room is the referee (relay/knockout.mjs); this PC
// keeps a copy of it, played from the room's ops (sim/knockoutnet.mjs), and
// draws the lists, the clock and the crowd from that copy just as it does on
// your own (course/knockout.js). What happens here - your hole up, each
// stroke with its flight, your score, nearest the pin's shot, who you watch -
// goes to the room, and comes back with everyone else's.
//
// Making or joining a room, its lobby and Start are in Last One Holing's
// panel section (renderKnockoutRoom, in renderKnockoutPanel).
// Part of CourseMode (course.js), split out of it: these methods are
// added to CourseMode.prototype there and run with `this` the course.

import { newRoom, tick } from "../sim/knockoutroom.mjs";
import { KNOCKOUT, settingsWords, cleanKnockoutSettings } from "../sim/knockout.mjs";
import { catchUp, cardOf, cardRefusal, friendShot } from "../sim/knockoutnet.mjs";
import { okPath, thinPath } from "../sim/netpath.mjs";
import { newCode, readCode, showCode, cleanHoleSpecs } from "../sim/netgame.mjs";
import { sourceOfDevice } from "../sim/shotsource.mjs";
import { KnockoutLink } from "../net/knockoutlink.mjs";
import { saveSetting, loadSetting, esc } from "../util.js";

const TICK_MS = 250;
// Friends' flights waiting for their hole to be drawn here, kept at most.
const SHOTS_KEPT = 400;

export class CourseKnockoutNet {
  // The room's time (seconds), or this PC's own on your own.
  koNow(ko = this.round?.knockout) {
    return ko?.net ? ko.net.time() : performance.now() / 1000;
  }

  // This bay's id in rooms: made once, kept.
  koPlayerId() {
    let id = loadSetting("knockoutId", "");
    if (!/^[A-Za-z0-9_-]{6,40}$/.test(id)) {
      const a = new Uint8Array(12);
      globalThis.crypto.getRandomValues(a);
      id = `b${[...a].map((b) => b.toString(36).padStart(2, "0")).join("")}`.slice(0, 24);
      saveSetting("knockoutId", id);
    }
    return id;
  }

  // The relay, which app this is and how it swings (app.js sets
  // knockoutNet): null while online play's off - or, for a guest on the web
  // version, once they've been asked to sign in (guests play on their own).
  koConfig({ ask = false } = {}) {
    const c = this.knockoutNet?.();
    if (ask && c?.held?.()) return null;
    if (!c?.relay) {
      if (ask) this.onToast("Online is off on this PC - turn it on in the Online tab to play with friends", 4000);
      return null;
    }
    return c;
  }

  // A course's card, as this PC has it: null if it hasn't the course.
  async koCard(id, holes) {
    const course = await fetch(`/api/courses/${encodeURIComponent(id)}`)
      .then((r) => (r.ok ? r.json() : null))
      .catch(() => null);
    if (!course?.holes?.length) return null;
    cleanHoleSpecs(course);
    return { card: cardOf(course, holes), name: course.name ?? id };
  }

  async koEntrant() {
    const name = this.players[0] ?? "You";
    const who = await this.seasonHandicap(name);
    const index = Number.isFinite(who?.index) ? who.index : Number.isFinite(who?.realIndex) ? who.realIndex : null;
    return { id: this.koPlayerId(), name, index, kind: this.koConfig()?.kind?.() ?? "monitor" };
  }

  // A room of your own: its code to share, the settings as they are here.
  async knockoutMakeRoom() {
    if (!this.koConfig({ ask: true })) return;
    const id = this.settings.courseId;
    if (!id) return this.onToast("Pick a course first", 2500);
    const s = this.knockoutSettings();
    const mine = await this.koCard(id, s.holes);
    if (!mine) return this.onToast("Couldn't load that course", 2500);
    const me = await this.koEntrant();
    this.koOpenLink(newCode(), () => ({ op: "hello", ...me, make: { settings: s, course: { id, name: mine.name }, card: mine.card } }));
  }

  // Into a friend's room, by its code.
  async knockoutJoinRoom(typed) {
    if (!this.koConfig({ ask: true })) return;
    const code = readCode(typed);
    if (!code) return this.onToast("That isn't a room's code - it's six letters and numbers", 3000);
    const me = await this.koEntrant();
    this.koOpenLink(code, () => ({ op: "hello", ...me }));
  }

  koOpenLink(code, hello) {
    this.koLink?.close();
    const cfg = this.koConfig();
    const link = new KnockoutLink({
      relay: cfg.relay,
      code,
      hello,
      says: cfg.says?.() ?? {},
      onMessage: (m) => this.koHeard(link, m),
      onState: () => this.koLink === link && this.renderKnockoutPanel(),
    });
    this.koLink = link;
    link.start();
    this.renderKnockoutPanel();
  }

  // Out of the room (the lobby's Leave, or the round left).
  knockoutLeaveRoom() {
    this.koLink?.close();
    this.koLink = null;
    this.renderKnockoutPanel();
  }

  async koHeard(link, m) {
    if (this.koLink !== link && this.round?.knockout?.net !== link) return;
    if (m.type === "refused") {
      this.onToast(m.error ?? "The room said no", 5000);
      if (this.koLink === link) this.koLink = null;
      return this.renderKnockoutPanel();
    }
    if (m.type === "lobby") {
      // Joining: the room's course here, as the room plays it - or say so.
      if (!link.checked && m.maker !== this.koPlayerId()) {
        link.checked = true;
        const mine = await this.koCard(m.course?.id, m.card?.length ?? 18);
        const why = cardRefusal(mine?.card, m.card ?? []);
        if (why) {
          this.onToast(`${why} (${m.course?.name ?? m.course?.id})`, 6000);
          return this.knockoutLeaveRoom();
        }
      }
      return this.renderKnockoutPanel();
    }
    if (m.type === "start") return this.koStarted(link, m);
  }

  // The room's round has started: the course's round, with this PC's copy of
  // the referee made from what the room sent (a bay back after a drop
  // carries on with the one it has).
  koStarted(link, m) {
    if (this.round?.knockout?.net === link) return;
    this.pendingKnockout = { net: link, seed: m.seed, settings: cleanKnockoutSettings(m.settings), card: m.card, real: m.real, me: m.you, name: this.players[0] ?? "You" };
    this.renderKnockoutPanel();
    // (The Online tab, where the room was made or joined: put away.)
    this.onKnockoutStarted?.();
    this.startRound(m.course.id);
  }

  // Called by knockoutStart (course/knockout.js): the round's knockout.
  knockoutNetStart(k) {
    const room = newRoom({ seed: k.seed, settings: { ...k.settings, holes: k.card.length === 18 ? 18 : 9 }, card: k.card, real: k.real });
    const ko = { room, me: k.me, net: k.net, applied: 0, start: null, struck: 0, el: null, timer: null, upFor: null, doneFor: null };
    ko.timer = setInterval(() => this.knockoutTick(ko), TICK_MS);
    const friends = k.real.length - 1;
    this.onToast(`Last One Holing with ${friends ? `${friends} friend${friends === 1 ? "" : "s"}` : "the made-up golfers"}: ${settingsWords({ ...room.settings, golfers: room.n })}`, 5000);
    return ko;
  }

  // Out of the room for good: told, and this PC's link let go.
  knockoutNetLeave(ko) {
    ko.net?.close();
    if (this.koLink === ko.net) this.koLink = null;
    this.renderKnockoutPanel();
  }

  // ---- Each quarter second --------------------------------------------------------------

  knockoutNetTick(ko) {
    const r = this.round;
    const room = ko.room;
    const link = ko.net;
    // What the room's said, played into this copy.
    const { events, applied } = catchUp(room, link.log, ko.applied, KNOCKOUT);
    ko.applied = applied;
    this.koNetEvents(ko, events);
    if (this.round !== r || r.knockout !== ko) return;
    const t = this.koNow(ko);
    const H = room.hole;
    const me = this.me;
    const ready = !!r.hole && !this.switching;
    const key = H ? `${room.h}:${H.opens}` : null;
    // Nobody real left, and on to the last hole: once this PC's not busy.
    if (ko.toLast && ready) this.koToLast(ko);
    // The room's hole is up on this PC: told, and the crowd drawn.
    const here = ready && H && !H.closed && (H.extra || H.pin ? H.index === r.index && !!ko.sudden : H.h === r.index + 1);
    if (here && ko.upFor !== key) {
      ko.upFor = key;
      ko.struck = 0;
      ko.doneFor = null;
      ko.pending = null;
      r.holding = false;
      if (ko.sudden) ko.sudden.want = false;
      this.crowdBuild(ko);
      if (ko.out) {
        if (me) me.done = true;
        r.done = true;
        r.pending = false;
        if (!ko.watching) this.knockoutWatch(this.knockoutPick(), { auto: true });
      } else {
        // (Your own tee: nobody else's ball followed - course/knockout.js.)
        if (ko.watching) this.knockoutWatch(null, { still: true });
        link.send({ op: "up" });
      }
      this.render?.();
    }
    // This PC on the next hole before the room's opened it: nothing to hit
    // till it does (the shot's turned away, saying when - holdingWords).
    const early = ready && !room.over && !ko.out && (!H || H.closed) && (ko.sudden?.want ? r.index === ko.sudden.index : r.index === room.h);
    if (early && !r.holding) {
      r.holding = true;
      r.message = "The hole opens for everyone together";
      this.render?.();
    }
    // Your strokes, your score.
    if (H && !H.closed && ko.upFor === key && !ko.out && me) {
      if (ko.pending && t - ko.pending.at > 1) this.knockoutFlew(me, null, null);
      if (me.strokes > ko.struck) {
        ko.struck = me.strokes;
        link.send({ op: "stroke", n: me.strokes, swing: false, at: t });
      }
      if (me.done && me.scores[r.index] != null && !H.pin && ko.doneFor !== key) {
        ko.doneFor = key;
        link.send({ op: "done", n: me.scores[r.index] });
      }
    }
    // Friends' shots, drawn on their hole.
    this.koFriendShots(ko);
    // The made-up golfers moved on in this copy (never anyone real, nor a
    // hole closed: the room does that).
    if (H && !H.closed) tick(room, t, KNOCKOUT, { mirror: true });
    if (ko.watching && ko.auto && H && !H.closed) {
      const w = H.at[ko.watching];
      if (w && (w.done || w.late)) this.knockoutWatch(this.knockoutPick(), { auto: true });
    }
    this.renderKnockout(t);
  }

  // What the referee said as the room's ops were played in.
  koNetEvents(ko, events) {
    for (const e of events) {
      if (e.type === "closed") ko.opensAt = (e.op?.t ?? 0) + KNOCKOUT.between;
      if (e.type === "last") ko.toLast = !!ko.out;
      // Somebody's started watching you: said, with how many are now (the
      // owner, 19 December 2026: "the people being watched should know that
      // and how many people currently viewing them").
      if (e.type === "watch" && e.target === ko.me && e.watcher !== ko.me) {
        const who = ko.room.field.find((p) => p.id === e.watcher);
        const n = Object.values(ko.room.watch ?? {}).filter((x) => x === ko.me).length;
        if (who) this.onToast(`${who.name} is watching you${n > 1 ? ` - ${n} watching` : ""}`, 3000);
      }
    }
    this.knockoutEvents(events);
  }

  // Every hole but the last played out by the room: on to the last.
  koToLast(ko) {
    const r = this.round;
    ko.toLast = false;
    this.knockoutWatch(null);
    r.index = ko.room.card.length - 2;
    r.done = true;
    r.holding = false;
    this.nextHole();
  }

  koFriendShots(ko) {
    const link = ko.net;
    const H = ko.room.hole;
    if (!link.shots.length) return;
    const keep = [];
    for (const s of link.shots.splice(0)) {
      if (s.id === ko.me || !H || s.t < H.opens || H.pin || !okPath(s.flight)) continue;
      // (This PC not on that hole yet: kept till it is.)
      if (!ko.crowd || ko.crowd.h !== ko.room.h || ko.crowd.opens !== H.opens) keep.push(s);
      else this.crowdFriendShot(ko, s.id, friendShot(s.flight, s.t, s.k, s.putt));
    }
    link.shots.push(...keep.slice(-SHOTS_KEPT));
  }

  // ---- What this PC tells the room ----------------------------------------------------------

  // Your stroke, the moment it's struck: held till its flight's worked out
  // (knockoutFlew), and told with it - when it was struck as this PC tells
  // the room's time, so one struck in the clock's last second counts.
  knockoutNetStruck(ko, p, entry) {
    const kind = sourceOfDevice(entry?.deviceId) === "lm" ? "monitor" : "swing";
    ko.pending = { n: p.strokes, swing: true, kind, at: this.koNow(ko) };
  }

  // The stroke's flight worked out (course.js, as it's struck): told now.
  knockoutFlew(p, shot, result) {
    const ko = this.round?.knockout;
    if (!ko?.net || !ko.pending || p !== this.me) return;
    const flight = result?.path ? thinPath(result.path, result.flightPoints) : null;
    ko.net.send({ op: "stroke", ...ko.pending, flight, putt: !!shot?.putt });
    ko.pending = null;
  }

  // Said while a shot's turned away, before the next hole (course/
  // netflights.js holdingWords): for how long.
  knockoutHoldingWords() {
    const r = this.round;
    const ko = r?.knockout;
    if (!ko?.net || !r.holding) return null;
    const H = ko.room.hole;
    if (H && !H.closed) return "Waiting for everyone to finish";
    const left = Math.max(0, Math.ceil((ko.opensAt ?? 0) - this.koNow(ko)));
    return left ? `Everyone waits ${left} s` : "Opening";
  }

  // ---- The panel's part ----------------------------------------------------------------------

  // Last One Holing with friends, in its panel section: make a room or join
  // one by its code; in a room, its code, who's in it, and Start for its maker.
  renderKnockoutRoom() {
    const link = this.koLink;
    const playing = this.round?.knockout?.net;
    if (playing && !playing.ended) return `<h4>With friends</h4><p class="small">In a round in room <b>${esc(showCode(playing.code))}</b>.</p>`;
    if (!link || link.ended)
      return `<h4>With friends</h4>
        <p class="small muted">A room of your own: friends join with its code, the places nobody's taken are made-up golfers, and the room keeps the score - so nobody leaving ends it.</p>
        <div class="row-buttons"><button id="ko-make" title="A room for the settings above, on the course picked: share its code">Make a room</button>
        <input id="ko-code" placeholder="Code" maxlength="8" size="8" title="A friend's room's code"><button id="ko-join">Join</button></div>`;
    const L = link.lobby;
    const me = this.koPlayerId();
    const state = link.state === "open" ? "" : link.state === "down" ? " · reconnecting..." : " · connecting...";
    if (!L) return `<h4>With friends</h4><p class="small">Room <b>${esc(showCode(link.code))}</b>${state}</p><div class="row-buttons"><button id="ko-leave-room">Leave</button></div>`;
    const maker = L.players.find((p) => p.id === L.maker);
    const kind = (k) => (k === "swing" ? " (mouse, finger or controller)" : "");
    return `<h4>With friends</h4>
      <p>Room <b class="ko-code">${esc(showCode(L.code))}</b>${state}</p>
      <p class="small muted">${esc(L.course?.name ?? L.course?.id ?? "")}: ${esc(settingsWords({ ...L.settings, golfers: Math.max(L.settings.golfers, L.players.length) }))}</p>
      <ol class="ko-room">${L.players.map((p) => `<li>${esc(p.name)}${p.id === L.maker ? " · made it" : ""}${p.id === me ? " · you" : ""}${esc(kind(p.kind))}</li>`).join("")}</ol>
      <p class="small muted">${L.players.length} of ${Math.max(L.settings.golfers, L.players.length)}: made-up golfers take the other places.</p>
      <div class="row-buttons">${L.maker === me ? `<button id="ko-room-start" class="primary">Start the round</button>` : `<span class="small">Waiting for ${esc(maker?.name ?? "the room's maker")} to start</span>`} <button id="ko-leave-room">Leave</button></div>`;
  }

  // The room's lobby for the Online tab: "" unless one's open here and
  // its round hasn't started (then the lobby's drawn there, in place of
  // Host and Join).
  knockoutRoomHtml() {
    const link = this.koLink;
    if (!link || link.ended || this.round?.knockout?.net) return "";
    return this.renderKnockoutRoom().replace("<h4>With friends</h4>", "");
  }

  // The panel's buttons for it (renderKnockoutPanel, after drawing).
  wireKnockoutRoom(el) {
    el.querySelector("#ko-make")?.addEventListener("click", () => this.knockoutMakeRoom());
    const join = () => this.knockoutJoinRoom(el.querySelector("#ko-code")?.value);
    el.querySelector("#ko-join")?.addEventListener("click", join);
    el.querySelector("#ko-code")?.addEventListener("keydown", (e) => e.key === "Enter" && join());
    el.querySelector("#ko-leave-room")?.addEventListener("click", () => this.knockoutLeaveRoom());
    el.querySelector("#ko-room-start")?.addEventListener("click", () => this.koLink?.send({ op: "start" }));
  }
}
