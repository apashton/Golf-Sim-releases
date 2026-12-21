// Every shot of a round taped as it's played, for its highlights (sim/
// shottape.mjs has why and the rules; server/shottape.mjs keeps them).
//
// From the strike (begin) to a moment after the ball stops (rest), each
// frame the game draws is copied, made small, into a canvas of its own -
// right after it's drawn, while the game's canvas still holds it (app.js's
// loop: frame) - and encoded as H.264 on the processor (the graphics
// card's encoder was in the graphics crashes: replayring.js; the PC's own
// only if the processor's can't be had). Between shots nothing's copied or
// encoded. One encoder for the whole session, each shot beginning on a key
// frame; once the shot's done its frames are written out as an MP4 (sim/
// mp4mux.mjs) with the game's sound over the same moments (tapesound.js)
// and sent to the local server - both on another core (tapewrite.js), so
// the page doesn't miss a frame as the ball stops - and none is held in
// memory past its shot.
//
// Shots can overlap - online, a friend's ball still in the air as this
// bay's is struck, or several friends' together: each is its own file, cut
// from the one stream of frames, beginning on a key frame asked for as it
// begins.
//
// A shot's name is given as it's struck; `taped(file)` says whether its
// video's really there (being written, or kept by the server), so the round
// card offers only what will play. When taping stops, `why` says why - on
// the round card, and noted for the next report.
//
// Off where there's no server to keep them (the phone, the web version:
// GET /api/shottape isn't answered there) or no encoder.

import { TAPE, KEY_MS, TAPE_ENCODERS, tapeRound, tapeFile, tapeSize, tapeCut, frameDue, tapeStopAt, isTapeFile } from "./sim/shottape.mjs";
import { avcCodec } from "./sim/mp4mux.mjs";
import { sendTape } from "./tapewrite.js";
import { TapeSound } from "./tapesound.js";

// Frames waiting on the encoder before one's dropped.
const QUEUE_MOST = 3;

// Something wrong with the tapes, kept for the next report (once each).
const noted = new Set();
export function noteTape(message) {
  const text = String(message ?? "").slice(0, 300);
  if (!text || noted.has(text) || noted.size >= 8) return;
  noted.add(text);
  console.warn(text);
  try {
    fetch("/api/client-error", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ page: "index.html", kind: "shot videos", message: text }), keepalive: true }).catch(() => {});
  } catch {
    // Nothing to be done.
  }
}

class ShotTape {
  constructor() {
    this.on = false;
    // Why it's off (or a shot's video wasn't kept), in a player's words.
    this.why = null;
    this.asked = null;
    this.wanted = null; // a round begun before `ready` answered
    this.round = null;
    this.n = 0;
    this.live = []; // the shots being taped
    this.pending = []; // shots done, their last frames still coming
    this.have = new Set(); // this round's files the server has
    this.encoder = null;
    this.config = null;
    this.description = null;
    // Which encoder's asked for (TAPE_ENCODERS), moved on if one fails.
    this.accel = 0;
    this.lastFrame = null;
    this.lastKey = -Infinity;
    this.dropped = 0;
    this.canvas = null;
    this.sound = new TapeSound(null);
    // Told when a shot's video is kept or lost (the round card's buttons).
    this.onChange = null;
  }

  // The game's sound, for the videos' (audio/engine.js): given before
  // `ready`.
  useSound(audio) {
    this.sound = new TapeSound(audio);
  }

  // Whether this PC can tape and keep them: asked once, as the game starts.
  ready() {
    this.asked ??= this.ask();
    return this.asked;
  }

  async ask() {
    if (typeof VideoEncoder === "undefined" || typeof VideoFrame === "undefined") return false;
    try {
      const res = await fetch("/api/shottape");
      if (!res.ok || !(await res.json())?.on) return false;
    } catch {
      return false;
    }
    // Which encoder this PC has for the usual size (a window of another
    // shape is asked for as it's met: encoderFor).
    const usual = tapeSize(TAPE.width, TAPE.height);
    let found = -1;
    for (let k = 0; k < TAPE_ENCODERS.length && found < 0; k++) {
      try {
        if ((await VideoEncoder.isConfigSupported(this.configFor(usual, k))).supported) found = k;
      } catch {
        // Not one it knows: the next.
      }
    }
    if (found < 0) {
      this.why = "this PC has no video encoder for them";
      noteTape(`The round's shots can't be taped: no H.264 encoder (${avcCodec(usual.width, usual.height, TAPE.fps)}).`);
      return false;
    }
    this.accel = found;
    await this.sound.ready().catch(() => false);
    this.on = true;
    if (this.wanted) this.startRound(this.wanted);
    return true;
  }

  configFor(size, k = this.accel) {
    return { codec: avcCodec(size.width, size.height, TAPE.fps), width: size.width, height: size.height, bitrate: TAPE.bits, framerate: TAPE.fps, latencyMode: "realtime", hardwareAcceleration: TAPE_ENCODERS[k] ?? TAPE_ENCODERS[0], avc: { format: "avc" } };
  }

  // A round begun (or carried on): its shots' folder, every other round's
  // shots deleted by the server.
  startRound(id) {
    const round = tapeRound(id);
    if (!round) return;
    // (Asked before the server's answered: begun once it has.)
    this.wanted = id;
    if (!this.on) return;
    if (this.round !== round) {
      this.finishAll();
      this.round = round;
      this.n = 0;
      this.have = new Set();
    }
    this.sound.prepare();
    fetch("/api/shottape/start", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ round }) })
      .then((r) => (r.ok ? r.json() : null))
      .then((r) => {
        if (!r || this.round !== round) return;
        // (A round carried on: numbered on from its last shot, and the
        // shots it has still there to play.)
        if (r.shots > this.n) this.n = r.shots;
        for (const f of r.files ?? []) if (isTapeFile(f)) this.have.add(f);
        this.onChange?.();
      })
      .catch(() => {});
  }

  // Whether a shot's video is there to play: kept by the server, or still
  // being written.
  taped(file, round = this.round) {
    if (!file || !this.on || round !== this.round) return false;
    return this.have.has(file) || this.live.some((s) => s.file === file) || this.pending.some((s) => s.file === file);
  }

  // A shot's video still being written: resolves true once the server has
  // it, false if it's lost or isn't there after `ms` (the round's last
  // putt, asked for the moment the round's over).
  whenKept(file, ms = 6000) {
    if (this.have.has(file)) return Promise.resolve(true);
    const s = [...this.live, ...this.pending].find((x) => x.file === file);
    if (!s) return Promise.resolve(false);
    return new Promise((done) => {
      (s.waiters ??= []).push(done);
      setTimeout(() => done(this.have.has(file)), ms);
    });
  }

  // Those waiting on a shot's video told how it ended.
  tell(s) {
    for (const done of s.waiters ?? []) done(this.have.has(s.file));
    s.waiters = [];
  }

  // The names of every video there (as `taped`).
  get stored() {
    return new Set([...this.have, ...this.live.map((s) => s.file), ...this.pending.map((s) => s.file)]);
  }

  // A shot struck (this bay's, or a friend's flown here): its tape begins
  // with the next frame drawn, a key frame. Its file's name, or null when
  // it isn't taped.
  begin() {
    if (!this.on || !this.round) return null;
    this.n += 1;
    const file = tapeFile(this.n);
    const s = { round: this.round, file, began: performance.now(), rested: null, fromTs: null, toTs: null, samples: [], description: null, width: 0, height: 0 };
    this.live.push(s);
    s.timer = setTimeout(() => this.finish(s), tapeStopAt({ began: s.began, rested: Infinity }) - s.began + 50);
    this.sound.begin(Math.round(s.began * 1000));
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
  // a shot's. part: the screen's part of a picture drawn wider for a
  // recording ({ sx, sw }: widepicture.js screenPart) - the tape is what
  // the player saw.
  frame(source, part = null) {
    if (!this.live.length) return;
    const now = performance.now();
    for (const s of [...this.live]) if (now >= tapeStopAt({ began: s.began, rested: s.rested ?? Infinity })) this.finish(s);
    if (!this.live.length) return;
    if (!frameDue(now, this.lastFrame)) return;
    const cut = tapeCut(source.width, source.height, part);
    const size = cut && tapeSize(cut.sw, cut.sh);
    if (!size) return;
    try {
      if (!this.encoderFor(size)) return;
      if (this.encoder.encodeQueueSize >= QUEUE_MOST) {
        this.dropped++;
        return;
      }
      const g = this.canvas.getContext("2d", { alpha: false });
      // (Shrunk smoothly, as the recording's picture is - compositor.js
      // draw: the quick way left the leaves' edges crawling. Set each time,
      // as a canvas forgets it when it's resized.)
      g.imageSmoothingEnabled = true;
      g.imageSmoothingQuality = "high";
      g.drawImage(source, cut.sx, cut.sy, cut.sw, cut.sh, 0, 0, size.width, size.height);
      const ts = Math.round(now * 1000);
      const frame = new VideoFrame(this.canvas, { timestamp: ts });
      // (A shot's first frame is a whole picture: its file begins there.)
      const keyFrame = this.live.some((s) => s.fromTs == null) || now - this.lastKey >= KEY_MS;
      for (const s of this.live) {
        if (s.fromTs == null) {
          s.fromTs = ts;
          s.width = size.width;
          s.height = size.height;
        }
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
    this.config = this.configFor(size);
    this.description = null;
    const encoder = new VideoEncoder({ output: (chunk, meta) => this.encoded(chunk, meta), error: (err) => this.encoder === encoder && this.failed(err) });
    this.encoder = encoder;
    encoder.configure(this.config);
    for (const s of this.live) {
      s.fromTs = null;
      s.samples = [];
      s.description = null;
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

  // The earliest moment a shot still being taped needs its sound from
  // (null: none is).
  soundFrom(but = null) {
    const all = [...this.live, ...this.pending].filter((x) => x !== but);
    return all.length ? Math.min(...all.map((x) => x.fromTs ?? Math.round(x.began * 1000))) : null;
  }

  // A shot's tape done: its last frames (and its sound) waited for, then
  // out.
  finish(s) {
    if (!s || !this.live.includes(s)) return;
    clearTimeout(s.timer);
    this.live = this.live.filter((x) => x !== s);
    if (s.fromTs == null || !this.encoder) {
      this.sound.end(this.soundFrom());
      this.lost(s, "no picture was drawn while it flew");
      return this.tell(s);
    }
    this.pending.push(s);
    const encoder = this.encoder;
    encoder
      .flush()
      .catch(() => {})
      .then(() => this.sound.upTo(s.toTs))
      .catch(() => {})
      .then(() => {
        let part = null;
        try {
          part = this.sound.part(s.fromTs, s.toTs);
        } catch {
          // Its video without sound.
        }
        this.sound.end(this.soundFrom(s));
        return this.send(s, part);
      })
      .catch((err) => this.lost(s, err?.message ?? String(err)))
      .then(() => {
        this.pending = this.pending.filter((x) => x !== s);
        this.tell(s);
        this.onChange?.();
      });
  }

  // A shot's file made and sent; kept once the server says so.
  async send(s, part = null) {
    const samples = s.samples.slice(Math.max(0, s.samples.findIndex((x) => x.key)));
    s.samples = [];
    if (!samples.length || !samples[0]?.key) return this.lost(s, "its video had no whole picture to start from");
    if (!s.description) return this.lost(s, "the encoder never said how its video's read");
    // (The first picture held from where the sound starts, a moment before
    // the strike.)
    if (part && part.fromUs < samples[0].ts) samples[0] = { ...samples[0], ts: part.fromUs };
    // (Written on another core: tapewrite.js. Its frames moved there rather
    // than copied when no other shot shares them.)
    const alone = !this.live.length && this.pending.every((x) => x === s);
    const said = await sendTape({ url: this.url(s.file, s.round), width: s.width, height: s.height, description: s.description, samples, sound: part?.sound ?? null }, { alone });
    if (!said.ok) return this.lost(s, said.error);
    if (s.round === this.round) this.have.add(s.file);
  }

  // A shot whose video wasn't made or kept: said once, noted for the report.
  lost(s, why) {
    this.lostCount = (this.lostCount ?? 0) + 1;
    noteTape(`A shot's video wasn't kept (${s.file}): ${why}.`);
  }

  // For a report: taping on or not (and why), this round's shots begun,
  // kept and lost.
  report() {
    return { on: this.on, why: this.why, round: this.round, begun: this.n, kept: this.have.size, lost: this.lostCount ?? 0, dropped: this.dropped, encoder: TAPE_ENCODERS[this.accel] ?? null };
  }

  // The encoder's stopped: the PC's other one tried from the next shot,
  // and with none left the taping's off for the session.
  failed(err) {
    const said = err?.message ?? String(err);
    for (const s of this.live) {
      clearTimeout(s.timer);
      this.tell(s);
    }
    this.live = [];
    this.sound.end(null);
    this.closeEncoder();
    if (this.accel + 1 < TAPE_ENCODERS.length) {
      this.accel += 1;
      noteTape(`The shots' video encoder stopped (${said}); trying the PC's other one.`);
    } else {
      this.on = false;
      this.why = "the PC's video encoder stopped";
      noteTape(`The round's shots stopped being taped: ${said}.`);
    }
    this.onChange?.();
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
