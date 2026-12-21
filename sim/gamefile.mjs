// A way back (docs/WEB-PLAN.md section 4; docs/WEEK-PLAN.md S3 step 3):
// the web version's and the phone app's game saved to one file, and loaded
// back - into the same browser after its storage was cleared, or into
// another phone or browser. Settings -> Players -> What's kept -> Save my
// game to a file / Load it back. The PC keeps its own files (its stats
// folder, its courses folder) and has no need of it.
//
// The file (JSON):
//   format    "a2golf-save" (FORMAT)
//   version   the file's own format, a whole number (FORMAT_VERSION) - one
//             newer than this game's is refused: update the game
//   game      the game's version that saved it ("3.0.812")
//   saved     when (an ISO time)
//   from      "web" or "app" (said, not used)
//   store     the pocket server's store (sim/keptstore.mjs: the page's
//             IndexedDB), key -> value: the signed-in accounts (the Tour's
//             sign-in), rounds, handicaps, the carry adjustment, online
//             play's own, the courses' sharing codes and Drive's list
//   settings  localStorage's golfsim.* (each name without "golfsim."), as
//             their JSON values: players, ladders' and seasons' keys, every
//             setting
//   courses   [{ id, course }]: the courses kept on the device
//             (pocket/coursestore.mjs) - made in the web designer, and
//             friends' fetched by code. Each is kept again as the designer
//             keeps one (sim/coursekeep.mjs forKeeping, its line in the
//             list made again), never as the file has it - and one with the
//             name of a course that comes with the game is left out (a file
//             never changes the game's own: the Tour's courses among them).
// Left out, and left as they are on the device when one's loaded:
//   - the holes kept for loading (pocket/bakestore.mjs): made again by
//     themselves the first time each is played - and with them
//     golfsim.firstKept, the list of which are kept;
//   - golfsim.handHistory: the designer's undo, up to 2.5 MB - a file to
//     keep a game shouldn't carry the steps of an edit, and undo is for
//     this session's changes;
//   - golfsim.loadingShot: which loading picture showed last;
//   - the settings for this device's own screen and graphics chip
//     (SETTINGS_THIS_DEVICE): its graphics setting among them;
//   - the store's errors and log (this device's, for the Phone check),
//     keepAsked (what this browser answered about keeping it for good) and
//     googleStarted (a Google sign-in half way, in the phone's browser);
//   - this device to the PC: its id there (device), the stats waiting for
//     it (outbox, outbox.<n>), its link and what came down it (link,
//     linkDown). The PC counts a device's stats by number and files each
//     number once: a file loaded with an older outbox, or onto a second
//     device, would number new shots the PC has filed already, and they'd
//     never reach it. Each device keeps its own (one that had none makes
//     its own, and is linked to the PC again from the PC).
//
// Loading replaces what's kept on the device with what's in the file -
// after the player's said yes to what it replaces (loadWords) - and never
// half-loads: the whole file's read and checked (readGameFile) and every
// write worked out (loadPlan) before anything's written; the courses go in
// first, in one go (the part that can fail for room: then nothing else is
// written), then the store - and if that can't be kept, the courses and
// the store are put back as they were and nothing more's written - then
// the settings (applyLoad). Not while another page of the game is open
// (otherPages: it would save what it has over what's loaded).
//
// Pure: the page gathers and writes (pocket/gamefilestore.mjs).

import { COURSE_ID, checkCourse, courseSummary, forKeeping } from "./coursekeep.mjs";
import { readProfiles, profileNames } from "./profiles.mjs";
import { PAGE_LOCK } from "./keptstore.mjs";

export const FORMAT = "a2golf-save";
export const FORMAT_VERSION = 1;
// The largest file read (its text): a season of rounds is a few MB; a
// course on hills a megabyte or more each.
export const MAX_FILE_BYTES = 64 * 1024 * 1024;
export const MAX_STORE_KEYS = 20_000;
export const MAX_SETTINGS = 1_000;
export const MAX_COURSES = 500;
// How deep a value may go (a course's layout is a few levels; nothing the
// game keeps is anywhere near this).
export const MAX_DEPTH = 64;

// What's not saved, and not replaced as one's loaded (above).
export const STORE_LEFT_OUT = new Set(["errors", "log", "keepAsked", "googleStarted", "device", "outbox", "link", "linkDown"]);
// (The outbox's pages: outbox.0, outbox.1 ...)
const STORE_LEFT_OUT_PAGE = /^outbox\.\d+$/;
// And this device's own, set for its screen and graphics chip: the graphics
// setting (and its renaming note), the start guard and the starts' times,
// the refresh rate by screen, the speed and renderer tests' runs, and
// whether the Add to Home Screen card's been seen - a file saved on a
// desktop at Standard would start a phone at Standard.
export const SETTINGS_THIS_DEVICE = new Set(["graphics", "graphicsRenamed", "startGuard", "starts", "display", "speedTests", "rendererTests", "homeScreenCard"]);
export const SETTINGS_LEFT_OUT = new Set(["handHistory", "firstKept", "loadingShot", ...SETTINGS_THIS_DEVICE]);
export const SETTINGS_PREFIX = "golfsim.";

// (A key's only ever a key - into IndexedDB, or after "golfsim." in
// localStorage - but no control characters, and not endless.)
const STORE_KEY = /^[^\u0000-\u001f\u007f]{1,200}$/;
const SETTING_NAME = /^[^\u0000-\u001f\u007f]{1,80}$/;
// The one key that reaches an object's prototype where a value's copied by
// assignment (obj["__proto__"] = x): never kept, at any depth. ("constructor"
// and "prototype" are only names there - a player may be called either -
// and are kept as any other.)
const POISON = "__proto__";

export const storeKept = (key) => typeof key === "string" && STORE_KEY.test(key) && key !== POISON && !STORE_LEFT_OUT.has(key) && !STORE_LEFT_OUT_PAGE.test(key);
export const settingKept = (name) => typeof name === "string" && SETTING_NAME.test(name) && name !== POISON && !SETTINGS_LEFT_OUT.has(name);

// A file's name: a2golf-save-2026-12-09.json (the day where the player is).
export function fileName(date = new Date()) {
  const d = date instanceof Date && Number.isFinite(date.getTime()) ? date : new Date();
  const two = (n) => String(n).padStart(2, "0");
  return `a2golf-save-${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}.json`;
}

class Refused extends Error {}
const refuse = (words) => {
  throw new Refused(words);
};

// A value as JSON has it, copied: plain objects (made with no prototype's
// keys), arrays, strings, finite numbers, true/false, null - the poisoned
// keys dropped, too deep refused.
function cleanValue(v, depth = 0) {
  if (depth > MAX_DEPTH) refuse("This file has something nested too deep to be A² Golf's.");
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

const isPlainObject = (v) => !!v && typeof v === "object" && !Array.isArray(v);

// The file as the game makes it, from what the device keeps:
//   store: [[key, value]] (the pocket store's), settings: [[name, text]]
//   (localStorage's, name without "golfsim."; text that isn't JSON is
//   skipped), courses: [{ id, course }].
export function makeGameFile({ game = null, saved = new Date(), from = "web", store = [], settings = [], courses = [] } = {}) {
  const s = {};
  for (const [k, v] of store) if (storeKept(k) && v != null) s[k] = cleanValue(v);
  const set = {};
  for (const [name, text] of settings) {
    if (!settingKept(name) || typeof text !== "string") continue;
    try {
      set[name] = cleanValue(JSON.parse(text));
    } catch {
      // (Not a setting the game reads as JSON.)
    }
  }
  const cs = [];
  for (const c of courses) if (c && COURSE_ID.test(c.id) && isPlainObject(c.course)) cs.push({ id: c.id, course: cleanValue(c.course) });
  return { format: FORMAT, version: FORMAT_VERSION, game: game == null ? null : String(game), saved: new Date(saved).toISOString(), from: from === "app" ? "app" : "web", store: s, settings: set, courses: cs };
}

// The file's text, as it's written to the file.
export const gameFileText = (file) => JSON.stringify(file);

const MB = (n) => Math.round(n / (1024 * 1024));
const tooBig = () => `This file is too big to be an A² Golf save (over ${MB(MAX_FILE_BYTES)} MB).`;

// A text's size in bytes as a file has it (UTF-8) - worked out only where
// its length in characters can't say (a character is 1 to 3 bytes; a pair
// of them, 4).
export function textBytes(text) {
  let n = 0;
  for (let i = 0; i < text.length; i++) {
    const c = text.charCodeAt(i);
    if (c < 0x80) n += 1;
    else if (c < 0x800) n += 2;
    else if (c >= 0xd800 && c < 0xdc00 && i + 1 < text.length && (text.charCodeAt(i + 1) & 0xfc00) === 0xdc00) {
      n += 4;
      i++;
    } else n += 3;
  }
  return n;
}
const overLimit = (text) => text.length > MAX_FILE_BYTES || (text.length * 3 > MAX_FILE_BYTES && textBytes(text) > MAX_FILE_BYTES);
// A chosen file too big to be read at all (its size in bytes, before it's
// read into the page).
export const fileTooBig = (bytes) => (Number(bytes) > MAX_FILE_BYTES ? tooBig() : null);

// Saving: a file that would be too big to load back isn't made - said why,
// with what's taking the room. -> null (fine) or the words.
export function saveCheck(text, { courses = 0 } = {}) {
  if (typeof text !== "string" || !overLimit(text)) return null;
  return `Not saved: your game comes to ${MB(textBytes(text))} MB, more than a file can carry back (${MB(MAX_FILE_BYTES)} MB)${courses ? ` - most of it the ${courses} courses kept here: delete those you don't need from the course designer, then save it again` : ""}.`;
}

// A file read back and checked through: -> { ok: true, file } (made clean:
// only what the game keeps, nothing that reaches a prototype) or { ok:
// false, error: words for the player }. Nothing's written either way.
export function readGameFile(text) {
  try {
    return { ok: true, file: checkGameFile(text) };
  } catch (err) {
    if (err instanceof Refused) return { ok: false, error: err.message };
    return { ok: false, error: "This file couldn't be read as an A² Golf save." };
  }
}

function checkGameFile(text) {
  if (typeof text !== "string") refuse("That isn't a file A² Golf can read.");
  if (overLimit(text)) refuse(tooBig());
  let raw;
  try {
    raw = JSON.parse(text);
  } catch {
    refuse("This isn't an A² Golf save - it isn't the file Save my game to a file makes.");
  }
  if (!isPlainObject(raw) || raw.format !== FORMAT) refuse("This isn't an A² Golf save - it isn't the file Save my game to a file makes.");
  const version = raw.version;
  if (!Number.isInteger(version) || version < 1) refuse("This A² Golf save is damaged: it doesn't say which kind it is.");
  if (version > FORMAT_VERSION) refuse(`This file was saved by a newer version of A² Golf${typeof raw.game === "string" && raw.game.length < 40 ? ` (${raw.game})` : ""} - update the game to load it.`);
  const damaged = (what) => refuse(`This A² Golf save is damaged (${what}), so nothing's been loaded.`);
  if (raw.game != null && (typeof raw.game !== "string" || raw.game.length > 40)) damaged("its game version");
  if (typeof raw.saved !== "string" || !Number.isFinite(Date.parse(raw.saved))) damaged("when it was saved");
  for (const part of ["store", "settings"]) if (!isPlainObject(raw[part])) damaged(`its ${part === "store" ? "rounds and players" : "settings"} are missing`);
  if (!Array.isArray(raw.courses)) damaged("its courses are missing");

  const storeKeys = Object.keys(raw.store);
  if (storeKeys.length > MAX_STORE_KEYS) damaged("too many records");
  const store = {};
  for (const k of storeKeys) {
    if (!storeKept(k)) continue; // (a prototype's key, or one that isn't saved: ignored)
    const v = cleanValue(raw.store[k]);
    if (v === null) continue;
    if (k.startsWith("rounds.") && !Array.isArray(v)) damaged(`a course's rounds`);
    if (k === "accounts" && !isPlainObject(v)) damaged("its accounts");
    if (k === "handicaps" && !isPlainObject(v)) damaged("its handicaps");
    store[k] = v;
  }

  const names = Object.keys(raw.settings);
  if (names.length > MAX_SETTINGS) damaged("too many settings");
  const settings = {};
  for (const n of names) {
    if (!settingKept(n)) continue;
    settings[n] = cleanValue(raw.settings[n]);
  }
  if (settings.profiles != null && !isPlainObject(settings.profiles)) damaged("its players");

  if (raw.courses.length > MAX_COURSES) damaged("too many courses");
  const courses = [];
  const seen = new Set();
  for (const c of raw.courses) {
    if (!isPlainObject(c) || typeof c.id !== "string" || !COURSE_ID.test(c.id) || seen.has(c.id)) damaged("a course's name in it");
    seen.add(c.id);
    const course = cleanValue(c.course);
    // (Kept under its id, and saying so, as the designer keeps it.)
    if (isPlainObject(course)) course.id = c.id;
    let summary;
    try {
      checkCourse(course);
      summary = courseSummary(c.id, course);
    } catch {
      damaged(`the course ${typeof course?.name === "string" ? `"${course.name.slice(0, 60)}"` : c.id}`);
    }
    courses.push({ id: c.id, course, summary });
  }
  return { format: FORMAT, version, game: raw.game ?? null, saved: raw.saved, from: raw.from === "app" ? "app" : "web", store, settings, courses };
}

// ---- What a file (or the device) holds, in words ---------------------------

// { players: [names], rounds, courses, accounts, ladders } from a file's
// parts (or the device's, gathered the same way: courses a count or a list).
export function summarize({ store = {}, settings = {}, courses = [] } = {}) {
  let rounds = 0;
  for (const [k, v] of Object.entries(store)) if (k.startsWith("rounds.") && Array.isArray(v)) rounds += v.length;
  let players = [];
  try {
    players = profileNames(readProfiles(settings.profiles ?? null, settings.course?.players ?? null));
  } catch {
    players = [];
  }
  const signedIn = Array.isArray(store.accounts?.list) ? store.accounts.list.length : 0;
  const ladders = !!(settings.ladders || settings.netSeason || settings.season);
  return { players, rounds, courses: Array.isArray(courses) ? courses.length : Number(courses) || 0, signedIn, ladders };
}

const count = (n, one, many = `${one}s`) => `${n} ${n === 1 ? one : many}`;
const listOf = (parts) => (parts.length <= 1 ? parts.join("") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`);

function holds(s) {
  const parts = [];
  parts.push(s.players.length ? `${count(s.players.length, "player")} (${s.players.slice(0, 6).join(", ")}${s.players.length > 6 ? "..." : ""})` : "no players");
  parts.push(count(s.rounds, "round"));
  parts.push(count(s.courses, "course"));
  return listOf(parts);
}

// "9 December 2026"
export function dayWords(iso) {
  const d = new Date(iso);
  if (!Number.isFinite(d.getTime())) return "an unknown day";
  const months = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  return `${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`;
}

// The question before a file's loaded: what's in it, and what it replaces.
// file: readGameFile's; device: summarize() of what's kept here now.
// gameCourses: the ids of the courses that come with the game (a course in
// the file with one of their names is left out, and said).
export function loadWords(file, device, { gameCourses = [] } = {}) {
  const left = leftOutCourses(file, gameCourses);
  const f = summarize({ ...file, courses: file.courses.filter((c) => !left.includes(c)) });
  const skipped = left.length ? ` (${count(left.length, "course")} in it left out - ${left.length === 1 ? "it has" : "they have"} the name of one that comes with the game: ${left.map((c) => (typeof c.course?.name === "string" ? c.course.name.slice(0, 60) : c.id)).join(", ")})` : "";
  const from = `Saved on ${dayWords(file.saved)}${file.game ? ` by A² Golf ${file.game}` : ""}: ${holds(f)}${f.signedIn ? `, ${count(f.signedIn, "account")} signed in` : ""}, and the settings${skipped}.`;
  const now = `It replaces everything this ${device?.app ? "phone" : "browser"} keeps for A² Golf - ${holds(device ?? summarize())} now, its settings and who's signed in - with what's in the file. The holes kept for loading stay, and are made again where needed.`;
  const kept = `Its graphics stay as they're set for this ${device?.app ? "phone" : "browser"}.`;
  const own = `Its link to your PC, and the stats waiting to go to it, stay this ${device?.app ? "phone" : "browser"}'s own.`;
  return `${from} ${now} ${kept} ${own} This can't be undone: save this ${device?.app ? "phone" : "browser"}'s own first if you might want it back.`;
}

// ---- Not with another page of the game open ---------------------------------

// Every page of the game that keeps the pocket server's store holds this
// lock while it's open (pocket/pocketstore.mjs), so a load can see whether
// it's alone: another page would save what it has in hand over what's
// loaded (its settings, its rounds).
export { PAGE_LOCK };
// How many other pages hold it: snapshot is navigator.locks.query()'s
// ({ held: [{ name }] }), holding whether this page holds it too. null:
// the browser can't say (no Web Locks).
export function otherPages(snapshot, { holding = false } = {}) {
  if (!snapshot || !Array.isArray(snapshot.held)) return null;
  const n = snapshot.held.filter((l) => l?.name === PAGE_LOCK).length;
  return Math.max(0, n - (holding ? 1 : 0));
}
export const OTHER_PAGES_WORDS = "A² Golf is open in another tab or window too (Link my PC counts) - close the others first, then load it: they'd save what they have over what's loaded.";

// After it's loaded (the page then opens again with it). leftOut: the ids
// of the file's courses that weren't loaded (loadPlan's - each has the name
// of one that comes with the game): not counted as loaded.
export const loadedWords = (file, { missed = 0, leftOut = [] } = {}) => `Loaded: ${holds(summarize({ ...file, courses: file.courses.filter((c) => !leftOut.includes(c.id)) }))}${missed ? ` - but ${count(missed, "setting")} couldn't be written (this browser's storage is full)` : ""}. A² Golf opens again with them.`;

// ---- Loading it ------------------------------------------------------------

// The file's courses with the name of one that comes with the game (never
// loaded: a file doesn't change the game's own).
const leftOutCourses = (file, gameCourses = []) => file.courses.filter((c) => gameCourses.includes(c.id));

// Every write a file means, worked out before any's made. device: what's
// kept here now - { storeKeys, settingNames }: the ones not in the file
// (and not left out) go; gameCourses: the ids of the courses that come with
// the game. Each course kept as the designer keeps one (forKeeping: checked,
// its trees and paths as they'd be kept, marked when it was last changed as
// the file has it).
export function loadPlan(file, { storeKeys = [], settingNames = [], gameCourses = [] } = {}) {
  const set = Object.entries(file.store).filter(([k]) => storeKept(k));
  const has = new Set(set.map(([k]) => k));
  const drop = storeKeys.filter((k) => storeKept(k) && !has.has(k));
  const settings = Object.entries(file.settings)
    .filter(([n]) => settingKept(n))
    .map(([n, v]) => [n, JSON.stringify(v)]);
  const named = new Set(settings.map(([n]) => n));
  const settingsDrop = settingNames.filter((n) => settingKept(n) && !named.has(n));
  const left = leftOutCourses(file, gameCourses);
  const courses = file.courses
    .filter((c) => !left.includes(c))
    .map(({ id, course }) => {
      const when = Date.parse(course.updated ?? course.created ?? file.saved);
      const kept = forKeeping(id, course, Number.isFinite(when) ? when : Date.parse(file.saved));
      return { id, course: kept, summary: courseSummary(id, kept) };
    });
  return { store: { set, drop }, settings: { set: settings, drop: settingsDrop }, courses, leftOut: left.map((c) => c.id) };
}

// A load stopped part way, everything put back: its words for the player.
export class LoadStopped extends Error {}
export const NOT_LASTING_WORDS = "Nothing's been loaded: this browser doesn't keep courses (a private window?), so the file's courses would be gone the moment it's closed. Open A² Golf in an ordinary window and load it there.";
export const STORE_FULL_WORDS = "Nothing's been loaded: this browser couldn't keep the file's rounds and players (its storage for A² Golf may be full), so everything's been left as it was.";

// The writes made, in order (each part the page's):
//   courses: { lasting, replaceAll([{ id, course, summary }]) } - every
//     course in one go (all or none); it throws if it can't (no room):
//     then nothing else is written. Courses that wouldn't last (lasting:
//     false - a private window) aren't written at all: LoadStopped.
//   store: { get(key), set(key, value), flushed(), state() } (sim/
//     keptstore.mjs: a write that can't be saved yet is held and tried
//     again, never thrown - state().failed says so; pocketstore.mjs's
//     pageStore: one that can't be saved isn't, and reads as before). One
//     that couldn't be kept: the store's keys and the courses (before:
//     the device's own, [{ id, course, summary }]) put back as they were,
//     nothing more written - LoadStopped.
//   settings: { set(name, text), remove(name) } - each tried on its own
// -> { missed: the settings that couldn't be written }.
export async function applyLoad(plan, { courses, store, settings, before = null }) {
  if (plan.courses.length && courses.lasting === false) throw new LoadStopped(NOT_LASTING_WORDS);
  await courses.replaceAll(plan.courses);
  const was = new Map([...plan.store.set.map(([k]) => k), ...plan.store.drop].map((k) => [k, store.get(k)]));
  const same = (a, b) => JSON.stringify(a ?? null) === JSON.stringify(b ?? null);
  // (The file's written and kept first, and only then what it hasn't
  // dropped: nothing of the device's gone until the file's is in.)
  const stop = async () => {
    for (const [k, v] of was) store.set(k, v);
    await store.flushed?.();
    if (before) await courses.replaceAll(before).catch(() => {});
    throw new LoadStopped(STORE_FULL_WORDS);
  };
  for (const [k, v] of plan.store.set) store.set(k, v);
  await store.flushed?.();
  if (store.state?.()?.failed || !plan.store.set.every(([k, v]) => same(store.get(k), v))) await stop();
  for (const k of plan.store.drop) store.set(k, null);
  await store.flushed?.();
  if (store.state?.()?.failed || !plan.store.drop.every((k) => store.get(k) == null)) await stop();
  let missed = 0;
  const tryIt = (fn) => {
    try {
      fn();
    } catch {
      missed++;
    }
  };
  for (const n of plan.settings.drop) tryIt(() => settings.remove(n));
  for (const [n, text] of plan.settings.set) tryIt(() => settings.set(n, text));
  return { missed };
}

// ---- Saving it -------------------------------------------------------------

// A course kept here that couldn't be read as the file's gathered: the file
// isn't made (loaded back, it replaces every course on the device - one left
// out of it would be gone). unread: how many (null: the list of them
// couldn't be read at all); names: theirs, where known.
export function unreadWords(unread, names = []) {
  const which = unread == null ? "the courses kept here couldn't be read" : `${unread === 1 ? "a course" : `${unread} courses`} kept here couldn't be read${names.length ? ` (${names.slice(0, 6).join(", ")}${names.length > 6 ? "..." : ""})` : ""}`;
  return `Not saved: ${which} just now, and a file without ${unread === 1 ? "it" : "them"} would lose ${unread === 1 ? "it" : "them"} once it's loaded back. Try again in a moment.`;
}

// Said once it's saved: its name, and what makes it one to keep to yourself.
export const SAVED_WORDS = (name) => `Saved as ${name} - keep it to yourself: anyone with it can sign in as you (the Tour too) and has your ladders' keys`;

// How the file's handed over: "download" (a link to the file, as a browser
// saves one), or "share" (the share sheet - Save to Files - on an iPhone or
// iPad added to the Home Screen, where a download has nowhere to go), or
// null where neither works (the phone app: Capacitor's web view has no
// downloads, and the app has no share plugin).
export function saveWay({ app = false, standalone = false, ios = false, canShareFiles = false } = {}) {
  if (app) return null;
  if (ios && standalone && canShareFiles) return "share";
  return "download";
}
