// The game's sound handed to the page while a shot's being taped
// (tapesound.js): an audio worklet, on the sound's own thread. Between
// shots it only keeps the last moment in a ring - no message leaves it - so
// a shot's tape has the strike from its very start: the sound's begun by
// the time the page can ask for it. Asked ({ on: true }), it sends that
// moment first (pre: true), then the sound as it comes, a piece at a time,
// until told to stop. Each piece says when its last frame was (at: the
// clock's time, ms), so the page lays it where it belongs however late the
// page gets to it (the strike is when the page is busiest).
//
// Loaded by the sound's context (audioWorklet.addModule), never imported.

/* global AudioWorkletProcessor, registerProcessor */

// The last moment kept, and a piece sent (frames).
const RING = 4096;
const PIECE = 2048;

class TapeTap extends AudioWorkletProcessor {
  constructor() {
    super();
    this.on = false;
    this.ring = [new Float32Array(RING), new Float32Array(RING)];
    this.at = 0;
    this.filled = 0;
    this.piece = null;
    this.n = 0;
    this.port.onmessage = (e) => {
      const on = !!e.data?.on;
      if (on && !this.on) this.sendRing();
      if (!on) this.piece = null;
      this.on = on;
    };
  }

  // The moment before, oldest first.
  sendRing() {
    const n = this.filled;
    if (!n) return;
    const out = [new Float32Array(n), new Float32Array(n)];
    const from = (this.at - n + RING) % RING;
    for (let c = 0; c < 2; c++) {
      const first = Math.min(n, RING - from);
      out[c].set(this.ring[c].subarray(from, from + first));
      if (first < n) out[c].set(this.ring[c].subarray(0, n - first), first);
    }
    this.port.postMessage({ pre: true, frames: n, at: Date.now(), left: out[0], right: out[1] }, [out[0].buffer, out[1].buffer]);
  }

  process(inputs) {
    const input = inputs[0];
    const left = input?.[0];
    const right = input?.[1] ?? left;
    const n = left?.length ?? 128;
    if (!this.on) {
      // (Nothing coming in is silence.)
      for (let i = 0; i < n; i++) {
        this.ring[0][this.at] = left ? left[i] : 0;
        this.ring[1][this.at] = right ? right[i] : 0;
        this.at = (this.at + 1) % RING;
      }
      this.filled = Math.min(RING, this.filled + n);
      return true;
    }
    this.filled = 0;
    for (let i = 0; i < n; i++) {
      if (!this.piece) {
        this.piece = [new Float32Array(PIECE), new Float32Array(PIECE)];
        this.n = 0;
      }
      this.piece[0][this.n] = left ? left[i] : 0;
      this.piece[1][this.n] = right ? right[i] : 0;
      if (++this.n === PIECE) {
        this.port.postMessage({ frames: PIECE, at: Date.now(), left: this.piece[0], right: this.piece[1] }, [this.piece[0].buffer, this.piece[1].buffer]);
        this.piece = null;
      }
    }
    return true;
  }
}

registerProcessor("tape-tap", TapeTap);
