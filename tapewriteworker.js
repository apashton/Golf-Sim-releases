// Another core writing a shot's video and sending it to the local server
// (tapewrite.js has why). Each message: { id, job }; each answer: { id, ok }
// or { id, ok: false, error }.

import { writeTape } from "./tapepost.js";

self.onmessage = async ({ data: { id, job } }) => {
  let said;
  try {
    said = await writeTape(job);
  } catch (err) {
    said = { ok: false, error: String(err?.message ?? err) };
  }
  self.postMessage({ id, ...said });
};
