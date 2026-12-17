// The phone app's two routes (the owner, 24 October 2026: "the main aim
// here is a playable golf app. That users can play alongside others.
// Secondly the few users that will connect the app direct to their
// launcher at the range, but even then it's a simplified version compared
// to the home option ... That starts when opening the app. And defined
// routes from there"; docs/ANDROID-PLAN.md, "Two apps from one game"):
//   play   the phone game, for most players - swung with a finger on the
//          swing pad, no launch monitor;
//   range  at the range, with a launch monitor over the phone's Bluetooth.
// The app opens in play every time (the owner, 3 November 2026: "do away
// with the play/range screen ... always default to mobile gameplay";
// OPENS_IN), on Home - the four doors (sim/home.mjs; the owner, 29 November
// 2026: Home is every version's first screen) - with the game loading
// behind it: a range session is the menu's (Range session), ended there or
// on its Session card, back to play. Each has its home of things to do
// (Home: first in the menu), each a way into the game
// with what to start. They're drawn over the game page itself as it loads
// (public/phonehome.js: the owner, 26 October 2026, "Once past the initial
// screens (play/launch) and then the next screen, it then loads in (pre
// loading should be done here) and we should be able to get back to these
// screens"): the game loads behind them, and Home brings them back over it
// as it is. Choosing a route sets how the phone plays (sim/playmode.mjs:
// the touch screen or the launch monitor) and the swing pad with it, and
// the welcome's question is never asked: the route answered it.
//
// The game's menu on the phone leaves out the PC's bay features
// (PHONE_MENU_OFF: separate windows, cameras and recording, voice, the
// Windows app's own...) and has Range session, and End range session.
//
// Pure: public/phonehome.js draws the routes, public/app/menus.js hides
// the menu's items; test/phoneroutes.test.mjs.

import { LEVELS } from "./swinglevels.mjs";
import { routeTiles, DOORS } from "./activities.mjs";

// What's in a route's home - each tile one of the activities in the one
// list (sim/activities.mjs, where its label and line are written; an
// activity says which routes it's on and where):
//   go     the game, starting there: { mode } - and for a course,
//          course: "pick" (the course list first); online: the Online
//          panel open (host a game or join one by its code); ladders: the
//          side panel open at the bay ladder (app.js openLadderPanel - no
//          tile does that yet); tour: the Tour's panel (tourpanel.js);
//   page   another of the app's pages;
//   level  the swing's level, chosen there and then;
//   soon   not yet - what it'll be, and when.
export const ROUTES = [
  {
    id: "play",
    name: "Play",
    playMode: "touch",
    line: "Golf on your phone: swing with a finger on the pad. Rounds, practice and challenges.",
    items: routeTiles("play"),
  },
  {
    id: "range",
    name: "At the range",
    playMode: "monitor",
    line: "With your launch monitor over the phone's Bluetooth: every shot's numbers, wherever you're hitting.",
    items: routeTiles("range"),
  },
];

export const routeById = (id) => ROUTES.find((r) => r.id === id) ?? null;

// The route the app opens in, every time: phone play.
export const OPENS_IN = "play";

// Where the home is: the address's # (so the phone's back button steps
// back through it): "" none (play's home), "play" a route's home - Home,
// the four doors - "play/practise" a door's page (its activities),
// "play/courses" the course list, "play/game" in the game, the home put
// away. -> { route: a route's id or null, sub: "courses", "game", a door's
// id or null }
const SUBS = new Set(["courses", "game", ...DOORS.map((d) => d.id)]);
export function homeAt(hash = "") {
  const [where = "", sub = ""] = String(hash ?? "").replace(/^#/, "").split("/");
  const route = routeById(where)?.id ?? null;
  return { route, sub: route && SUBS.has(sub) ? sub : null };
}
// And the # for one: homeHash("play", "game") "#play/game", homeHash() "#".
export const homeHash = (route = null, sub = null) => (routeById(route) ? `#${route}${sub ? `/${sub}` : ""}` : "#");

// What the home's Back to the game says it goes back to (the owner, 29
// October 2026: "the home button takes you back to the original screen,
// but no sensible way to exit back to game"): the round going on and its
// hole, or where you were. mode: the game's mode; round: { course, hole }
// (hole from 1) while a course round's under way, or null.
const PLACES = { range: "The driving range", putting: "The putting green", chipping: "The chipping green", course: "The course", challenges: "The challenges" };
export function gameWhere({ mode = null, round = null } = {}) {
  if (round?.course) return Number.isInteger(round.hole) && round.hole > 0 ? `${round.course} - hole ${round.hole}` : round.course;
  return PLACES[mode] ?? "Where you left it";
}

// A page asked to start somewhere in the game - ?mode=, ?course= or
// ?online= (a link from before, the app's own pages coming back) - goes
// straight in, the home put away.
export const startsInGame = (search = "") => /[?&](mode|course|online)=/.test(String(search ?? ""));

// What choosing a route keeps (the game's own settings, golfsim.<key> in
// the phone's storage: util.js loadSetting): the route, how the phone
// plays, the swing pad on for the touch screen and off for a launch
// monitor, and the welcome as seen (the route answered its question).
// saved: the swing pad's setting as it is (kept, but for on).
//   -> { key: value } to keep
export function routeSettings(route, { mouseSwing = {} } = {}) {
  const r = typeof route === "string" ? routeById(route) : route;
  if (!r) return {};
  return {
    route: r.id,
    playMode: r.playMode,
    welcome: { seen: true },
    mouseSwing: { ...mouseSwing, on: r.playMode === "touch" },
  };
}

// The levels a player picks from on the phone (Custom's switches are the
// menu's): { id, name, help }.
export const PHONE_LEVELS = ["beginner", "amateur", "pro", "tour"].map((id) => ({ id, name: LEVELS[id].label, help: LEVELS[id].help }));

// The swing's level with this one chosen (the menu's own: mouseSwing.level).
export const withLevel = (mouseSwing = {}, level) => ({ ...mouseSwing, level: PHONE_LEVELS.some((l) => l.id === level) ? level : (mouseSwing.level ?? "beginner") });

// The menu's items the phone leaves out (sim/menu.mjs ids): the PC's bay
// - separate windows and screens, the shot data window, the speed test,
// kept holes, cameras, replays and recording, voice, the Windows app's
// updates and reports, the keyboard's keys - and what a route decides or
// isn't on the phone (the stats page is the PC's: At the range, Send to
// your PC). Online play is on the phone: by code, through the relay
// (sim/pocketserver.mjs).
export const PHONE_MENU_OFF = new Set([
  // Screens: the PC's big screens
  "big-bars",
  // Play (the phone and the web always start on Home)
  "start-on",
  // (Suggestions at the stops: the PC's for now - suggestcard.js.)
  "suggestions",
  "welcome",
  "record-video",
  "mouse-swing",
  "key-tips",
  "key-tips-reset",
  "recording",
  // Launch monitor
  "play-mode",
  "monitor-kind",
  "monitor-setup",
  "diagnostics",
  "omni-page",
  // Screens
  "screens",
  "arrange",
  "arrange-game",
  "shot-data",
  "app-window",
  "picture-centre",
  "bay-view",
  "full-screen",
  "speed-test",
  "renderer-test",
  "kept-holes",
  "holes-folder",
  // Cameras and video
  "cameras",
  "swing-replay",
  "save-replay",
  "saved-replays",
  "video-layout",
  "video-rec",
  "limit-clips",
  "limit-sessions",
  "recordings-folder",
  "folders",
  // Sound and voice
  "voice",
  "voice-wake",
  "voice-more",
  // Stats
  "my-stats",
  "practice-plan",
  "warmup",
  "gapping",
  "stats-restart-all",
  // System
  "updates",
  "beta-checks",
  "power",
  "reports",
  "programs",
  "troubleshooting",
  // Keys
  "keys-list",
]);
export const onPhone = (id) => !PHONE_MENU_OFF.has(id);
