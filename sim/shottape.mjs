// Every shot of a round kept as a short video while it's played, so the
// round's highlights play back at once (the owner, 9 December 2026: "could
// each shot be saved temporarily when done, so that the system can easily
// play back a highlight reel, has to be able to load it quickly ... data
// would auto delete if not used/saved after the round").
//
// The game's own picture, from the moment a shot's struck to a moment
// after it stops, made small and encoded on the processor (public/
// shottape.js), written out as an MP4 (sim/mp4mux.mjs) and sent to the
// local server, which keeps a round's shots in a folder of their own
// (server/shottape.mjs). The highlights play those files (public/
// tapeplayer.js) instead of building each hole again; a shot without one
// (an online friend's, a shot taped before the app started again) is
// flown over as before; Watch every shot plays every taped shot of the
// round (everyShotClips). Online, a friend's shot is taped as it flies on
// this bay's screen (a scramble played together is everyone's shots). A
// new round, or the app starting again, deletes
// the shots of any round before - unless they were kept (Keep highlights
// on the round card copies the reel's shots into the clips folder).
//
// PC only: the phone and the web version answer the game's requests in the
// page (sim/pocketserver.mjs), which has nowhere to keep them, so the tape
// asks the server first and stays off when it isn't there.
//
// Pure: the rules, for the page, the server and the tests.

// The picture kept: at most this size (the game's shape kept), this many
// frames a second, this bitrate. A shot's about 2 MB.
export const TAPE = { width: 1280, height: 720, fps: 30, bits: 2_000_000 };
// How long after the ball stops the tape runs on (ms): the ball at rest,
// a holed putt's cheer.
export const TAIL_MS = 1800;
// The longest a shot's tape runs (ms): a lost ball's search or a long roll
// shouldn't keep a minute.
export const LONGEST_MS = 40_000;
// A key frame this often (ms): a clip can be started part way.
export const KEY_MS = 2000;
// A round's shots stop being kept beyond this (bytes) - four players' 72
// holes are far below it.
export const ROUND_MOST_BYTES = 3_000_000_000;
// The biggest one shot's file can be.
export const SHOT_MOST_BYTES = 60_000_000;
// A round's folder left by a run that's ended goes when the server starts
// again, if nothing's been added to it for this long (ms) - a round
// carried on the same day keeps what it had.
export const STALE_MS = 12 * 60 * 60 * 1000;
// The round shots' folder inside the clips folder, and the kept
// highlights'.
export const TAPE_FOLDER = "round shots";
export const KEPT_FOLDER = "highlights";

// A round's id as a folder name: letters and digits only.
export function tapeRound(id) {
  const s = String(id ?? "")
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 32);
  return s.length >= 4 ? s : null;
}

// A shot's file in its round: its number (from 1).
export const tapeFile = (n) => `${String(Math.max(1, Math.floor(n))).padStart(3, "0")}.mp4`;
export const isTapeFile = (name) => typeof name === "string" && /^\d{3,5}\.mp4$/.test(name);

// The picture's size for the game's (w x h): the game's shape, no bigger
// than TAPE's, never made bigger, even numbers (H.264 wants them).
export function tapeSize(w, h, most = TAPE) {
  if (!(w > 0 && h > 0)) return null;
  const k = Math.min(1, most.width / w, most.height / h);
  const even = (v) => Math.max(2, Math.round((v * k) / 2) * 2);
  return { width: even(w), height: even(h) };
}

// Whether a frame's due now: frames at fps from the last one taken.
export function frameDue(now, last, fps = TAPE.fps) {
  if (last == null) return true;
  // (A little early is fine: the display's own frames come at their own
  // rate, so waiting for a full gap would drop to every other one.)
  return now - last >= 1000 / fps - 4;
}

// When a shot's tape stops: TAIL_MS after it came to rest, no later than
// LONGEST_MS after it began.
export function tapeStopAt({ began, rested }) {
  return Math.min(began + LONGEST_MS, rested + TAIL_MS);
}

// Which round folders go (server/shottape.mjs): at a new round, every one
// but the new round's and those kept; at the server's start (`now` given),
// those not written to for STALE_MS. folders: [{ name, at (last written,
// ms) }].
export function tapesToClear(folders, { keep = null, now = null } = {}) {
  return (folders ?? [])
    .filter((f) => f && f.name && f.name !== keep)
    .filter((f) => now == null || !(now - (f.at ?? 0) < STALE_MS))
    .map((f) => f.name);
}

// The highlights to play from tapes: each clip (sim/highlights.mjs
// pickHighlights) with its stroke's tape, or none - a clip without one is
// flown over as before. reel: the round's kept holes (course/flyover.js
// keepForReel).
export function tapedClips(clips, reel) {
  return (clips ?? []).map((c) => {
    const st = (reel ?? []).find((h) => h.index === c.index)?.strokes?.[c.stroke];
    return { ...c, tape: isTapeFile(st?.tape) ? st.tape : null };
  });
}

// What a kept highlight's file is called: its place in the reel and its
// words, nothing a file name can't hold.
export function keptName(k, words) {
  const said = String(words ?? "")
    .replace(/[\\/:*?"<>|]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 80);
  return `${String(k + 1).padStart(2, "0")} ${said || "Shot"}.mp4`;
}

// The kept highlights' folder: when, and the course.
export function keptFolder(course, when = new Date()) {
  const p = (n) => String(n).padStart(2, "0");
  const day = `${when.getFullYear()}-${p(when.getMonth() + 1)}-${p(when.getDate())} ${p(when.getHours())}-${p(when.getMinutes())}`;
  const name = String(course ?? "")
    .replace(/[\\/:*?"<>|.]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 60);
  return name ? `${day} ${name}` : day;
}

// Every shot of the round that was taped, to watch one after another (the
// round card's Watch every shot): in the order the holes were played, each
// hole's in the order struck, each named - "Hole 3: tee shot", "Hole 3 -
// Sam: putt, holed". reel: the round's kept holes (course/flyover.js
// keepForReel); names: each player's, when there's more than one.
export function everyShotClips(reel, { names = null } = {}) {
  const out = [];
  for (const h of reel ?? []) {
    const count = new Map();
    (h.strokes ?? []).forEach((s, k) => {
      const n = (count.get(s.player) ?? 0) + 1;
      count.set(s.player, n);
      if (!isTapeFile(s.tape)) return;
      const what = s.putt ? "putt" : n === 1 ? "tee shot" : `shot ${n}`;
      const holed = s.facts?.holed ? ", holed" : "";
      out.push({ index: h.index, number: h.number, player: s.player, stroke: k, kind: "shot", tape: s.tape, words: `Hole ${h.number}${names ? ` - ${names[s.player] ?? "?"}` : ""}: ${what}${holed}` });
    });
  }
  return out;
}
