// The doors' own pages (docs/MENU-PLAN.md C; docs/MENU-BUILD.md session 4;
// rough cut 4 in docs/roughcuts/menus.html): Play's and Practice's, opened
// from the door's heading on Home - a second way in to what's already in
// the course panel's sections, the putting panel's tabs and the menu's
// Stats page, which all stay where they are.
//   Practice: Where to practise - every Practice activity with its line and
//   key - and Your plan: the practice plan's sessions (each signed off
//   once it's done, the next with Start), the warm-up and the gapping
//   session, and your level with Change. On the phone and the
//   web the plan's card says why it isn't there (your stats are on the PC).
//   Play: Carry on, Quick nine, Choose a course, With friends here, Make a
//   course - and On your own: the bay season and the bay ladder, each with
//   where you stand and a button that opens it.
// What's said comes from what the game knows (the facts it's given): never
// made up, and nothing where there's nothing to say.
//
// Pure: test/doorpages.test.mjs. Drawn by public/doorpage.js on the PC and
// public/phonehome.js on the phone and the web.

import { DOORS, activity, byDoor } from "./activities.mjs";
import { carryView, seasonLine } from "./home.mjs";
import { nextEvent } from "./season.mjs";
import { ladderState, scopeLadder } from "./matchladder.mjs";
import { levelName } from "./swinglevels.mjs";
import { signedWords, planWords } from "./practiceplan.mjs";

// The doors with a page of their own (the Tour's and Online's are their
// panels) - and the pages that aren't a door's: Last One Holing's, opened
// from Play (its door's button on Home, its page, the strip's list).
export const PAGE_DOORS = ["play", "practise"];
export const PAGES = [...PAGE_DOORS, "knockout"];
export const hasPage = (door) => PAGES.includes(door);

// Why the plan isn't on the phone or the web yet (activities.mjs off: the
// stats are the PC's for now - docs/STATS-CLOUD-PLAN.md).
export const PLAN_WHY = "The practice plan, the warm-up and the gapping session are worked out from your stats, which are only kept on a PC for now. Play them on the PC's Practice page - and link this phone to it (Link my PC) to have your shots here counted there.";

// ---- Where you stand -------------------------------------------------------------

// Who plays a ladder at this bay as "you": solo, its one real player; at
// the bay, the one picked to challenge (as), else the last real player on
// it. s: its state (sim/matchladder.mjs ladderState). (The course panel's
// own rule too: course/matchladder.js ladderMe.)
export function offlineMe(L, s, as = null) {
  const real = (s?.rungs ?? []).filter((id) => !s.players[id]?.bot);
  if (L?.play === "solo") return real[0] ?? null;
  return real.includes(as) ? as : (real.at(-1) ?? null);
}

// The bay ladder (the course panel's - not the online ones): its name and
// where you stand on it - { name, text } - or null with no bay ladder.
// list, current, as: the ladders as kept (course/matchladder.js "ladders").
export function ladderStand({ list = [], current = null, as = {}, now = Date.now() } = {}) {
  const L = scopeLadder(list ?? [], current, "offline");
  if (!L) return null;
  let s;
  try {
    s = ladderState(L, now);
  } catch {
    return { name: L.name, text: L.name };
  }
  const me = offlineMe(L, s, as?.[L.id] ?? null);
  const at = me ? s.rungs.indexOf(me) : -1;
  const who = L.play === "bay" && me ? `${s.players[me]?.name ?? me}: ` : "";
  return { name: L.name, text: at >= 0 ? `${L.name} · ${who}rung ${at + 1} of ${s.rungs.length}` : `${L.name} · ${s.rungs.length} on it` };
}

// The bay season: the next event and where you stand (sim/home.mjs
// seasonLine), that it's over, or null with none.
export function seasonStand(season) {
  if (!season?.events?.length) return null;
  if (nextEvent(season) < 0) return { text: "This season's over - see how it ended, or start the next", over: true };
  return { text: seasonLine(season)?.text ?? "", over: false };
}

// ---- The pages ---------------------------------------------------------------------

// A row for an activity: { id, name, line, key, button: { label, go,
// primary } } - the activity's go, its page or its level.
function row(id, { label = "Play", primary = false, name = null, line = null, stand = null, version = "pc", on = false } = {}) {
  const a = activity(id);
  const go = a.page ? { page: a.page } : a.level ? { level: true } : { ...a.go };
  return { id, name: name ?? a.name, line: line ?? a.line, stand, key: version === "pc" ? (a.key ?? null) : null, on, button: { label, go, primary } };
}

// The practice plan's run going now ("warmup", "gapping", "plan") stops
// from its row.
const planRow = (id, plan, running, opts) => (running === plan ? { ...row(id, opts), stand: "On now", button: { label: "Stop", go: { plan: "stop" }, primary: false } } : row(id, opts));

// The plan's sessions as rows, and how the plan stands - or null while
// there's nothing of the player's own to list (no reason from the stats,
// nothing signed off: the plan as it is, then). A session signed off is
// ticked, with when, its score and when it's back, and Go again; the first
// that isn't is Next, with the stats' reason and the yellow Start; the
// rest follow with Start. The one on now says so and stops.
function sessionRows(sessions, { running = null, runningId = null, now = Date.now() } = {}) {
  if (!sessions?.length || !sessions.some((s) => s.why || s.signed != null)) return null;
  const next = sessions.find((s) => s.signed == null) ?? null;
  const rows = sessions.map((s) => {
    const id = `plan-${s.drill.id}`;
    const go = { plan: s.drill.id };
    const base = { id, key: null, on: false, stand: null };
    if (running === "plan" && runningId === s.drill.id) return { ...base, name: s.drill.name, line: s.why || s.drill.what, stand: "On now", button: { label: "Stop", go: { plan: "stop" }, primary: false } };
    if (s.signed != null) return { ...base, name: s.drill.name, line: signedWords(s, now), done: true, button: { label: "Go again", go, primary: false } };
    const line = s.why ? `${s.why} From your stats.` : s.drill.what;
    return { ...base, name: `${s === next ? "Next" : "Then"}: ${s.drill.name}`, line, button: { label: "Start", go, primary: s === next } };
  });
  const signed = sessions.filter((s) => s.signed != null).length;
  const done = !next;
  const back = done ? Math.min(...sessions.map((s) => s.back)) : null;
  return { rows, stand: planWords({ sessions, signed, done, back }, now) };
}

// Practice's page:
//   version  "pc", "phone" or "web"
//   place    the activity being played now (sim/bartabs.mjs placeNow)
//   plan     the practice plan's next session from the stats (practiceplan.js
//            suggested: { drill, why }) - said only when the stats said why
//   sessions the plan's sessions, signed off or not (sim/practiceplan.mjs
//            planOf) - listed once the stats said why for one, or one's
//            signed off: each ticked with its score, the next with Start
//   running  a plan's session going now: "warmup", "gapping" or "plan";
//            runningId: which drill
//   level    { level, progress } - the swing's level and how far to the next
export function practisePage({ version = "pc", place = null, plan = null, sessions = null, running = null, runningId = null, level = null, now = Date.now() } = {}) {
  const door = DOORS.find((d) => d.id === "practise");
  const where = byDoor("practise", { version })
    .filter((a) => !a.go?.plan && !a.level && a.go)
    .map((a) => row(a.id, { version, on: a.id === place }));
  const planOn = byDoor("practise", { version }).some((a) => a.go?.plan);
  const lv = level?.level ? { name: levelName(level.level), line: level.progress || activity("level").line } : null;
  const levelRows = lv ? [{ heading: "Your level" }, { ...row("level", { label: "Change", version }), name: lv.name, line: lv.line }] : [];
  let card;
  if (planOn) {
    const next = plan?.drill?.name && plan.why ? plan : null;
    const list = sessionRows(sessions, { running, runningId, now });
    const first = list
      ? list.rows
      : [
          next
            ? planRow("practice-plan", "plan", running, { label: "Start", primary: true, version, name: `Next: ${next.drill.name}`, line: `${next.why} From your stats.` })
            : planRow("practice-plan", "plan", running, { label: "Start", primary: true, version }),
        ];
    card = { id: "plan", title: "Your plan", stand: list?.stand ?? null, rows: [...first, planRow("warmup", "warmup", running, { label: "Start", version }), planRow("gapping", "gapping", running, { label: "Start", version }), ...levelRows] };
  } else card = { id: "plan", title: "Your plan", note: PLAN_WHY, rows: levelRows };
  return { door: door.id, name: door.name, line: door.line, cards: [{ id: "where", title: "Where to practise", rows: where }, card] };
}

// Play's page:
//   carry   the round under way: { course, hole, toPar } (sim/home.mjs)
//   season  the bay season (course.js season), or null
//   ladder  the bay ladder's stand (ladderStand), or null
export function playPage({ version = "pc", carry = null, season = null, ladder = null } = {}) {
  const door = DOORS.find((d) => d.id === "play");
  const c = carryView(carry);
  const round = [
    ...(c ? [row("carry", { label: c.button, primary: true, version, line: [c.course, c.line].filter(Boolean).join(" · ") })] : []),
    row("quick-nine", { version }),
    row("choose-course", { label: "Choose", version }),
    row("friends-here", { label: "Players", version }),
    row("designer", { label: "Open", version }),
  ].filter((r) => byDoor("play", { version }).some((a) => a.id === r.id));
  const ss = seasonStand(season);
  const own = [
    row("last-one-holing", { label: "Open", version }),
    row("bay-season", { label: ss ? "Open" : "Start one", version, stand: ss?.text || null }),
    row("bay-ladder", { label: ladder ? "Open" : "Make one", version, stand: ladder?.text ?? null }),
  ].filter((r) => byDoor("play", { version }).some((a) => a.id === r.id));
  return {
    door: door.id,
    name: door.name,
    line: door.line,
    cards: [
      { id: "round", title: "Play a round", rows: round },
      { id: "own", title: "On your own", rows: own },
    ],
  };
}

// Last One Holing's page (the owner, 21 December 2026: "something obvious
// to find now either single player against bots or online"): the course
// and the five settings once, then the two ways to play it side by side -
// on your own against made-up golfers, Start; with friends, a room made or
// joined by its code (the course panel's own room, its "With friends":
// course/knockoutnet.js renderKnockoutRoom).
// A slot row ({ slot }) is drawn by the page itself (doorpage.js fill):
// the settings, the room. Back goes to Play's page.
//   course  the course it's played on: its name, or null (none picked)
//   inRoom  a room's open here (made or joined): its lobby in the slot
export const KNOCKOUT_PAGE = {
  line: "A knockout for up to 100: everyone plays each hole at once, and the worst scores on it go out, until two or three are left for the last.",
  solo: "You against made-up golfers - as many as the field has places.",
};
export function knockoutPage({ version = "pc", course = null, inRoom = false } = {}) {
  const a = activity("last-one-holing");
  if (a.off?.[version]) return { door: "knockout", name: a.name, line: KNOCKOUT_PAGE.line, back: "play", cards: [{ id: "solo", title: "Not here yet", note: a.off[version], rows: [] }] };
  const courseRow = { id: "ko-course", name: "Course", line: course ?? "None picked yet", stand: null, key: null, on: false, button: { label: course ? "Change" : "Pick one", go: { knockout: "course" }, primary: !course, stay: true } };
  const start = { id: "ko-start", name: "On your own", line: KNOCKOUT_PAGE.solo, stand: null, key: null, on: false, button: { label: "Start", go: { knockout: "play" }, primary: !!course && !inRoom } };
  return {
    door: "knockout",
    name: a.name,
    line: KNOCKOUT_PAGE.line,
    back: "play",
    cards: [
      { id: "setup", title: "The game", rows: [courseRow, { slot: "knockout-settings" }] },
      { id: "play", title: "Play it", rows: [start, { slot: "knockout-room" }] },
    ],
  };
}

// A door's page, from what the game knows now (facts: the ones above's).
export function doorPageView(door, facts = {}) {
  if (door === "practise") return practisePage(facts);
  if (door === "play") return playPage(facts);
  if (door === "knockout") return knockoutPage({ version: facts.version, ...(facts.knockout ?? {}) });
  return null;
}

// Every go the pages can ask for (playFromHome does each: app/playfrom.js).
export const PAGE_GOS = ["level", "plan", "knockout", "door"];
