// Where a shot came from - its source - kept on every shot and game line in
// a player's stats (src), so My stats counts one source at a time and never
// mixes them (the owner, 10 December 2026: "Can we ensure the stats and
// stuff around that are clearly from one source, be it touch, controller,
// mouse or most importantly launch device (actually the only one that means
// anything)").
//
//   "lm"          a launch monitor (the Omni over Open Connect or the
//                 phone's Bluetooth, or any other that sends shots) - the
//                 only source My stats counts unless another is picked
//   "touch"       the swing pad, with a finger (a phone, a tablet, a touch
//                 screen)
//   "mouse"       the swing pad, with a mouse or a trackpad
//   "controller"  a game controller's stick
//   "test"        a test shot (the tests' and checks'; once the Space key)
//   "other"       not known: an old experimental shot from before sources
//                 were kept, or a game played with more than one
//
// Every source but the launch monitor is a made-up swing, always recorded
// Experimental (rec "x": CLAUDE.md, "made-up swings never in anyone's
// stats") - server/stats.mjs makes sure of it whatever the page sends.
//
// Old lines carry no src. Read as:
//   - a shot or game recorded Experimental: "other" (a mouse swing, a
//     controller's, a test shot or a launch monitor session called
//     testing - the line can't say which); a game with the made-up device
//     it was swung with (sw, sim/madeuphcp.mjs) is that device's
//   - anything else: "lm". Every made-up swing has been recorded
//     Experimental since the swing pad came (30 September 2026) and the
//     controller (5 October), and test shots since 31 October 2026; before
//     that a test shot (Space, the top bar's button) went in as a real
//     practice shot, and nothing on its line tells it from the Omni's - a
//     day of them can be left out or made Experimental on My stats.
//
// Pure.

import { SWING_DEVICES, TEST_SHOT } from "./mouseswing.mjs";

export const SOURCES = ["lm", "touch", "mouse", "controller", "test", "other"];
// The sources a shot can be recorded with ("other" is only ever read).
export const KEPT_SOURCES = ["lm", "touch", "mouse", "controller", "test"];
export const LAUNCH_MONITOR = "lm";
export const SOURCE_WORDS = { lm: "Launch monitor", touch: "Touch screen", mouse: "Mouse", controller: "Controller", test: "Test shots", other: "Mixed or not known" };
// A game played with more than one source, as its line keeps it.
export const MIXED = "mix";

// A source as a line or a request may carry it, or null.
export const cleanSource = (v) => (KEPT_SOURCES.includes(v) ? v : null);

// A shot's source as it arrives: from its device (Open Connect's DeviceID,
// app.js) and, for the swing pad, whether a finger swung it.
export function sourceOfDevice(deviceId, { finger = false } = {}) {
  if (deviceId === SWING_DEVICES.mouse) return finger ? "touch" : "mouse";
  if (deviceId === SWING_DEVICES.controller) return "controller";
  if (deviceId === TEST_SHOT) return "test";
  return "lm";
}

// A shot line's source (see the top for old lines).
export function shotSource(s) {
  const src = cleanSource(s?.src);
  if (src) return src;
  return s?.rec === "x" ? "other" : "lm";
}

// A game line's source: its own, or for an old one its made-up device, or
// as a shot's.
export function gameSource(g) {
  const src = cleanSource(g?.src);
  if (src) return src;
  if (g?.src === MIXED) return "other";
  if (g?.sw === "controller") return "controller";
  if (g?.sw === "mouse") return "mouse";
  return g?.rec === "x" ? "other" : "lm";
}

// A game's source from its player's shots in it: { [source]: count } ->
// the one source, MIXED for more than one, or null with none known (a shot
// whose source wasn't known - "unknown" - says nothing either way).
export function sourceOfCounts(counts) {
  const kinds = Object.entries(counts ?? {})
    .filter(([k, n]) => n > 0 && cleanSource(k))
    .map(([k]) => k);
  if (!kinds.length) return null;
  return kinds.length === 1 ? kinds[0] : MIXED;
}

// A course round's source, from its shots (every one the same source, or
// "other") or, with none recorded, its card.
export function roundSource(shots, card = null) {
  if (!shots?.length) return gameSource(card);
  const first = shotSource(shots[0]);
  return shots.every((s) => shotSource(s) === first) ? first : "other";
}

// How many shots from each source, for the page's picker: { lm: 120, touch: 8 }.
export function sourceCounts(shots) {
  const out = {};
  for (const s of shots ?? []) {
    const k = shotSource(s);
    out[k] = (out[k] ?? 0) + 1;
  }
  return out;
}
