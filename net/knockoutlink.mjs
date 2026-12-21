// Last One Holing with friends: this bay's connection to the knockout's room
// on the relay (relay/knockout.mjs, docs/LAST-ONE-HOLING-PLAN.md step 2). It
// says hello (making the room, or joining it by its code), keeps every op
// the room sends in order (sim/knockoutnet.mjs takeOps) for the course to
// play into its copy of the referee, keeps the room's clock (its time is
// the round's, in seconds), and comes back after a drop - saying hello
// again, so the room sends the round so far and it carries on.
//
// Straight from the page to the relay (as the ladders are): it needs only a
// WebSocket, so it's the same on the PC, the phone and the web.

import { takeOps } from "../sim/knockoutnet.mjs";
import { saysQuery } from "../sim/versiongate.mjs";

const RETRY_MS = 2000;
const RETRY_MAX = 30000;
const PING_MS = 30000;
// What's said while the connection's down, kept to send once it's back.
const QUEUE = 60;

export class KnockoutLink {
  // relay: wss://...; code: the room's; hello(): this bay's hello (sim/
  // knockoutnet.mjs's shape); says: which app and version (sim/versiongate.mjs
  // appSays); onMessage(m): each message from the room; onState(): the
  // connection's come or gone.
  constructor({ relay, code, hello, says = {}, onMessage = () => {}, onState = () => {}, WebSocketImpl = globalThis.WebSocket, clock = () => performance.now() / 1000 }) {
    Object.assign(this, { relay, code, hello, says, onMessage, onState, WebSocketImpl, clock });
    this.log = [];
    this.shots = [];
    this.lobby = null;
    this.started = null;
    this.state = "connecting";
    this.error = null;
    this.ended = false;
    this.queue = [];
    this.offset = null;
    this.wait = RETRY_MS;
  }

  url() {
    return `${String(this.relay).replace(/\/+$/, "")}/ko?room=${encodeURIComponent(this.code)}${saysQuery(this.says)}`;
  }

  start() {
    if (this.ended) return this;
    let ws;
    try {
      ws = new this.WebSocketImpl(this.url());
    } catch {
      return this.retry();
    }
    this.ws = ws;
    ws.onopen = () => {
      this.state = "open";
      this.wait = RETRY_MS;
      ws.send(JSON.stringify(this.hello()));
      for (const m of this.queue.splice(0)) ws.send(m);
      clearInterval(this.pinger);
      this.pinger = setInterval(() => ws.readyState === 1 && ws.send("ping"), PING_MS);
      this.onState();
    };
    ws.onmessage = (e) => this.heard(e.data);
    ws.onclose = () => {
      clearInterval(this.pinger);
      if (this.ws !== ws) return;
      this.ws = null;
      if (this.ended) return;
      this.state = "down";
      this.onState();
      this.retry();
    };
    ws.onerror = () => {};
    return this;
  }

  retry() {
    if (this.ended) return this;
    clearTimeout(this.again);
    this.again = setTimeout(() => this.start(), this.wait);
    this.wait = Math.min(RETRY_MAX, this.wait * 2);
    return this;
  }

  heard(data) {
    if (data === "pong" || typeof data !== "string") return;
    let m;
    try {
      m = JSON.parse(data);
    } catch {
      return;
    }
    if (!m || typeof m.type !== "string") return;
    // The room's clock: the latest batch's time, less however long it took
    // to come - the quickest to come says it best, so the most it's been.
    if (Number.isFinite(m.now)) {
      const off = m.now - this.clock();
      this.offset = this.offset == null ? off : Math.max(this.offset, off);
    }
    if (m.type === "refused") {
      this.error = m.error ?? "Refused";
      this.close();
    } else if (m.type === "lobby") this.lobby = m;
    else if (m.type === "start") this.started = m;
    else if (m.type === "ops") {
      takeOps(this.log, m);
      if (Array.isArray(m.shots)) this.shots.push(...m.shots);
    }
    this.onMessage(m);
  }

  // The room's time now, in seconds (its clock, as best this bay can tell).
  time() {
    return this.clock() + (this.offset ?? 0);
  }

  send(m) {
    const text = JSON.stringify(m);
    if (this.ws?.readyState === 1) this.ws.send(text);
    else if (!this.ended && this.queue.length < QUEUE) this.queue.push(text);
  }

  // Left: the room told, and no coming back.
  close() {
    if (this.ended) return;
    this.ended = true;
    this.state = "closed";
    clearTimeout(this.again);
    clearInterval(this.pinger);
    try {
      if (this.ws?.readyState === 1) this.ws.send(JSON.stringify({ op: "leave" }));
      this.ws?.close();
    } catch {
      // Gone.
    }
    this.ws = null;
    this.onState();
  }
}
