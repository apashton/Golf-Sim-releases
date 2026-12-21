// A shot's video written out and sent to the local server (shottape.js
// send), on another of the computer's cores: putting a shot's frames
// together as an MP4 (sim/mp4mux.mjs) copies its whole file - several
// megabytes, ten or twenty milliseconds - and done on the page it fell in
// the frame just after the ball stopped. Here the page only hands the
// frames over (moved, not copied, when no other shot shares them:
// sim/shottape.mjs tapeTransfers) and is told how it went.
//
// Where the other core can't be had (the worker won't start, or stops),
// written on the page as before.

import { tapeTransfers } from "./sim/shottape.mjs";
import { writeTape } from "./tapepost.js";

let worker = null;
let broken = false;
let next = 1;
const waiting = new Map();

function theWorker() {
  if (broken) return null;
  if (worker) return worker;
  try {
    worker = new Worker(new URL("tapewriteworker.js", import.meta.url), { type: "module" });
  } catch {
    broken = true;
    return null;
  }
  worker.onmessage = ({ data }) => {
    const done = waiting.get(data?.id);
    if (!done) return;
    waiting.delete(data.id);
    done(data.ok ? { ok: true } : { ok: false, error: data.error ?? "it couldn't be written" });
  };
  // (Stopped: what it held is said lost, and the page writes from now on.)
  worker.onerror = () => {
    broken = true;
    worker = null;
    for (const done of waiting.values()) done({ ok: false, error: "the core writing it stopped" });
    waiting.clear();
  };
  return worker;
}

// A shot's file made and sent: { ok } or { ok: false, error }. job: { url,
// width, height, description, samples, sound }; alone: no other shot
// being taped shares its frames, so they can be moved rather than copied.
export function sendTape(job, { alone = false } = {}) {
  const w = theWorker();
  if (!w) return writeTape(job);
  const id = next++;
  return new Promise((done) => {
    waiting.set(id, done);
    try {
      w.postMessage({ id, job }, tapeTransfers(job.samples, alone));
    } catch {
      waiting.delete(id);
      done(writeTape(job));
    }
  });
}
