// The game saved to a file and loaded back, the page's side (the pocket
// server's GET and POST /api/gamefile, pocket.mjs): what's kept gathered
// from the pocket store, localStorage's settings and the courses kept on
// the device, and a file's writes made. What's in the file and what isn't,
// the checks and the order of the writes are sim/gamefile.mjs.

import { makeGameFile, gameFileText, saveCheck, readGameFile, loadPlan, applyLoad, summarize, loadWords, loadedWords, unreadWords, otherPages, LoadStopped, OTHER_PAGES_WORDS, SETTINGS_PREFIX } from "../sim/gamefile.mjs";

const nativeApp = () => !!window.Capacitor?.isNativePlatform?.();

// localStorage's settings: [[name without "golfsim.", text]].
function settingsNow() {
  const out = [];
  try {
    for (let i = 0; i < localStorage.length; i++) {
      const k = localStorage.key(i);
      if (k?.startsWith(SETTINGS_PREFIX) && k.length > SETTINGS_PREFIX.length) out.push([k.slice(SETTINGS_PREFIX.length), localStorage.getItem(k)]);
    }
  } catch {
    // (None to be read.)
  }
  return out;
}

const storeKeys = (store) => store.keys?.() ?? [];

// Every course kept here, read: -> { list: [{ id, course, summary }],
// unread: how many couldn't be read (null: not even the list), names:
// theirs }. (One listed that reads as none has nothing to lose: passed by.)
async function readCourses(courses) {
  let summaries;
  try {
    summaries = (await courses.all()) ?? [];
  } catch {
    return { list: [], unread: null, names: [] };
  }
  const list = [];
  const names = [];
  for (const summary of summaries) {
    if (!summary?.id) continue;
    let course;
    try {
      course = await courses.read(summary.id);
    } catch {
      names.push(typeof summary.name === "string" ? summary.name.slice(0, 60) : summary.id);
      continue;
    }
    if (course) list.push({ id: summary.id, course, summary });
  }
  return { list, unread: names.length, names };
}

// One that couldn't be read: thrown by gatherGame, said by saveGame.
class CoursesUnread extends Error {}

// The file, made from what's kept here now. courses: the courses' storage
// (coursestore.mjs, or memoryCourses). Never without a course that's kept
// here: one that can't be read throws (CoursesUnread, saying so) - the file
// loaded back replaces every course on the device.
export async function gatherGame({ store, courses, game }) {
  const { list, unread, names } = await readCourses(courses);
  if (unread !== 0) throw new CoursesUnread(unreadWords(unread, names));
  return makeGameFile({ game, saved: new Date(), from: nativeApp() ? "app" : "web", store: storeKeys(store).map((k) => [k, store.get(k)]), settings: settingsNow(), courses: list.map(({ id, course }) => ({ id, course })) });
}

// The file's text, or why it isn't saved (a course that couldn't be read;
// too big to load back): -> { ok, text } or { ok: false, error }.
export async function saveGame(where) {
  let file;
  try {
    file = await gatherGame(where);
  } catch (err) {
    if (err instanceof CoursesUnread) return { ok: false, error: err.message };
    throw err;
  }
  const text = gameFileText(file);
  const error = saveCheck(text, { courses: file.courses.length });
  return error ? { ok: false, error } : { ok: true, text };
}

// Other pages of the game open (each holds the page lock while it's open:
// pocketstore.mjs holdPageLock) - null where the browser can't say.
async function othersOpen(pages) {
  if (!pages) return null;
  try {
    return otherPages(await pages.query(), { holding: pages.holding() });
  } catch {
    return null;
  }
}

// What's kept here now, in summarize()'s terms.
async function deviceSummary({ store, courses }) {
  const parse = (t) => {
    try {
      return JSON.parse(t);
    } catch {
      return null;
    }
  };
  const settings = Object.fromEntries(settingsNow().map(([n, t]) => [n, parse(t)]));
  const s = Object.fromEntries(storeKeys(store).map((k) => [k, store.get(k)]));
  const n = (await courses.all().catch(() => []))?.length ?? 0;
  return { ...summarize({ store: s, settings, courses: n }), app: nativeApp() };
}

// A file checked (nothing written): -> { ok, words: the question } or
// { ok: false, error }. gameCourses: the ids of the courses that come with
// the game; pages: { query(), holding() } (the page lock's).
export async function checkGame(text, { store, courses, gameCourses = [], pages = null }) {
  const r = readGameFile(text);
  if (!r.ok) return r;
  if ((await othersOpen(pages)) > 0) return { ok: false, error: OTHER_PAGES_WORDS };
  return { ok: true, words: loadWords(r.file, await deviceSummary({ store, courses }), { gameCourses }) };
}

// A file loaded: checked through again, then everything kept here replaced
// with it (sim/gamefile.mjs applyLoad: the courses, the store, the
// settings). -> { ok, words } or { ok: false, error }.
export async function loadGame(text, { store, courses, gameCourses = [], pages = null }) {
  const r = readGameFile(text);
  if (!r.ok) return r;
  if ((await othersOpen(pages)) > 0) return { ok: false, error: OTHER_PAGES_WORDS };
  let plan;
  try {
    plan = loadPlan(r.file, { storeKeys: storeKeys(store), settingNames: settingsNow().map(([n]) => n), gameCourses });
  } catch {
    return { ok: false, error: "This A² Golf save is damaged (a course in it), so nothing's been loaded." };
  }
  // (The device's own courses as they are, put back if it can't finish -
  // all of them, or it isn't started.)
  const { list: before, unread } = await readCourses(courses);
  if (unread !== 0) return { ok: false, error: "Nothing's been loaded: the courses kept here couldn't all be read just now, so they couldn't be put back if the load stopped part way. Try again in a moment." };
  let done;
  try {
    done = await applyLoad(plan, {
      courses,
      before,
      store,
      settings: {
        set: (n, text) => localStorage.setItem(SETTINGS_PREFIX + n, text),
        remove: (n) => localStorage.removeItem(SETTINGS_PREFIX + n),
      },
    });
  } catch (err) {
    // (Stopped with everything put back - or the courses' one go failed,
    // and it's first: nothing's written.)
    if (err instanceof LoadStopped) return { ok: false, error: err.message };
    return { ok: false, error: `Nothing's been loaded: its courses couldn't be kept here (${err?.message ?? "this browser's storage may be full"}).` };
  }
  return { ok: true, words: loadedWords(r.file, { ...done, leftOut: plan.leftOut }) };
}
