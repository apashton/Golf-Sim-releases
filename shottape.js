// Every shot of a round taped as it's played, for its highlights (sim/
// shottape.mjs has why and the rules; server/shottape.mjs keeps them).
//
// From the strike (begin) to a moment after the ball stops (rest), each
// frame the game draws is copied, made small, into a canvas of its own -
// right after it's drawn, while the game's canvas still holds it (app.js's
// loop: frame) - and encoded as H.264 on the processor (the graphics
// card's encoder was in the graphics crashes: replayring.js). Between
// shots nothing's copied or encoded. One encoder for the whole session,
// each shot beginning on a key frame; once the shot's done its frames are
// written out as an MP4 (sim/mp4mux.mjs) and sent to the local server, so
// none is held in memory past its shot.
//
// Shots can overlap - online, a friend's ball still in the air as this
// bay's is struck, or several friends' together: each is its own file, cut
// from the one stream of frames, beginning on a key frame asked for as it
// begins.
//
// Off where there's no server to keep them (the phone, the web version:
// GET /api/shottape isn't answered there) or no encoder.

import { TAPE, KEY_MS, tapeRound, tapeFile, tapeSize, frameDue, tapeStopAt } from "./sim/shottape.mjs";
import { muxMp4, avcCodec } from "./sim/mp4mux.mjs";

// Frames waiting on the encoder before one's dropped.
const QUEUE_MOST = 3;

class ShotTape {
  constructor() {
    this.on = false;
    this.round = null;
    this.n = 0;
    this.live = []; // the shots being taped
    this.pending = []; // shots done, their last frames still coming
    this.encoder = null;
    this.config = null;
    this.description = null;
    this.lastFrame = null;
    this.lastKey = -Infinity;
    this.dropped = 0;
    this.canvas = null;
  }

  // Whether this PC can tape and keep them: asked once, as the game starts.
  async ready() {
    if (typeof VideoEncoder === "undefined" || typeof VideoFrame === "undefined") return false;
    try {
      const res = await fetch("/api/shottape");
      if (!res.ok || !(await res.json())?.on) return false;
    } catch {
      return false;
    }
    this.on = true;
    return true;
  }

  // A round begun (or carried on): its shots' folder, every other round's
  // shots deleted by the server.
  startRound(id) {
    const round = tapeRound(id);
    if (!this.on || !round) return;
    if (this.round !== round) {
      this.finishAll();
      this.round = round;
      this.n = 0;
    }
    fetch("/api/shottape/start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ round }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((r) => {
        // (A round carried on: numbered on from its last shot.)
        if (r && this.round === round && r.shots > this.n) this.n = r.shots;
      })
      .catch(() => {});
  }

  // A shot struck (this bay's, or a friend's flown here): its tape begins
  // with the next frame drawn, a key frame. Its file's name, or null when
  // it isn't taped.
  begin() {
    if (!this.on || !this.round) return null;
    this.n += 1;
    const file = tapeFile(this.n);
    const s = { round: this.round, file, began: performance.now(), rested: null, fromTs: null, toTs: null, samples: [], description: null };
    this.live.push(s);
    s.timer = setTimeout(() => this.finish(s), tapeStopAt({ began: s.began, rested: Infinity }) - s.began + 50);
    return file;
  }

  // A shot's ball has stopped (its file's name; none: this bay's last): the
  // tape runs on a moment.
  rest(file = null) {
    const s = file ? this.live.find((x) => x.file === file) : this.live.at(-1);
    if (!s || s.rested != null) return;
    s.rested = performance.now();
    // (Done on time even when no frame's drawn after - a still picture, the
    // round's card: the round's last putt is in its highlights.)
    clearTimeout(s.timer);
    s.timer = setTimeout(() => this.finish(s), tapeStopAt(s) - s.rested + 50);
  }

  // Each frame the game draws, straight after (app.js): copied while it's
  // a shot's.
  frame(source) {
    if (!this.live.length) return;
    const now = performance.now();
    for (const s of [...this.live]) if (now >= tapeStopAt({ began: s.began, rested: s.rested ?? Infinity })) this.finish(s);
    if (!this.live.length) return;
    if (!frameDue(now, this.lastFrame)) return;
    const size = tapeSize(source.width, source.height);
    if (!size) return;
    try {
      if (!this.encoderFor(size)) return;
      if (this.encoder.encodeQueueSize >= QUEUE_MOST) {
        this.dropped++;
        return;
      }
      const g = this.canvas.getContext("2d", { alpha: false });
      g.drawImage(source, 0, 0, size.width, size.height);
      const ts = Math.round(now * 1000);
      const frame = new VideoFrame(this.canvas, { timestamp: ts });
      // (A shot's first frame is a whole picture: its file begins there.)
      const keyFrame = this.live.some((s) => s.fromTs == null) || now - this.lastKey >= KEY_MS;
      for (const s of this.live) {
        if (s.fromTs == null) s.fromTs = ts;
        s.toTs = ts;
      }
      if (keyFrame) this.lastKey = now;
      this.lastFrame = now;
      try {
        this.encoder.encode(frame, { keyFrame });
      } finally {
        frame.close();
      }
    } catch (err) {
      this.failed(err);
    }
  }

  // The encoder for this size: made the first time, made again if the
  // game's window changes shape. False while it can't be.
  encoderFor(size) {
    if (this.encoder && this.config && this.config.width === size.width && this.config.height === size.height) return this.encoder.state === "configured";
    // (A shot part taped at the old size is let go: its frames can't be
    // joined to the new size's.)
    if (this.encoder) this.closeEncoder();
    this.canvas ??= document.createElement("canvas");
    this.canvas.width = size.width;
    this.canvas.height = size.height;
    this.config = { codec: avcCodec(size.width, size.height, TAPE.fps), width: size.width, height: size.height, bitrate: TAPE.bits, framerate: TAPE.fps, latencyMode: "realtime", hardwareAcceleration: "prefer-software", avc: { format: "avc" } };
    this.description = null;
    this.encoder = new VideoEncoder({ output: (chunk, meta) => this.encoded(chunk, meta), error: (err) => this.failed(err) });
    this.encoder.configure(this.config);
    for (const s of this.live) {
      s.fromTs = null;
      s.samples = [];
    }
    return true;
  }

  encoded(chunk, meta) {
    if (meta?.decoderConfig?.description) {
      const d = meta.decoderConfig.description;
      this.description = new Uint8Array(d.buffer ? d.buffer.slice(d.byteOffset ?? 0, (d.byteOffset ?? 0) + d.byteLength) : d.slice(0));
    }
    const ts = chunk.timestamp;
    // (Every shot this frame's in: overlapping shots share it.)
    const into = [...this.live, ...this.pending].filter((x) => x.fromTs != null && ts >= x.fromTs && (x.toTs == null || ts <= x.toTs));
    if (!into.length) return;
    const data = new Uint8Array(chunk.byteLength);
    chunk.copyTo(data);
    for (const s of into) {
      s.description ??= this.description;
      s.samples.push({ data, ts, key: chunk.type === "key" });
    }
  }

  // Every shot being taped done now (a new round).
  finishAll() {
    for (const s of [...this.live]) this.finish(s);
  }

  // A shot's tape done: its last frames waited for, then out.
  finish(s) {
    if (!s || !this.live.includes(s)) return;
    clearTimeout(s.timer);
    this.live = this.live.filter((x) => x !== s);
    if (s.fromTs == null || !this.encoder) return;
    this.pending.push(s);
    const encoder = this.encoder;
    encoder
      .flush()
      .catch(() => {})
      .then(() => {
        this.pending = this.pending.filter((x) => x !== s);
        this.send(s);
      });
  }

  send(s) {
    const samples = s.samples.slice(s.samples.findIndex((x) => x.key));
    if (!samples.length || !samples[0]?.key || !s.description || !this.config) return;
    const made = muxMp4({ width: this.config.width, height: this.config.height, description: s.description, samples });
    s.samples = [];
    if (!made) return;
    fetch(`/api/shottape/${s.round}/${s.file}`, { method: "POST", headers: { "Content-Type": "video/mp4" }, body: new Blob([made.bytes], { type: "video/mp4" }) }).catch((err) => console.warn("A shot's video couldn't be kept:", err.message));
  }

  failed(err) {
    console.warn("The round's shots stopped being taped:", err?.message ?? err);
    for (const s of this.live) clearTimeout(s.timer);
    this.live = [];
    this.closeEncoder();
    this.on = false;
  }

  closeEncoder() {
    const e = this.encoder;
    this.encoder = null;
    this.config = null;
    this.description = null;
    try {
      if (e && e.state !== "closed") e.close();
    } catch {
      // Closed already.
    }
  }

  // A shot's video's address.
  url(file, round = this.round) {
    return `/api/shottape/${round}/${file}`;
  }
}

export const shotTape = new ShotTape();
