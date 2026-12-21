// Starting safely (the owner, after a beta that wouldn't load on Standard: "we
// need a rollback method"). Before the page builds its picture at a
// setting it notes so ({ setting, at }, the "startGuard" setting); once the
// first whole picture is up it clears the note. A note still there when
// the page starts again means that setting didn't finish starting - it
// crashed or hung part-way - so this start is one setting lower, and
// says so. And "?graphics=standard" on the address (the Windows app's
// "Start on Standard graphics") starts on Very low whatever was saved.
// Pure: look/quality.js reads it before anything is built.
//
// Only a start that crashed or hung counts (the owner, 17 December 2026:
// "the system keeps switching back to standard. I'm not sure why. Not
// being told why"): a page put away part-way through its start - the
// window closed, the app quit, an update installing, a reload - says so
// on its way out (left: look/quality.js, as the page goes), and isn't a
// failed start. A crashed or hung page never gets to say it. And the
// lowering is for that one start: the setting the player chose stays
// saved, so the next start is on it again (before, the lower one was
// saved, and the owner's Medium quietly became Standard for good after a
// start cut short by an update).

import { SETTINGS, NAMES, readGraphics, chooseSetting } from "./graphics.mjs";

// A note older than this is from a start long ago (left on the loading
// screen and closed, say), not a start that failed just now.
export const STALE_MS = 30 * 60 * 1000;

// What to start at:
//   saved   the saved "graphics" setting
//   note    the guard's note from the last start, if any ({ setting, at,
//           left }: left when the page was put away, not lost)
//   search  the page's address after the "?"
// Returns { graphics (saved, changed only by "?graphics="), setting (this
// start's), changed, lowered (the setting that didn't finish starting, or
// null), note (to keep while starting), message ("" or what to say once
// it's up) }.
export function guardStart(saved, note = null, now = Date.now(), search = "") {
  let graphics = saved ?? {};
  let message = "";
  let setting = null;
  let lowered = null;
  const asked = new URLSearchParams(search).get("graphics");
  if (SETTINGS.includes(asked)) {
    graphics = chooseSetting(graphics, asked);
    message = `Started on ${NAMES[asked]} graphics - G changes it`;
  } else {
    const g = readGraphics(graphics);
    // (A note for the chosen setting or one lower - this start's own
    // lowering not finishing either goes lower again.)
    const rank = (x) => SETTINGS.indexOf(x);
    const failed = note && typeof note === "object" && !note.left && rank(note.setting) >= 0 && rank(note.setting) <= rank(g.setting) && Number.isFinite(note.at) && now - note.at >= 0 && now - note.at < STALE_MS;
    const lower = failed ? SETTINGS[rank(note.setting) - 1] : null;
    if (lower) {
      setting = lower;
      lowered = note.setting;
      message = `${NAMES[note.setting]} graphics stopped part-way through starting last time on this PC, so this start is on ${NAMES[lower]} to be safe. Your ${NAMES[g.setting]} is kept: the next start is on it again`;
    }
  }
  setting ??= readGraphics(graphics).setting;
  return { graphics, setting, changed: graphics !== saved, lowered, note: { setting, at: now }, message };
}

// The note as the page is put away part-way through its start (closed,
// quit, reloaded, an update installing): not a failed start.
export function leftNote(note) {
  return note && typeof note === "object" ? { ...note, left: true } : note;
}
