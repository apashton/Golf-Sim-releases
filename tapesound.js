// The sound of a round's shots' videos (sim/tapesound.mjs has why and the
// rules): the game's sound, before the volume, taken on its own thread
// (audio/tapetap.js) while a shot's being taped, encoded as it comes and
// kept until the shot's file is written (shottape.js asks for its part).
// Between shots nothing's sent or encoded. No sound to have - it's off, or
// the page is out of sight - is silence, so every shot's file has a sound
// track as long as its picture.

import { SOUND, SILENT_RATE, RATES, PRE_US, FLOWING_MS, WAIT_MS, soundConfigs, silenceUpTo, gapBefore, soundFor, opusPreSkip } from "./sim/tapesound.mjs";

// The most silence handed to the encoder in one go (frames).
const SILENCE_MOST = 4800;

export class TapeSound {
  // audio: the sound engine (audio/engine.js), or null - silence only.
  constructor(audio = null) {
    this.audio = audio;
    this.on = false;
    // Which encoder each rate can have (ready).
    this.can = new Map();
    this.codec = null;
    this.rate = null;
    this.encoder = null;
    this.description = null;
    this.node = null;
    this.loading = null;
    this.running = false;
    this.users = 0;
    this.startUs = null;
    this.fed = 0;
    this.lastPiece = -Infinity;
    this.kept = [];
    this.waiters = [];
  }

  // Whether this browser can encode sound, and how, asked once as the game
  // starts.
  async ready() {
    if (typeof AudioEncoder === "undefined" || typeof AudioData === "undefined") return false;
    for (const rate of RATES) {
      for (const c of soundConfigs(rate)) {
        try {
          if ((await AudioEncoder.isConfigSupported(c.config)).supported) {
            this.can.set(rate, c);
            break;
          }
        } catch {
          // Not one it knows: the next.
        }
      }
    }
    this.on = this.can.size > 0;
    return this.on;
  }

  // The game's sound tapped, once it has a sound to tap: the worklet that
  // hands it over, behind a limiter of its own (what's tapped is before the
  // game's). Called as a round begins and at each shot till it's there.
  prepare() {
    if (!this.on || this.node || this.loading) return;
    const ctx = this.audio?.context?.();
    if (!ctx?.audioWorklet || typeof AudioWorkletNode === "undefined") return;
    // (A rate that can't be encoded: silence, at one that can.)
    if (this.rate != null ? this.rate !== ctx.sampleRate : !this.can.has(ctx.sampleRate)) return;
    this.loading = ctx.audioWorklet
      .addModule("/audio/tapetap.js")
      .then(() => {
        const node = new AudioWorkletNode(ctx, "tape-tap", { numberOfInputs: 1, numberOfOutputs: 1, outputChannelCount: [2], channelCount: 2, channelCountMode: "explicit", channelInterpretation: "speakers" });
        const limiter = ctx.createDynamicsCompressor();
        limiter.threshold.value = -6;
        limiter.ratio.value = 12;
        limiter.knee.value = 4;
        limiter.attack.value = 0.002;
        limiter.release.value = 0.2;
        if (!this.audio.tapMix(limiter)) return;
        limiter.connect(node);
        // (It makes no sound of its own: joined to the speakers only so
        // it's run.)
        node.connect(ctx.destination);
        node.port.onmessage = (e) => this.piece(e.data);
        this.node = node;
        if (this.running) node.port.postMessage({ on: true });
      })
      .catch((err) => console.warn("The shots' videos have no sound:", err?.message ?? err));
  }

  // The encoder, made at the first shot: for the game's sound's rate, or
  // for silence.
  encoderReady() {
    if (this.encoder) return this.encoder.state === "configured";
    const ctxRate = this.audio?.context?.()?.sampleRate ?? null;
    const rate = this.can.has(ctxRate) ? ctxRate : this.can.has(SILENT_RATE) ? SILENT_RATE : [...this.can.keys()][0];
    const codec = this.can.get(rate);
    if (!codec) return false;
    try {
      this.encoder = new AudioEncoder({ output: (chunk, meta) => this.encoded(chunk, meta), error: (err) => this.failed(err) });
      this.encoder.configure(codec.config);
    } catch (err) {
      this.failed(err);
      return false;
    }
    this.codec = codec;
    this.rate = rate;
    return true;
  }

  // A shot's begun: its sound's kept from now (and the moment before).
  begin(nowUs) {
    if (!this.on) return;
    this.users++;
    this.prepare();
    if (this.running || !this.encoderReady()) return;
    this.running = true;
    this.startUs = nowUs;
    this.fed = 0;
    this.lastPiece = -Infinity;
    // (The sound's thread says when each piece was by the clock: what that
    // is on the picture's.)
    this.clockMs = Date.now() - performance.now();
    this.node?.port.postMessage({ on: true });
  }

  // A piece of the game's sound from its thread: laid where it was on the
  // picture's clock, with silence before it if the sound had stopped coming.
  piece(d) {
    if (!this.running || !d?.frames) return;
    const endUs = (Number.isFinite(d.at) ? d.at - this.clockMs : performance.now()) * 1000;
    if (d.pre && this.fed === 0) this.startUs = endUs - (d.frames * 1e6) / this.rate;
    else this.silence(gapBefore({ startUs: this.startUs, fed: this.fed, rate: this.rate, endUs, frames: d.frames }));
    this.lastPiece = performance.now();
    const data = new Float32Array(d.frames * 2);
    data.set(d.left, 0);
    data.set(d.right, d.frames);
    this.feed(data, d.frames);
    this.told();
  }

  silence(frames) {
    for (let left = frames; left > 0; left -= SILENCE_MOST) {
      const n = Math.min(left, SILENCE_MOST);
      this.feed(new Float32Array(n * 2), n);
    }
  }

  feed(data, frames) {
    if (!this.encoder || this.encoder.state !== "configured") return;
    try {
      const frame = new AudioData({ format: "f32-planar", sampleRate: this.rate, numberOfFrames: frames, numberOfChannels: SOUND.channels, timestamp: Math.round(this.startUs + (this.fed * 1e6) / this.rate), data });
      try {
        this.encoder.encode(frame);
      } finally {
        frame.close();
      }
      this.fed += frames;
    } catch (err) {
      this.failed(err);
    }
  }

  // How far the sound's been laid (microseconds on the picture's clock).
  get reachedUs() {
    return this.startUs + (this.fed * 1e6) / this.rate;
  }

  told() {
    const reached = this.reachedUs;
    this.waiters = this.waiters.filter((w) => (reached >= w.endUs ? (w.done(), false) : true));
  }

  // A shot's picture ended at endUs: its sound up to there - waited for a
  // moment while it's still coming, silence otherwise - and everything
  // encoded. Resolves once its part can be asked for (part).
  async upTo(endUs) {
    if (!this.running || !this.encoder) return;
    if (this.reachedUs < endUs && performance.now() - this.lastPiece < FLOWING_MS) {
      await new Promise((done) => {
        this.waiters.push({ endUs, done });
        setTimeout(done, WAIT_MS);
      });
    }
    if (!this.running || !this.encoder) return;
    this.silence(silenceUpTo({ startUs: this.startUs, fed: this.fed, rate: this.rate, upToUs: endUs }));
    await this.encoder.flush().catch(() => {});
  }

  encoded(chunk, meta) {
    if (meta?.decoderConfig?.description) {
      const d = meta.decoderConfig.description;
      this.description = new Uint8Array(d.buffer ? d.buffer.slice(d.byteOffset ?? 0, (d.byteOffset ?? 0) + d.byteLength) : d.slice(0));
    }
    const data = new Uint8Array(chunk.byteLength);
    chunk.copyTo(data);
    const c = this.codec;
    const dur = c.frame ?? Math.max(1, Math.round(((chunk.duration ?? 20_000) * c.timescale) / 1e6));
    this.kept.push({ data, ts: chunk.timestamp, dur });
  }

  // A shot's sound, for its file (sim/mp4mux.mjs muxMp4 sound): from just
  // before `fromUs` (its first picture) to `toUs` - with `fromUs` moved to
  // where the sound starts, for the first picture to be held from. Null
  // when there's none.
  part(fromUs, toUs) {
    const c = this.codec;
    if (!c) return null;
    const samples = soundFor(this.kept, fromUs - PRE_US, toUs, c.timescale);
    if (!samples.length) return null;
    return {
      fromUs: Math.min(fromUs, samples[0].ts),
      sound: { codec: c.name, rate: this.rate, channels: SOUND.channels, bits: c.config.bitrate, description: c.name === "aac" ? this.description : null, preSkip: c.name === "opus" ? opusPreSkip(this.description) : null, samples: samples.map((s) => ({ data: s.data, dur: s.dur })) },
    };
  }

  // A shot's done with its sound. keepFromUs: the earliest moment a shot
  // still being taped needs (null: none is) - what's older is let go, and
  // with none the sound stops being sent.
  end(keepFromUs = null) {
    if (!this.on) return;
    this.users = Math.max(0, this.users - 1);
    if (keepFromUs == null || this.users === 0) {
      this.kept = [];
      this.stop();
    } else {
      const from = keepFromUs - PRE_US - 1e6;
      this.kept = this.kept.filter((s) => s.ts >= from);
    }
  }

  stop() {
    this.running = false;
    this.users = 0;
    this.node?.port.postMessage({ on: false });
    for (const w of this.waiters) w.done();
    this.waiters = [];
  }

  failed(err) {
    console.warn("The shots' videos lost their sound:", err?.message ?? err);
    this.stop();
    this.kept = [];
    try {
      if (this.encoder && this.encoder.state !== "closed") this.encoder.close();
    } catch {
      // Closed already.
    }
    this.encoder = null;
    this.on = false;
  }
}
