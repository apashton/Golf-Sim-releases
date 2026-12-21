// A course in a file (the owner, 10 December 2026: "Did we build a way to
// export and import courses? so courses others develop can be shared,
// ideally in game, but save to file, and import from file?"): the Course
// tab's Save to a file and Course from a file... - beside Share..., which
// puts a course up online by a code (sim/sharedcourse.mjs). A file needs no
// connection and nothing kept online: it's sent however the player likes
// (a message, Discord, a memory stick), or kept as a copy of their own.
//
// The file ("den-links.a2course"): JSON, squeezed (gzip - a real course
// from the map is 5 to 10 MB as text, a third of that squeezed):
//   format   "a2golf-course" (FORMAT)
//   version  the file's own format, a whole number (FORMAT_VERSION) - one
//            newer than this game's is refused: update the game
//   game     the game's version that saved it ("3.0.812"), said not used
//   saved    when (an ISO time)
//   name, holes, par, yards   what it is, to say before it's read through
//   course   the course as it's played (sim/sharedcourse.mjs forSharing):
//            its holes, their trees as kept - without what was only the
//            maker's device's (its id, rounds, bests, when it was saved,
//            where it came from, its cart paths as kept: worked out again
//            as it's saved) - and seedAs, the name it was laid out and
//            dressed from (sim/course.mjs seedName: the maker's id), so the
//            country round it, its kinds of tree and its sand are the
//            maker's, not made again from its id here.
// Read back, a plain course file is taken too (not squeezed, no file
// format round it: a course's own file copied out of the PC's courses
// folder).
//
// Brought in, it's a course of this device's own, under an id made from its
// name and what's in it ("den-links-3fa9c2d8": fileCourseId) - so the same
// file brought in again is the same course here (its rounds kept), a
// changed one a new course beside it, and nothing of the player's own is
// ever saved over. Marked fromFile, it's listed with friends' courses
// (sim/coursepicker.mjs courseFacts).
//
// Pure: the page hands the file over and saves the course
// (public/coursefilebox.js: GET and PUT /api/courses/<id>, the PC's server
// and the pocket server alike).

import { forSharing, courseHash } from "./sharedcourse.mjs";
import { checkCourse, tidyWater, COURSE_ID } from "./coursekeep.mjs";
import { slugify, seedName, COURSE_FORMAT } from "./course.mjs";

export const FORMAT = "a2golf-course";
export const FORMAT_VERSION = 1;
export const FILE_END = ".a2course";
// The whole game's file (sim/gamefile.mjs FORMAT): told apart, to say so.
const GAME_FORMAT = "a2golf-save";
// The largest course read, as text: what the PC's server takes for one
// (server/courses.mjs: 12 MB of course and each hole's trees as kept).
export const MAX_TEXT_BYTES = 36 * 1024 * 1024;
// ...and the largest file read at all (squeezed, or a plain one).
export const MAX_FILE_BYTES = MAX_TEXT_BYTES;
// How deep a value may go (a course's layout is a few levels).
export const MAX_DEPTH = 64;
const NAME_MOST = 60;
// The one key that reaches an object's prototype where a value's copied by
// assignment: never kept, at any depth (as sim/gamefile.mjs).
const POISON = "__proto__";

const NOT_ONE = "This isn't an A² Golf course file - it's the file Save to a file makes in the Course tab (its name ends .a2course).";
const TOO_BIG = `This file is too big to be an A² Golf course (over ${Math.round(MAX_TEXT_BYTES / (1024 * 1024))} MB).`;
const NEWER = "This course was saved by a newer version of A² Golf - update the game, then bring it in.";
const DAMAGED = "This course file is damaged - it may not have arrived whole. Ask for it to be sent again.";

class Refused extends Error {}
const refuse = (words) => {
  throw new Refused(words);
};

const isPlainObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);

// A value as JSON has it, copied: the poisoned key dropped, a number that
// isn't one made null, too deep refused.
function cleanValue(v, depth = 0) {
  if (depth > MAX_DEPTH) refuse(NOT_ONE);
  if (v === null || typeof v === "string" || typeof v === "boolean") return v;
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  if (Array.isArray(v)) return v.map((x) => cleanValue(x, depth + 1));
  if (typeof v === "object") {
    const out = {};
    for (const k of Object.keys(v)) {
      if (k === POISON) continue;
      out[k] = cleanValue(v[k], depth + 1);
    }
    return out;
  }
  return null;
}

// A hole a file brings that the game could lay out: its line of play (two
// points or more), its tee and green each somewhere, its pin a point where
// it has one, its lists lists - and its water tidied as the course is
// handed out (sim/coursekeep.mjs tidyWater), which a broken one stops. Not
// every key a layout can have: enough that a file of something else, or a
// course cut about by hand, isn't kept to sit in the list unplayable.
const finite = (v) => typeof v === "number" && Number.isFinite(v);
const spot = (o) => isPlainObject(o) && finite(o.x) && finite(o.z);
const point = (p) => Array.isArray(p) && p.length >= 2 && finite(p[0]) && finite(p[1]);
const LISTS = ["bunkers", "water", "trees", "contours", "paths", "edits", "decor"];
function laidOut(layout) {
  if (!isPlainObject(layout)) return false;
  if (!Array.isArray(layout.path) || layout.path.length < 2 || !layout.path.every(point)) return false;
  if (!spot(layout.tee) || !spot(layout.green)) return false;
  if (layout.pin != null && !point(layout.pin)) return false;
  if (LISTS.some((k) => layout[k] != null && !Array.isArray(layout[k]))) return false;
  try {
    tidyWater(layout);
  } catch {
    return false;
  }
  return true;
}

// What a course is, in a line's worth: { name, holes, par, yards }.
export function courseInfo(course) {
  const holes = Array.isArray(course?.holes) ? course.holes : [];
  const sum = (of) => holes.reduce((a, h) => a + (Number(of(h)) || 0), 0);
  return { name: cleanName(course?.name), holes: holes.length, par: sum((h) => h?.spec?.par), yards: Math.round(sum((h) => h?.spec?.yards)) };
}
const cleanName = (name) => (typeof name === "string" ? name.replace(/[\u0000-\u001f\u007f]+/g, " ").trim().slice(0, NAME_MOST) : "") || "A course";

// The course as a file carries it: as it's played, the maker's device's own
// left out, the name it's laid out from kept (above).
function forFile(course) {
  const { builtIn, edition, starter, fromFile, pathLock, ...body } = forSharing(course);
  return { ...body, name: cleanName(course?.name), seedAs: seedName(course) };
}

// The file for a course (as GET /api/courses/<id> gives it): an object, to
// be squeezed (packCourseFile). One that comes with the game isn't saved:
// everyone has it.
export function makeCourseFile(course, { game = null, saved = new Date() } = {}) {
  if (course?.builtIn) throw new Error("That course comes with the game - everyone has it already");
  checkCourse(course);
  const body = forFile(course);
  return { format: FORMAT, version: FORMAT_VERSION, game: game == null ? null : String(game), saved: new Date(saved).toISOString(), ...courseInfo(body), course: body };
}

// A file's name: den-links.a2course.
export const courseFileName = (name) => `${slugify(cleanName(name))}${FILE_END}`;

// Said once it's saved.
export const SAVED_WORDS = (file) => `Saved as ${file} - send it to a friend: they bring it in with Course from a file... in their Course tab`;

async function squeeze(text) {
  const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}
// A squeezed file's text - never more of it than a course can be (a small
// file made to open out to fill the memory is stopped there, refused).
export async function unsqueeze(bytes, most = MAX_TEXT_BYTES) {
  const reader = new Blob([bytes]).stream().pipeThrough(new DecompressionStream("gzip")).getReader();
  const parts = [];
  let n = 0;
  for (;;) {
    let step;
    try {
      step = await reader.read();
    } catch {
      refuse(DAMAGED);
    }
    if (step.done) break;
    n += step.value.length;
    if (n > most) {
      await reader.cancel().catch(() => {});
      refuse(TOO_BIG);
    }
    parts.push(step.value);
  }
  return new TextDecoder().decode(await new Blob(parts).arrayBuffer());
}

// The file's bytes (a Uint8Array), as it's written.
export const packCourseFile = (file) => squeeze(JSON.stringify(file));

// A chosen file too big to be one (its size, before it's read at all).
export const fileTooBig = (bytes) => (Number(bytes) > MAX_FILE_BYTES ? TOO_BIG : null);

// The course's id here: its name and the start of its hash, a course id
// (sim/coursekeep.mjs COURSE_ID) whatever the name.
export function fileCourseId(name, hash) {
  const slug = slugify(cleanName(name)).slice(0, 50).replace(/-+$/, "") || "course";
  return `${slug}-${String(hash).slice(0, 8)}`;
}

const asBytes = (input) => (input instanceof Uint8Array ? input : new Uint8Array(input));
const squeezed = (bytes) => bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b;

async function readThrough(input) {
  let text = input;
  if (typeof input !== "string") {
    const bytes = asBytes(input);
    if (bytes.length > MAX_FILE_BYTES) refuse(TOO_BIG);
    text = squeezed(bytes) ? await unsqueeze(bytes) : new TextDecoder().decode(bytes);
  }
  if (text.length > MAX_TEXT_BYTES) refuse(TOO_BIG);
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    refuse(NOT_ONE);
  }
  if (!isPlainObject(raw)) refuse(NOT_ONE);
  if (raw.format === GAME_FORMAT) refuse("This is a whole game's file (Save my game to a file), not one course: it's loaded back in the web version's Settings, under Players.");
  let from = null;
  if (raw.format === FORMAT) {
    if (!Number.isInteger(raw.version) || raw.version < 1) refuse(NOT_ONE);
    if (raw.version > FORMAT_VERSION) refuse(NEWER);
    from = raw.course;
  } else if (typeof raw.format !== "string" && Array.isArray(raw.holes)) {
    // (A course's own file, as the PC keeps it in its courses folder: its
    // format is the course's own, a number.)
    from = raw;
  }
  if (!isPlainObject(from)) refuse(NOT_ONE);
  if (Number.isInteger(from.format) && from.format > COURSE_FORMAT) refuse(NEWER);
  const clean = cleanValue(from);
  // Nothing of another device's, or of the game's own, comes with it.
  const { id, rounds, best, bests, shared, updated, builtIn, edition, starter, fromFile, pathLock, seedAs, ...rest } = clean;
  const seed = [seedAs, id, rest.name].find((s) => typeof s === "string" && s && s.length <= 80);
  const course = { ...rest, name: cleanName(rest.name), ...(seed ? { seedAs: seed } : {}) };
  try {
    checkCourse(course);
  } catch (err) {
    refuse(`This file's course can't be played: ${err.message.toLowerCase()}.`);
  }
  if (!course.holes.every((h) => Number.isFinite(h.spec.yards) && h.spec.yards > 0)) refuse("This file's course can't be played: every hole needs its yards.");
  const broken = course.holes.findIndex((h) => !laidOut(h.layout));
  if (broken >= 0) refuse(`This file's course can't be played: hole ${broken + 1} isn't laid out - its tee, green or line of play is missing or broken.`);
  const hash = await courseHash(JSON.stringify(course));
  const here = fileCourseId(course.name, hash);
  if (!COURSE_ID.test(here)) refuse(NOT_ONE);
  const saved = raw.format === FORMAT && typeof raw.saved === "string" && Number.isFinite(Date.parse(raw.saved)) ? new Date(raw.saved).toISOString() : null;
  return { course, hash, id: here, info: { ...courseInfo(course), saved } };
}

// A file read back and checked through (its bytes - a Uint8Array or an
// ArrayBuffer - or its text): -> { ok: true, course, hash, id, info: {
// name, holes, par, yards, saved } } - the course made clean, its id here -
// or { ok: false, error: words for the player }. Nothing's written.
export async function readCourseFile(input) {
  try {
    return { ok: true, ...(await readThrough(input)) };
  } catch (err) {
    if (err instanceof Refused) return { ok: false, error: err.message };
    return { ok: false, error: "This file couldn't be read as an A² Golf course." };
  }
}

// The course as it's saved here: marked as from a file (when, and the
// hash it came with), so it's listed with friends' courses.
export function forHere(read, now = Date.now()) {
  return { ...read.course, fromFile: { hash: read.hash, at: new Date(now).toISOString() } };
}

// What it is, said as it's brought in or asked about: "Den Links - 9
// holes, par 36, 3,120 yards".
export const infoWords = (info) => `${info.name} - ${info.holes} hole${info.holes === 1 ? "" : "s"}, par ${info.par}, ${info.yards.toLocaleString("en-GB")} yards`;
// The same course is here already (the same file brought in before).
export const HERE_ALREADY = (name) => `${name} is here already - this same course was brought in before. Bring it in again? It's put back as the file has it: anything changed in the designer since is lost, and your rounds on it stay.`;
