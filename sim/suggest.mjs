// Suggestions at the natural stops (docs/MENU-PLAN.md D; docs/MENU-BUILD.md
// session 5; rough cut 5 in docs/roughcuts/menus.html): as a range session
// ends, after a round's scorecard, or as a challenge finishes - never during
// a round - one line and one button to the next thing, in this order:
//   an online match waiting on you (an online ladder's, a season by post's:
//     what the Online tab's number counts);
//   this week's Tour event open and not played - only for an account
//     signed in, and only from what's already been fetched (nothing new is
//     asked of the relay: tournotice.mjs openNotPlayed);
//   the practice plan's next session, from the stats (the PC's).
// One a stop, and never the same one at two stops running; Settings' Play
// page, Where to play, Suggestions when you finish, turns them off.
//
// Pure: public/suggestcard.js draws it (test/suggest.test.mjs).

import { closesWords } from "./tour.mjs";

// Where a suggestion can come: a range session ended, a round's scorecard
// put away, a challenge finished.
export const STOPS = ["range", "round", "challenge"];

// A range session of fewer balls than this isn't a session finished - a few
// hit and the mode changed.
export const RANGE_MIN = 10;

// The stop said in a few words, at the top of the card: "Session finished ·
// 42 shots", "Round finished · Arrowmill Park", "Challenge finished".
export function stopWords(stop) {
  if (stop?.kind === "range") return `Session finished · ${stop.shots} shot${stop.shots === 1 ? "" : "s"}`;
  if (stop?.kind === "round") return `Round finished${stop.course ? ` · ${stop.course}` : ""}`;
  return "Challenge finished";
}

const capital = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

// Online: the first thing waiting on you - an online ladder's (course/
// ladderonline.js ladderWaiting: [{ id, name, line, more }]) before a
// season by post's (course/seasonpost.js postSeasonWaiting: its line).
function onlineOne(online) {
  const w = (online?.ladders ?? []).find((x) => x?.line);
  if (w) {
    const more = w.more > 0 ? ` (and ${w.more} more)` : "";
    return { kind: "online", key: `online:${w.id ?? w.name}:${w.line}`, title: "Waiting on you online", line: `${w.name}: ${capital(w.line)}${more}.`, button: { label: "Open Online ladders", go: { online: "ladders" } } };
  }
  const s = (online?.seasons ?? []).find(Boolean);
  if (s) return { kind: "online", key: `online:season:${s}`, title: "Waiting on you online", line: `${capital(s)}.`, button: { label: "Open Online seasons", go: { online: "seasons" } } };
  return null;
}

// The Tour: this week's open and this account hasn't had a go (notPlayed:
// tournotice.mjs openNotPlayed, from what's been fetched) - its green, the
// quickest of the week's events. Nobody signed in: nothing (nothing's
// fetched for them). A Tour go being played: nothing either.
function tourOne(tour) {
  if (!tour?.signedIn || !tour.notPlayed || tour.playing || !Number.isFinite(tour.week)) return null;
  const closes = closesWords(tour.week, tour.now ?? Date.now());
  if (closes === "closed") return null;
  return {
    kind: "tour",
    key: `tour:${tour.week}`,
    title: "This week's Tour green is open",
    line: `The same putts for every player in the world. A go takes a couple of minutes - it ${closes}.`,
    button: { label: "Have a go", go: { tourEvent: "putt" } },
  };
}

// The practice plan's next session (practiceplan.js suggested: { drill,
// why }) - only when the stats said why, never the list's fallback.
function planOne(plan) {
  const name = plan?.drill?.name;
  if (!name || !plan.why) return null;
  return { kind: "plan", key: `plan:${plan.drill.id ?? name}`, title: `Next on your plan: ${name}`, line: plan.why, button: { label: "Start it", go: { plan: "plan" } } };
}

// The suggestion at a stop, or null:
//   stop     { kind: "range", shots } | { kind: "round", course } |
//            { kind: "challenge" } (or the kind alone)
//   tour     { signedIn, notPlayed, playing, week, now }
//   online   { ladders, seasons, inGame }
//   plan     the practice plan's next session ({ drill, why }) or null
//   round    a round under way (or a Tour go, a plan's session) - never then
//   last     the key of the one the stop before showed (or null): not again
//   on       the setting (Suggestions when you finish)
// -> { kind, key, head, title, line, button: { label, go }, later } - the
//    button's go is an activity's (app/playfrom.js playFromHome).
// In an online game, none: the lobby's next.
export function suggestion({ stop = null, tour = null, online = null, plan = null, round = false, last = null, on = true } = {}) {
  const s = typeof stop === "string" ? { kind: stop } : stop;
  if (!on || !s || !STOPS.includes(s.kind) || round || online?.inGame) return null;
  if (s.kind === "range" && !(s.shots >= RANGE_MIN)) return null;
  for (const one of [onlineOne(online), tourOne(tour), planOne(plan)]) {
    if (!one || one.key === last) continue;
    return { ...one, head: stopWords(s), later: "Not now" };
  }
  return null;
}

// Whether the plan's worth asking the stats for: nothing before it in the
// order would be shown (the stats are only fetched when they'd be used).
export const needsPlan = (facts = {}) => !suggestion({ ...facts, plan: null }) && !!suggestion({ ...facts, plan: { drill: { id: "?", name: "?" }, why: "?" } });

// Where the card goes so it's clear of the top bar (and of the shot's words
// along the picture's foot): its bottom edge, in pixels from the window's
// bottom - the corner it asks for (want), or above any of the boxes it would
// cover (bars: their { left, right, top, bottom }), or failing that below
// those in the window's top half (top instead: { top }).
//   card: { left, right, height } as it would be drawn; height: the window's.
export function clearOfBar(card, bars = [], height = 0, { want = 0, gap = 8 } = {}) {
  let bottom = want;
  const hits = (b) => b.right > card.left && b.left < card.right && height - bottom > b.top && height - bottom - card.height < b.bottom;
  // (Below the boxes in the window's top half: a bar at the top.)
  const below = { top: Math.max(0, ...bars.filter((b) => b.top < height / 2).map((b) => b.bottom)) + gap };
  for (let i = 0; i <= bars.length; i++) {
    const hit = bars.filter(hits);
    if (!hit.length) return height - bottom - card.height >= 0 ? { bottom } : below;
    bottom = height - Math.min(...hit.map((b) => b.top)) + gap;
  }
  return below;
}

// ---- On the command centre --------------------------------------------------------

// Whether a box ({ left, top, width, height }) touches any of boxes
// ({ left, right, top, bottom }), within gap of them.
export function overlaps(card, boxes = [], gap = 0) {
  return boxes.some((b) => card.left < b.right + gap && card.left + card.width > b.left - gap && card.top < b.bottom + gap && card.top + card.height > b.top - gap);
}

// Where the card goes on the command centre (the controls window, with the
// screens separate), so it covers nothing the player needs there - the top
// bar, This shot, the messages, the game screen and the shot's tiles, the
// mode's panel (boxes: each one's { left, right, top, bottom }):
//   the place it asks for (prefer: { left, top }) if that's clear;
//   else the clear place nearest the window's foot, leftmost first - the
//     empty foot of a column, as a card in the corner would be;
//   else null (nowhere clear: left where it is).
//   card: { width, height }; win: { width, height }.
export function freeSpot(card, boxes = [], win = {}, { prefer = null, gap = 8, margin = 12, step = 8 } = {}) {
  const clear = (left, top) => left >= margin && top >= margin && left + card.width <= win.width - margin && top + card.height <= win.height - margin && !overlaps({ left, top, ...card }, boxes, gap);
  if (prefer && clear(prefer.left, prefer.top)) return { left: prefer.left, top: prefer.top };
  for (let top = win.height - margin - card.height; top >= margin; top -= step) {
    for (let left = margin; left + card.width <= win.width - margin; left += step) if (clear(left, top)) return { left, top };
  }
  return null;
}

// The same for a card that can be drawn narrower (sizes: each { width,
// height } it would be, widest first - narrower is taller): the first that
// has a clear place, as { left, top, width }; else null. A small command
// centre's empty column foot is narrower than the card as it comes.
export function fitSpot(sizes = [], boxes = [], win = {}, opts = {}) {
  for (const [i, size] of sizes.entries()) {
    const at = freeSpot(size, boxes, win, i === 0 ? opts : { ...opts, prefer: null });
    if (at) return { ...at, width: size.width };
  }
  return null;
}
