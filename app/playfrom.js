// Home's way into the game, on every version (docs/MENU-BUILD.md session 2:
// "make playFromHome the one way in for the PC too"): an activity's go
// (sim/activities.mjs) done - from the PC's Home (home.js), the phone's and
// the web's (phonehome.js) and the welcome's doors (welcome.js) - and what
// Home is drawn from as the game knows it now (homeFacts, for
// sim/home.mjs homeView). Split out of app.js, which it imports back from,
// as app/menus.js and app/keys.js are.

import { guestHeld } from "../guestgate.js";
import { quickNineCourse, roundToPar } from "../sim/home.mjs";
import { whoPrompt } from "../sim/profiles.mjs";
import { pagesFor } from "../sim/menu.mjs";
import { loadSetting } from "../util.js";
import { phoneHome } from "../phonehome.js";
import { placeNow } from "../sim/bartabs.mjs";
import { ladderStand } from "../sim/doorpages.mjs";
import { accountNow, askWho, discordCard, reel, speedTest, doorPage, home, inOnlineGame, levelProgressLine, menu, mode, modes, mouseSwing, onlinePanel, onlineWaiting, openCoursePanel, openLadderPanel, openLevels, openMenu, openPage, openWho, practicePlan, seasonsWaiting, setMode, tourHub, tourOpenToPlay, tourPanel, tourPlay, upDown } from "../app.js";

// Who's playing is asked once, on the first thing picked from the phone's
// Home as the app opens (the PC asks it as the game starts: profiles.mjs
// startSequence).
let askedFromHome = true;
export const askWhoFromHome = (first) => (askedFromHome = !first);

// The menu's page that has an item (What's new: the new style's Help, the
// old style's What's new).
const menuPageOf = (id) => pagesFor(menu?.style ?? "new").find((p) => p.sections.some((s) => s.items.some((i) => i.id === id)))?.id ?? null;

// An activity's go:
//   { mode }, and course: an id, or "pick" (the course picker); quickNine:
//   a course of nine holes from the first tee; online: true (the Online
//   panel) or "host", "join", "ladders", "seasons"; ladders: the bay ladder
//   in the side panel; tour: the Tour's panel; tourEvent: "putt", "updown"
//   or "round" started; tourPractise: this week's green to practise;
//   carry: back to the round under way; panel: "season", "knockout",
//   "ladder" or "players" in the course's side panel; game: "pong", "distance" or
//   "updown"; door: a page in Home's place (Last One Holing's: sim/
//   doorpages.mjs); knockout: "play" (Last One Holing on your own, as set
//   on its page) or "course" (the course picker for it, the page left up);
//   plan: "warmup", "plan" (the stats' weak spot) or "gapping",
//   or "stop" (the one going stopped); level: the levels card (Your
//   level's Change); whatsNew, settings: the menu's; discord: Join our
//   Discord (discordcard.js); page: another of the
//   game's pages.
export async function playFromHome({ mode: where = null, course = null, online = false, ladders = false, tour = false, ...go } = {}) {
  if (go.page) return void openFromHome(go.page);
  if (go.settings) return void openMenu();
  if (go.whatsNew) return void openMenu(menuPageOf("version-history"));
  if (go.discord) return void discordCard.join();
  // (The Tour: its panel, over the game - or one of its week's events.)
  if (tour) return void tourPanel.show(true);
  if ((go.tourEvent || go.tourPractise) && guestHeld("tour")) return;
  if (go.tourEvent) return void (tourHub.beta ? tourPanel.show(true) : go.tourEvent === "round" ? tourPlay.playRound() : tourPlay.play(go.tourEvent));
  if (go.tourPractise) return void tourPlay.practise();
  if (go.carry) return void (mode !== "course" && setMode("course"));
  if (go.panel) return void openCoursePanel(go.panel);
  if (go.door) return void doorPage.show(go.door);
  if (go.knockout === "course") return void modes.course.openPicker();
  if (go.knockout === "play") {
    if (mode !== "course") setMode("course");
    return void modes.course.playKnockout();
  }
  if (go.plan === "stop") return void practicePlan?.stop();
  if (go.plan) return void practicePlan?.start(go.plan === "plan" ? "suggested" : go.plan);
  // (Your level's Change: the levels card, in the window Home's in - the
  // controls window with the screens separate.)
  if (go.level) return void openLevels(true, { near: home?.el ?? null });
  if (go.game) return void playGame(go.game);
  if (typeof online === "string") return void onlineAt(online);
  // A quick nine: the course N would start if it's nine holes, else one
  // that is - with none, the course picker.
  if (go.quickNine) course = quickNineCourse(modes.course.list, modes.course.nextCourse?.id ?? null) ?? "pick";
  const pick = course === "pick";
  if (pick) course = null;
  if (course && !(await modes.course.leaveRound("Start this course?"))) return;
  if (where && where !== mode) setMode(where);
  if (course) modes.course.startRound(course);
  if (pick) openCoursePanel("players"), modes.course.openPicker();
  // (Online: the Online tab - its Ladders when something waits there.)
  if (online) onlinePanel.show(true, onlineWaiting() ? "ladders" : seasonsWaiting() ? "seasons" : "play");
  if (ladders) return void openLadderPanel();
  if (askedFromHome) return;
  askedFromHome = true;
  if (!course && !online && whoPrompt({ on: askWho(), asked: false }) === "card") openWho();
}

// Another of the game's pages: the course designer as the Course tab opens
// it (its own window with the screens separate), the rest in a tab of their
// own - on the phone, in place of the game.
function openFromHome(page) {
  if (page === "/designer.html" && !globalThis.window?.pocket) return void modes.course.openDesigner(modes.course.nextCourse?.id ?? null);
  if (globalThis.window?.pocket) return void location.assign(page);
  openPage(page);
}

// Golf pong and the distance challenge are the putting green's; up and
// down the chipping green's.
function playGame(game) {
  if (game === "updown") {
    if (mode !== "chipping") setMode("chipping");
    return modes.chipping.onUpDown?.();
  }
  if (mode !== "putting") setMode("putting");
  modes.putting.setGame(game);
}

// The Online panel at a section; Host at Host a game - what's played
// picked and set up there before it's hosted (the owner, 20 December 2026:
// "host a game, then do all these settings that you need") - Join with the
// code box ready.
function onlineAt(what) {
  const tab = what === "ladders" || what === "seasons" ? what : "play";
  onlinePanel.show(true, tab);
  if (what === "host" && !inOnlineGame()) onlinePanel.el.querySelector(".online-host")?.scrollIntoView?.({ block: "start" });
  if (what === "join") onlinePanel.el.querySelector("#online-code")?.focus();
}

// What Home is drawn from, as the game knows it now (sim/home.mjs homeView):
// the round under way, the bay season, this week's Tour as already fetched
// (no new calls to the relay), who's waiting online, the swing's level.
export function homeFacts() {
  const c = modes.course;
  const r = c.round;
  const me = r?.players?.find((p) => !p.remote) ?? null;
  const carry = c.underway && c.course && !r?.finished ? { course: c.course.name, hole: (r.index ?? -1) + 1, toPar: roundToPar(me?.scores, c.course.holes.map((h) => h.spec.par)) } : null;
  const account = accountNow();
  return {
    carry,
    season: c.season ?? null,
    tour: {
      signedIn: !!account,
      week: tourHub.week,
      now: Date.now(),
      view: tourHub.view,
      mine: account && tourHub.mineFor === account.uid ? tourHub.mine : null,
      notPlayed: tourOpenToPlay(),
      playing: !!tourPlay.on,
    },
    online: {
      ladders: c.ladderWaiting?.() ?? [],
      seasons: (c.postSeasons?.list ?? []).map((S) => c.postSeasonWaiting?.(S)).filter(Boolean),
      inGame: inOnlineGame(),
    },
    level: { level: mouseSwing.level ?? loadSetting("mouseSwing", {}).level ?? "beginner", progress: levelProgressLine() },
  };
}

// The practice plan's next session from the stats (the PC's Home).
export const homePlan = () => practicePlan?.suggested?.() ?? null;
// And the whole plan - its sessions, signed off or not - for Practice's page.
export const pagePlan = () => practicePlan?.plan?.() ?? null;

// What a suggestion at a stop is chosen from (sim/suggest.mjs suggestion;
// suggestcard.js): Home's Tour and Online facts - this week's Tour as
// already fetched, nothing new asked of the relay - and whether a round, a
// Tour go or a plan's session is being played, or the round's highlights,
// the A² Golf video or the speed test (never then).
export function suggestFacts() {
  const { tour, online } = homeFacts();
  const c = modes.course;
  const round = !!(c.underway && c.round && !c.round.finished) || !!c.reel || !!tourPlay.on || !!practicePlan?.active || !!practicePlan?.warmup || !!practicePlan?.gapping || !!reel?.active || !!speedTest?.running;
  return { tour, online, round };
}

// What a door's page is drawn from (sim/doorpages.mjs doorPageView):
// Home's, with where you stand on the bay ladder, the place you're at and
// a plan's session going now - all kept here, nothing asked for.
export function pageFacts() {
  const L = modes.course.ladders;
  const bar = barFacts();
  return {
    ...homeFacts(),
    ladder: ladderStand({ list: L?.list ?? [], current: L?.current ?? null, as: L?.as ?? {}, now: Date.now() }),
    // (Last One Holing's page: the course it's played on, and whether a
    // room's open here.)
    knockout: {
      course: modes.course.list?.find((x) => x.id === modes.course.settings?.courseId)?.name ?? null,
      inRoom: !!(modes.course.koLink && !modes.course.koLink.ended),
    },
    place: placeNow(bar),
    running: bar.plan,
    // (Which drill, for the plan's session that's on now.)
    runningId: bar.plan === "plan" ? (practicePlan?.run?.drill?.id ?? null) : null,
  };
}

// Where the game is now, for the top bar's tabs (bartabs.js; sim/bartabs.mjs
// whereNow, placeNow): the mode, the putting green's game, an up and down
// or a practice plan's session on, the course and its round - and whether
// Home's up.
export function barFacts() {
  const c = modes.course;
  const plan = practicePlan?.warmup ? "warmup" : practicePlan?.gapping ? "gapping" : practicePlan?.active ? "plan" : null;
  return {
    mode,
    game: modes.putting?.settings?.game ?? null,
    upDown: !!upDown?.on,
    plan,
    underway: !!(c?.underway && c.round && !c.round.finished),
    course: c?.course?.name ?? null,
    homeOpen: !!(home?.open || phoneHome.up),
    page: doorPage?.open ? doorPage.door : null,
  };
}
