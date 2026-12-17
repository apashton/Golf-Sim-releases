// The graphics card's own time for each frame drawn (docs/STEADY-FRAMES-
// PLAN.md, 1.0a; sim/cardtime.mjs keeps them by part): a WebGL 2 timer
// query round the frame's drawing (EXT_disjoint_timer_query_webgl2), read
// back a few frames later when the card has it. Counters only: it asks
// the card nothing it waits for, and draws nothing. Outside public/look
// (that folder is the look's stamp): the frame loop (app.js) brackets its
// drawing with begin and end.
//
// Where the browser doesn't give it (WebGPU, a browser that withholds it),
// nothing is timed and a report says so.

import { CardTimes } from "./sim/cardtime.mjs";

// Queries waiting for their answer, at most: past this the card isn't
// answering (a lost context), and no more are asked.
const MAX_WAITING = 24;

export class CardTimer {
  constructor(renderer) {
    this.times = new CardTimes();
    this.waiting = [];
    this.active = null;
    this.held = null;
    let gl = null;
    try {
      gl = renderer?.getContext?.() ?? null;
    } catch {
      gl = null;
    }
    this.gl = typeof WebGL2RenderingContext !== "undefined" && gl instanceof WebGL2RenderingContext ? gl : null;
    try {
      this.ext = this.gl?.getExtension("EXT_disjoint_timer_query_webgl2") ?? null;
    } catch {
      this.ext = null;
    }
    this.times.given = !!this.ext;
  }

  // Before a frame's drawing (on: false for one that isn't timed - a
  // resting check). The answers that have come back are taken first.
  begin(on = true) {
    if (!this.ext || !this.alive()) return;
    this.poll();
    if (!on || this.active || this.waiting.length >= MAX_WAITING) return;
    try {
      const q = this.gl.createQuery();
      this.gl.beginQuery(this.ext.TIME_ELAPSED_EXT, q);
      this.active = q;
    } catch {
      this.active = null;
    }
  }

  // After it, with the part of a shot it was drawn in: a holder ({ ms })
  // filled when the card answers, kept for take().
  end(part) {
    const q = this.active;
    this.held = null;
    if (!q) return null;
    this.active = null;
    try {
      this.gl.endQuery(this.ext.TIME_ELAPSED_EXT);
    } catch {
      return null;
    }
    const holder = { ms: null };
    this.waiting.push({ q, part, holder });
    this.held = holder;
    return holder;
  }

  // The latest frame's holder, once (for its facts: sim/flightlog.mjs).
  take() {
    const h = this.held;
    this.held = null;
    return h;
  }

  // Whether the card's context is there to ask: lost (a graphics card
  // reset), what was asked of it is forgotten; given back, the timer query
  // is asked for again - the old one belongs to the context that was lost.
  alive() {
    const gl = this.gl;
    if (!gl) return false;
    if (gl.isContextLost()) {
      this.waiting = [];
      this.active = null;
      this.held = null;
      this.lost = true;
      return false;
    }
    if (this.lost) {
      this.lost = false;
      try {
        this.ext = gl.getExtension("EXT_disjoint_timer_query_webgl2") ?? null;
      } catch {
        this.ext = null;
      }
    }
    return !!this.ext;
  }

  // The answers come back in the order asked.
  poll() {
    const gl = this.gl;
    if (!this.waiting.length || !gl || !this.alive()) return;
    // (A disturbed clock spoils every answer waiting.)
    const spoilt = !!gl.getParameter(this.ext.GPU_DISJOINT_EXT);
    while (this.waiting.length) {
      const w = this.waiting[0];
      const ready = gl.getQueryParameter(w.q, gl.QUERY_RESULT_AVAILABLE);
      // (No answer at all: a query of a context lost and given back since
      // it was asked - dropped, and the timer query asked for again.)
      if (ready == null) {
        this.waiting.shift();
        this.lost = true;
        continue;
      }
      if (!ready) break;
      this.waiting.shift();
      if (spoilt) this.times.spoilt++;
      else {
        const ms = gl.getQueryParameter(w.q, gl.QUERY_RESULT) / 1e6;
        w.holder.ms = ms;
        this.times.add(w.part, ms);
        // (Each answer handed on as it comes - the recording guard's
        // measure: fps.js cardTime.)
        this.onTime?.(ms);
      }
      gl.deleteQuery(w.q);
    }
  }

  report() {
    return this.times.report();
  }
}
