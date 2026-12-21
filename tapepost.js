// A shot's video put together as an MP4 (sim/mp4mux.mjs) and sent to the
// local server (server/shottape.mjs): on the tape's own core
// (tapewriteworker.js), or the page where that can't be had (tapewrite.js).

import { muxMp4 } from "./sim/mp4mux.mjs";

// job: { url, width, height, description, samples, sound }. { ok } or
// { ok: false, error } - in a player's words, for the report.
export async function writeTape({ url, width, height, description, samples, sound = null }) {
  const made = muxMp4({ width, height, description, samples, sound });
  if (!made) return { ok: false, error: "its video couldn't be written" };
  const res = await fetch(url, { method: "POST", headers: { "Content-Type": "video/mp4" }, body: new Blob([made.bytes], { type: "video/mp4" }) });
  if (!res.ok) {
    const said = await res.json().catch(() => null);
    return { ok: false, error: said?.error ?? `the server answered ${res.status}` };
  }
  return { ok: true };
}
