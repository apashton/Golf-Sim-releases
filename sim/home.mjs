// Home (docs/MENU-PLAN.md A; docs/MENU-BUILD.md, session 2; the owner, 29
// November 2026: "home is a natural place to start"): what's drawn on it,
// the same on every version - the PC's (public/home.js, over the picture)
// and the phone's and the web's (public/phonehome.js, the whole screen):
//   the date line;
//   Carry on - the round under way - or nothing;
//   the four doors (sim/activities.mjs DOORS), each with its name, its
//   line, two or three buttons and one live line saying what's on there:
//   the bay season, your plan or level, this week's Tour, who's waiting on
//   you online - from what the game already knows, never made up, and none
//   when there's nothing to say;
//   a small row: My stats, Course designer, What's new (the phone's: Link
//   my PC for My stats; the web's: both - My stats read from Google Drive -
//   and Settings at the top).
// Home is for doing; the menu is for settings (docs/STRUCTURE.md).
//
// Pure: test/home.test.mjs.

import { DOORS, ACTIVITIES, activity, byDoor } from "./activities.mjs";
import { nextEvent, standings, placeWords as seasonPlace, YOU } from "./season.mjs";
import { closesWords, ordinal, EVENTS } from "./tour.mjs";
import { placesOf } from "./tournotice.mjs";
import { startsInGame } from "./phoneroutes.mjs";
import { levelName } from "./swinglevels.mjs";

// ---- How the game starts --------------------------------------------------------

// The PC's setting (the menu's Start on, kept as startOn): Home, or straight
// onto the range for a bay with a launch monitor that wants to hit at once.
// The phone and the web always start on Home.
export const START_ON = ["home", "range"];
export const cleanStartOn = (v) => (START_ON.includes(v) ? v : "home");

// Whether Home comes up as the game starts: the game starting (fresh: not a
// reload while it runs - a graphics change, the speed test), the setting
// on Home, and nothing asked for in the address - a mode, a course, an
// online game (phoneroutes.mjs startsInGame) or My stats' Practise this
// (?plan=), which go straight in.
export function homeAtStart({ search = "", startOn = "home", fresh = true } = {}) {
  return !!fresh && cleanStartOn(startOn) === "home" && !startsInGame(search) && !/[?&]plan=/.test(String(search ?? ""));
}

// ---- The words -------------------------------------------------------------------

// "Sunday 29 November".
export function dateWords(date = new Date()) {
  const d = date instanceof Date ? date : new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
}

// A score against par as a player says it: "level par", "3 over", "2 under".
export const toParSaid = (n) => (n === 0 ? "level par" : n > 0 ? `${n} over` : `${-n} under`);

// Strokes against par over the holes finished (scores: one a hole, null
// not played; pars: each hole's) - null with none finished.
export function roundToPar(scores = [], pars = []) {
  let sum = 0;
  let any = false;
  (scores ?? []).forEach((s, i) => {
    if (s == null || !Number.isFinite(pars?.[i])) return;
    sum += s - pars[i];
    any = true;
  });
  return any ? sum : null;
}

// Carry on: the round under way - { course, hole (from 1), toPar (or
// null) } - in a line and its button, or null.
export function carryView(carry) {
  if (!carry?.course) return null;
  const hole = Number.isInteger(carry.hole) && carry.hole > 0 ? carry.hole : null;
  const parts = [hole ? `on the ${ordinal(hole)}` : null, Number.isFinite(carry.toPar) ? toParSaid(carry.toPar) : null].filter(Boolean);
  return { course: carry.course, line: parts.join(" · "), button: hole ? `Back to the ${ordinal(hole)}` : "Back to the round" };
}

// ---- The live lines: { k (what it is), text, em (said in yellow) } or null ----

// Play: the bay season's next event, and where you stand once one's played.
export function seasonLine(season) {
  try {
    if (!season?.events?.length) return null;
    const k = nextEvent(season);
    if (k < 0) return null;
    const played = season.events.filter((e) => e.done).length;
    const place = played ? standings(season).findIndex((x) => x.id === YOU) + 1 : 0;
    return { k: "Bay season", text: `Event ${k + 1} of ${season.events.length} next${place > 0 ? ` · you're ${seasonPlace({ pos: place })}` : ""}` };
  } catch {
    return null;
  }
}

// Practice on the PC: the practice plan's next session, from your stats
// (practiceplan.js suggested: { drill, why }) - only when the stats said
// why, never the list's fallback.
export function planLine(suggestion) {
  const name = suggestion?.drill?.name;
  if (!name || !suggestion.why) return null;
  return { k: "Your plan", text: `Next: ${name} - from your stats` };
}

// Practice on the phone and the web (no stats there yet): your level, and
// how far towards the next ("Anna: 1 of 2 good rounds towards Amateur").
export function levelLine({ level = null, progress = "" } = {}) {
  if (!level) return null;
  return { k: "Your level", text: progress ? `${levelName(level)} · ${progress}` : levelName(level) };
}

// Where you stand on this week's Tour, at your best: "you're 3rd on this
// week's green".
function bestPlace(mine) {
  const [key, place] = Object.entries(placesOf(mine)).sort((a, b) => a[1] - b[1])[0] ?? [];
  if (!key) return null;
  const event = key.split(":")[0];
  const board = event === "round" ? "the week's round" : (EVENTS[event]?.name ?? event).replace(/^This/, "this").replace(/^Up/, "up");
  return `you're ${ordinal(place)} on ${board}`;
}

// The Tour: when this week closes, and "you've not had a go" or where you
// stand - from what's already been fetched (net/tourhub.mjs view and mine;
// notPlayed: tournotice.mjs openNotPlayed). Nobody signed in: an
// invitation and no numbers (nothing's fetched for them). Nothing known yet
// of this week: nothing said.
export function tourLine({ signedIn = false, week = null, now = Date.now(), view = null, mine = null, notPlayed = false, playing = false } = {}) {
  if (!signedIn) return { k: "This week", text: "Sign in to play" };
  if (!view || week == null || view.week?.n !== week) return null;
  const closes = closesWords(week, now);
  const text = closes[0].toUpperCase() + closes.slice(1);
  if (playing) return { k: "This week", text, em: "you're playing it now" };
  if (notPlayed) return { k: "This week", text, em: "you've not had a go" };
  const best = bestPlace(mine);
  return { k: "This week", text: best ? `${text} · ${best}` : text };
}

// Online: who's waiting on you, on which ladder (course/ladderonline.js
// ladderWaiting: [{ name, line, more }]), or a season by post's event open
// to you (course/seasonpost.js postSeasonWaiting: its line) - what the
// Online tab's number counts. In an online game: that, first.
export function onlineLine({ ladders = [], seasons = [], inGame = false } = {}) {
  if (inGame) return { k: "Now", text: "You're in an online game - Online for the lobby" };
  const all = [...(ladders ?? []).map((w) => ({ text: `${w.name}: ${w.line}`, more: w.more ?? 0 })), ...(seasons ?? []).filter(Boolean).map((s) => ({ text: s, more: 0 }))];
  if (!all.length) return null;
  const more = all.reduce((n, w) => n + w.more, 0) + all.length - 1;
  return { k: "Waiting on you", text: `${all[0].text}${more ? ` (and ${more} more)` : ""}`, waiting: true };
}

// ---- The doors ------------------------------------------------------------------

// Each door's buttons on Home (rough cut 1), the first the welcome's
// (welcome.js): an activity each, in its short name where it has one.
export const DOOR_BUTTONS = {
  play: ["quick-nine", "choose-course", "last-one-holing"],
  practise: ["range", "putting", "chipping"],
  tour: ["tour-green", "tour"],
  online: ["online-host", "online-join"],
};
const BUTTON_WORDS = { "tour-green": "Play this week's green", tour: "Open the Tour" };
// (A version's: one it hasn't - Last One Holing on the phone - left out.)
export function doorButtons(door, version = null) {
  return (DOOR_BUTTONS[door] ?? []).filter((id) => !version || !activity(id).off?.[version]).map((id) => {
    const a = activity(id);
    return { id, label: BUTTON_WORDS[id] ?? a.short ?? a.name, go: { ...a.go } };
  });
}

// A door's page on the phone and the web: its activities as tiles - { id,
// label, help, and go, page or level } - the phone's own words for one
// where its tile has them (activities.mjs routes.play). Not the range
// session's two (At the range's own list), nor Carry on with nothing to
// carry on with.
export function doorTiles(door, { version = "phone", carry = false } = {}) {
  return byDoor(door, { version })
    .filter((a) => !(a.routes && !a.routes.play))
    .filter((a) => a.when !== "carry" || carry)
    .map((a) => {
      const t = a.routes?.play ?? {};
      const does = a.page ? { page: a.page } : a.level ? { level: true } : { go: { ...a.go } };
      return { id: a.id, label: t.name ?? a.name, help: t.line ?? a.line, ...does };
    });
}

// The small row, in the drawings' order: My stats on the PC, and on the
// web (from Google Drive), Link my PC on the phone and the web.
const ROW = ["stats", "stats-drive", "designer", "link-stats", "whats-new", "discord"];
export function homeRow(version = "pc") {
  return ROW.map(activity)
    .filter((a) => a && !a.off?.[version])
    .map((a) => ({ id: a.id, label: a.rowName ?? (version === "pc" ? a.name : (a.short ?? a.name)), ...(a.page ? { page: a.page } : { go: { ...a.go } }) }));
}

// What Home draws, for a version ("pc", "phone", "web"):
//   carry    the round under way: { course, hole, toPar } (carryView)
//   tour     tourLine's facts; online: onlineLine's; season: the bay
//            season; plan: the practice plan's suggestion (the PC); level:
//            { level, progress } (the phone and the web)
//   date     today
// -> { date, carry, doors: [{ id, name, line, buttons, live, call }], row,
//      settings }. The door with something waiting gets the yellow edge
//      (call) - at most one: an online match waiting on you, else this
//      week's Tour not played.
export function homeView({ version = "pc", carry = null, tour = null, online = null, season = null, plan = null, level = null, date = new Date() } = {}) {
  const lives = {
    play: seasonLine(season),
    practise: version === "pc" ? planLine(plan) : levelLine(level ?? {}),
    tour: tour ? tourLine(tour) : null,
    online: online ? onlineLine(online) : null,
  };
  const call = lives.online?.waiting ? "online" : tour?.signedIn && tour.notPlayed && lives.tour?.em ? "tour" : null;
  const doors = DOORS.map((d) => {
    const buttons = doorButtons(d.id, version).map((b, i) => ({ ...b, primary: call === d.id && i === 0 }));
    return { id: d.id, name: d.name, line: d.line, buttons, live: lives[d.id] ?? null, call: call === d.id };
  });
  return {
    version,
    date: dateWords(date),
    carry: carryView(carry),
    doors,
    row: homeRow(version),
    settings: version === "pc" ? null : { id: "settings", label: activity("settings").name, go: { ...activity("settings").go } },
  };
}

// Every activity Home's buttons and the doors' pages can be asked to do
// (the gos playFromHome takes: app/playfrom.js).
export const HOME_GOS = [...new Set(ACTIVITIES.flatMap((a) => (a.go ? Object.keys(a.go) : [])))];

// The course a quick nine is played on: the one N would start if it's
// nine holes or fewer, else the first course of nine holes or fewer - list:
// the courses ({ id, holes }), next: the course N would start's id. Null
// with none: the course picker instead.
export function quickNineCourse(list = [], next = null) {
  const nine = (list ?? []).filter((c) => c?.id && Number.isFinite(c.holes) && c.holes > 0 && c.holes <= 9);
  return (nine.find((c) => c.id === next) ?? nine[0])?.id ?? null;
}
