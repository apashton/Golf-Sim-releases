// The top bar's five tabs (docs/MENU-PLAN.md B; docs/MENU-BUILD.md session
// 3; the owner, 29 November 2026: five tabs, not eight): Home, then the
// four doors in their short names - Play, Practice, Tour, Online. Play and
// Practice each open a short list of what's behind them (their quickList in
// activities.mjs, a key beside each that has one, the one you're in
// marked); the tab that owns the mode you're in is lit and says where
// ("Practice · Range", "Play · Arrowmill Park"). The modes don't change -
// five, the same ids and keys - only how the bar shows them.
//
// Pure: what the bar shows, worked out from what the game says it's doing.
// Drawn by public/bartabs.js.

import { ACTIVITIES, DOORS, activity, quickList } from "./activities.mjs";

// The tabs, in their order: Home, then each door by its short name.
export const TABS = [{ id: "home", name: "Home" }, ...DOORS.map((d) => ({ id: d.id, name: d.short ?? d.name, door: d.id, list: d.id === "play" || d.id === "practise" }))];

// The tabs' own keys (app/keys.js; bay.js SHORTCUTS lists them): Home, and
// Shift with the Tour's and Online's letter - T and O alone are the read
// and the course's.
export const TAB_KEYS = { home: "Home", tour: "Shift + T", online: "Shift + O" };

// The door a mode is behind: the first activity that goes to it (the range
// and the greens are Practice's, the course Play's).
export function doorOfMode(mode) {
  return (mode && ACTIVITIES.find((a) => a.door && a.go?.mode === mode)?.door) || null;
}

// The activity being played now - what its tab's list marks:
//   mode     the mode on show
//   game     the putting green's game ("practice", "pong", "distance")
//   upDown   an up and down's on (the chipping green's)
//   plan     the practice plan's run: "warmup", "gapping" or "plan"
//   underway a course round's under way (Carry on is it)
export function placeNow({ mode = null, game = null, upDown = false, plan = null, underway = false } = {}) {
  const planned = plan ? ACTIVITIES.find((a) => a.go?.plan === plan) : null;
  if (planned) return planned.id;
  if (mode === "putting" && game && game !== "practice") return ACTIVITIES.find((a) => a.go?.game === game)?.id ?? "putting";
  if (mode === "chipping" && upDown) return "up-down";
  if (mode === "course") return underway ? "carry" : "choose-course";
  return ACTIVITIES.find((a) => a.door && a.go?.mode === mode && Object.keys(a.go).length === 1)?.id ?? null;
}

// Where you are, for the lit tab and the phone's folded button: { door, tab
// (the door's short name), at } - on the course its course's name, else
// the place's short name. Nothing to say: at is "".
export function whereNow(facts = {}) {
  const door = doorOfMode(facts.mode);
  if (!door) return null;
  const tab = TABS.find((t) => t.id === door).name;
  if (facts.mode === "course") return { door, tab, at: facts.course ?? "" };
  const a = activity(placeNow(facts));
  return { door, tab, at: a ? (a.short ?? a.name) : "" };
}

// The tab that's lit: Home while it's up, a door while its own page is
// (page: "play" or "practise" - doorpage.js), else the door the mode's
// behind.
export function litTab({ mode = null, homeOpen = false, page = null } = {}) {
  return homeOpen ? "home" : TABS.some((t) => t.list && t.id === page) ? page : doorOfMode(mode);
}

// Where a game on a green is played (Golf pong: on the putting green).
const playedOn = (a) => {
  const green = a.go?.game ? (a.go.game === "updown" ? "chipping" : "putting") : null;
  return green ? `on the ${activity(green).name.toLowerCase()}` : "";
};

// A door tab's short list, as it's drawn: [{ id, label, key, note, on,
// rule }] - Carry on only while there's a round to carry on with (carry:
// { course } - its course the note), the practice plan's sessions under a
// rule (rule: the first of them), the one you're in on.
export function tabList(door, { version = null, carry = null, place = null } = {}) {
  let ruled = false;
  return quickList(door, { version })
    .filter((a) => a.when !== "carry" || carry)
    .map((a) => {
      const rule = !!a.go?.plan && !ruled;
      if (rule) ruled = true;
      const note = a.id === "carry" ? (carry?.course ?? "") : playedOn(a);
      return { id: a.id, label: a.name, key: a.key ?? null, note, on: a.id === place, rule };
    });
}

// What picking a row of the list does: the activity's go, or its page.
export function tabPick(id) {
  const a = activity(id);
  if (!a) return null;
  return a.page ? { page: a.page } : a.level ? { level: true } : { ...a.go };
}

// Play's and Practice's lists together, for the control centre's strip
// (where you are - sim/strip.mjs): each door's name, then its list, as
// tabList draws it. A heading row is { head }.
export function placesList({ version = null, carry = null, place = null } = {}) {
  return ["play", "practise"].flatMap((door) => [{ head: TABS.find((t) => t.id === door).name }, ...tabList(door, { version, carry, place })]);
}
