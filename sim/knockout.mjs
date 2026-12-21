// Last One Holing: a knockout round (docs/LAST-ONE-HOLING-PLAN.md). Everyone
// plays the hole at once, each their own ball, and the worst scores on it go
// out - every hole from the 1st, each on its own score, net of handicap
// strokes - until two or three are left for the last hole.
//
// The owner, 17 December 2026: "a royal rumble type format, 100 max
// entrants, but people get knocked out, so that by hole 18 theres only
// two/three people left and a winner is defined"; and 18 December: "if you
// have a bad hole, you are out, simple, if you have a bad hole but more
// people have a worse hole, you might scrape through".
//
// The rule and its numbers, the clock and the settings, the made-up golfers'
// holes and the two lists on screen. Pure: the referee that runs a round is
// sim/knockoutroom.mjs, and tools/knockoutsim.mjs is where the plan's figures
// come from.

import { clamp, mulberry32 } from "./mathutil.mjs";

export { mulberry32 as seededRand };

// The rule's own numbers. Each is a number the code reads, so any of them can
// become a setting if people ask (the plan's *The settings*).
//   aim        the share of the field each hole goes for
//   most       no hole takes more of the field than this (half as much again
//              as it needs, when the field's well behind)
//   lead       nor leaves fewer than an even pace to `finalists` would this many holes on
//   countback  this few left: the round so far splits a tie on the hole
//   finalists  down to this many, nobody else goes until the last hole
//   fewest     no cut leaves fewer than this
//   extra      sudden death: this many extra holes, then nearest the pin on a par 3
//   shortest   nearest the pin: nobody on the green, they go again from half as
//              far, down to this many yards; nobody on from there, no winner
//   load       a hole not up on a bay this many seconds after it opened: that
//              player's out of the round
//   gimme      putts given inside this many feet, for everyone
//   between    seconds between one hole closing and the next opening
//   paceGap    the last tie-break: with the field behind pace, a tie on the
//              cut line split by who took longest over the hole - only
//              where this many seconds part those going from those staying
export const KNOCKOUT = { aim: 0.1, most: 1 / 3, lead: 2, countback: 12, finalists: 3, fewest: 2, extra: 1, shortest: 25, load: 120, gimme: 3, between: 30, paceGap: 20 };

// The first shot of a hole: nobody's away the moment it opens - each golfer
// looks the hole over first, hitting from `least` seconds in, up to `more`
// later (the owner, 19 December 2026: "everybody literally hits the ball
// ... at exactly the same time ... the earliest shot should be like 10
// seconds or so").
export const FIRST = { least: 10, more: 15 };
// The last putt drops within this many seconds of being struck - the moment
// the referee counts them finished (sim/knockoutroom.mjs), so a ball seen
// to drop is a golfer finished (the owner, 19 December: "I actually saw a
// ball drop before me, but I was still somehow the first one to finish").
export const ROLL_IN = 4;
// An even pace from n starters to the finalists on the last tee: left after hole h.
export const evenPace = (n, h, holes, K = KNOCKOUT) => Math.max(K.finalists, K.finalists * Math.pow(n / K.finalists, 1 - Math.min(1, h / (holes - 1))));

// Who goes after hole h (1 the first), each hole on its own score. field:
// those left, each { net (the hole, to par), total (the round, to par) }; n:
// how many started. Returns those going, worst first.
export function knockedOut(field, h, n, holes, K = KNOCKOUT) {
  if (field.length <= K.finalists) return [];
  // What each hole left has to take to get there: past twice the aim, that's the aim.
  const need = 1 - Math.pow(K.finalists / field.length, 1 / (holes - h));
  const want = Math.max(1, field.length * Math.max(K.aim, need > 2 * K.aim ? need : 0));
  const worst = field.length <= K.countback ? (a, b) => b.net - a.net || b.total - a.total : (a, b) => b.net - a.net;
  const order = [...field].sort(worst);
  // The cuts the ties allow, smallest first; the two either side of what's wanted.
  const cuts = [];
  for (let i = 1; i < order.length; i++) if (worst(order[i - 1], order[i]) !== 0 && order.length - i >= K.fewest) cuts.push(i);
  const more = cuts.find((i) => i >= want - 1e-9);
  const fewer = [...cuts].reverse().find((i) => i < want - 1e-9) ?? 0;
  const ok = more != null && more <= Math.max(1, Math.max(K.most, 1.5 * need) * field.length) && field.length - more >= Math.floor(evenPace(n, h + K.lead, holes, K));
  const cut = order.slice(0, ok ? more : fewer);
  if (ok) return cut;
  // The last tie-break, used only when it's needed (the owner, 20 December
  // 2026: "it should be the last to use if needed. So if we're really
  // struggling to get the numbers down, then we do kick some people out for
  // being the slowest to finish. But that needs to be sensible"): the ties
  // left more in than the round's pace wants after this hole, so of those
  // level on the line, the slowest over the hole (taken: seconds from their
  // hole being up to finishing) go - only while the field's more than
  // K.lead holes behind an even pace, only as many as bring it back to
  // that, and only where K.paceGap seconds part them from the next. Marked
  // onPace (their ids).
  const stay = field.length - cut.length;
  const pace = Math.ceil(evenPace(n, h - K.lead, holes, K));
  if (!(K.paceGap > 0) || stay <= pace) return cut;
  const at = cut.length;
  const tie = order.slice(at).filter((p) => worst(order[at], p) === 0);
  const room = Math.min(Math.ceil(want - at), stay - pace, tie.length - 1, field.length - at - K.fewest);
  const slow = tie.filter((p) => Number.isFinite(p.taken)).sort((a, b) => b.taken - a.taken);
  for (let k = Math.min(room, slow.length - 1); k >= 1; k--) {
    if (slow[k - 1].taken - slow[k].taken < K.paceGap) continue;
    const going = slow.slice(0, k);
    return Object.assign([...cut, ...going], { onPace: going.map((p) => p.id) });
  }
  return cut;
}

// About how many a hole takes with this many left (for "about 5 go here"):
// what it aims for, before the ties have their say. None down to three; the
// last hole, all but its winner.
export function aboutGoing(left, h, n, holes, K = KNOCKOUT) {
  if (h >= holes) return Math.max(0, left - 1);
  if (left <= K.finalists) return 0;
  const need = 1 - Math.pow(K.finalists / left, 1 / (holes - h));
  return Math.min(left - K.fewest, Math.max(1, Math.round(left * Math.max(K.aim, need > 2 * K.aim ? need : 0))));
}

// What a hole not finished in time scores: one worse than the worst of those
// who finished it (nets: theirs, to par). So everyone out of time is level,
// and behind everyone who wasn't.
export const outOfTimeScore = (nets) => (nets.length ? Math.max(...nets) + 1 : 3);

// The evening's winner: the best of the real players (a made-up golfer can win
// the round, never the evening). Whoever went out last; on the same hole, the
// better score on it, then the better round so far; level on that, they share
// it. players: each { who, real, out (the hole they went out on; null, they
// won the round), net (on that hole), total }. Returns their whos.
export function eveningWinners(players) {
  const worse = (a, b) => (b.out ?? 99) - (a.out ?? 99) || a.net - b.net || a.total - b.total;
  const real = players.filter((p) => p.real).sort(worse);
  return real.filter((p) => worse(real[0], p) === 0).map((p) => p.who);
}

// The extra holes, drawn from the round's own (pars: their pars): { pin: the
// par 3 for nearest the pin, holes: the ones before it }, none twice. No
// par 3 on the card: pin null, and they play on until it's won.
export function extraHoles(pars, rand, K = KNOCKOUT) {
  const draw = (list) => list.splice(Math.floor(rand() * list.length), 1)[0];
  const left = pars.map((_, i) => i);
  const threes = left.filter((i) => pars[i] === 3);
  const pin = threes.length ? draw(threes) : null;
  if (pin != null) left.splice(left.indexOf(pin), 1);
  return { pin, holes: Array.from({ length: Math.min(K.extra, left.length) }, () => draw(left)) };
}

// The next tee after nobody finds the green from this many yards: half as
// far, or the shortest once half is nearer to that than to twice it. Null:
// that was the shortest.
export function nextTee(yards, K = KNOCKOUT) {
  if (yards <= K.shortest) return null;
  return yards / 2 < K.shortest * 1.5 ? K.shortest : yards / 2;
}

// Nearest the pin, once they've all hit from this many yards. shots: each {
// who, on (the green), far (from the hole) }, a shot not hit in time { who, on:
// false }. Returns { won } (who), or { next }: the yards to go again from -
// null when nobody's won and that's the end of it.
export function nearestPin(shots, yards, K = KNOCKOUT) {
  const on = shots.filter((s) => s.on);
  if (!on.length) return { next: nextTee(yards, K) };
  const best = Math.min(...on.map((s) => s.far));
  const won = on.filter((s) => s.far === best);
  return won.length === 1 ? { won: won[0].who } : { next: yards };
}

// ---- The clock ----------------------------------------------------------------

// The clock as the tool has it: { par: minutes for a par 3, 4 and 5 (or one
// number for every hole), more: this share of it added each hole after the
// 1st, top: up to this many times it }. Minutes for the nth hole played (1
// the first).
export const CLOCK = { par: [2, 3, 4], more: 0.1, top: 1.25 };
export const minutes = (clock, par, nth = 1) => (typeof clock.par === "number" ? clock.par : clock.par[clamp(par, 3, 5) - 3]) * Math.min(clock.top ?? Infinity, 1 + (clock.more ?? 0) * (nth - 1));

// The settings' clock (KNOCKOUT_SETTINGS.clock): { way: "par" | "same" |
// "off", par: [3, 4, 5's minutes], same, more, top, hole: { index: minutes } }.
// Minutes for hole `hole` (its index on the card) of par `par`, the nth
// played (sudden death counted on): a hole given its own time keeps it;
// Infinity with no clock. Every reader asks this.
export function minutesFor(clock, hole, par, nth = 1) {
  if (!clock || clock.way === "off") return Infinity;
  const own = clock.hole?.[hole];
  if (Number.isFinite(own)) return own;
  return minutes({ par: clock.way === "same" ? clock.same : clock.par, more: clock.more, top: clock.top }, par, nth);
}

// ---- The settings -------------------------------------------------------------

// Five to start with (the plan's *The settings*), the last ones used
// remembered. who: "all" (everyone together), "monitor" (launch monitors
// only) or "swing" (mouse, finger and controller only).
export const GOLFERS_RANGE = [8, 100];
export const KNOCKOUT_SETTINGS = {
  golfers: 30,
  holes: 9,
  who: "all",
  handicap: { on: true, share: 1 },
  clock: { way: "par", par: [2, 3, 4], same: 3, more: 0.1, top: 1.25, hole: {} },
};
export const WHO = { all: "Everyone together", monitor: "Launch monitors only", swing: "Mouse, finger and controller only" };
export const CLOCK_WAYS = { par: "By par", same: "Same every hole", off: "No clock" };
// The holes a field of this size starts on: 9 up to 30 golfers, 18 above.
export const holesFor = (golfers) => (golfers > 30 ? 18 : 9);
const halves = (v, lo, hi, d) => (Number.isFinite(Number(v)) ? clamp(Math.round(Number(v) * 2) / 2, lo, hi) : d);

// Settings as kept or given, made sound: every field there, each in range.
export function cleanKnockoutSettings(s) {
  const d = KNOCKOUT_SETTINGS;
  const golfers = Number.isFinite(Number(s?.golfers)) ? clamp(Math.round(Number(s.golfers)), ...GOLFERS_RANGE) : d.golfers;
  const holes = s?.holes === 18 || s?.holes === 9 ? s.holes : holesFor(golfers);
  const who = Object.hasOwn(WHO, s?.who) ? s.who : d.who;
  const share = Number.isFinite(Number(s?.handicap?.share)) ? clamp(Math.round(Number(s.handicap.share) * 20) / 20, 0.5, 1) : 1;
  const c = s?.clock ?? {};
  const par = [0, 1, 2].map((i) => halves(c.par?.[i], 1, 10, d.clock.par[i]));
  const hole = {};
  for (const [k, v] of Object.entries(c.hole ?? {})) if (/^\d+$/.test(k) && Number.isFinite(Number(v))) hole[k] = halves(v, 1, 10, 3);
  const more = Number.isFinite(Number(c.more)) ? clamp(Math.round(Number(c.more) * 20) / 20, 0, 0.2) : d.clock.more;
  return {
    golfers,
    holes,
    who,
    handicap: { on: s?.handicap?.on !== false, share },
    clock: { way: Object.hasOwn(CLOCK_WAYS, c.way) ? c.way : d.clock.way, par, same: halves(c.same, 1, 10, d.clock.same), more, top: d.clock.top, hole },
  };
}

// All holes' times moved together by half a minute a press (step: +1 or
// -1), holes with their own time included.
export function moveAllTimes(s, step) {
  const c = s.clock;
  const by = (v) => halves(v + step / 2, 1, 10, v);
  const hole = Object.fromEntries(Object.entries(c.hole).map(([k, v]) => [k, by(v)]));
  return cleanKnockoutSettings({ ...s, clock: { ...c, par: c.par.map(by), same: by(c.same), hole } });
}

// The settings in a line, for the lobby and the panel.
export function settingsWords(s) {
  const c = s.clock;
  const clock =
    c.way === "off" ? "no clock" : c.way === "same" ? `${c.same} min a hole` : `${c.par.join(", ")} min by par`;
  const more = c.way !== "off" && c.more > 0 ? `, ${Math.round(c.more * 100)}% more each hole` : "";
  const hcp = s.handicap.on ? (s.handicap.share === 1 ? "handicaps on" : `${Math.round(s.handicap.share * 100)}% handicaps`) : "no handicaps";
  return `${s.golfers} golfers, ${s.holes} holes, ${hcp}, ${clock}${more}`;
}

// ---- The made-up golfers' holes ------------------------------------------------

// Everything a round's made-up golfers do comes from the round's seed
// (mathutil.mjs mulberry32), so every PC makes the same round.
export const bell = (r) => Math.sqrt(-2 * Math.log(r() || 1e-9)) * Math.cos(2 * Math.PI * r());

// A made-up golfer's pace with the clock running: seconds a stroke, all in.
// A guess (the plan's *The clock*: the owner's 31 unhurried, 6 or 7 of them
// the ball in the air), put right from what real rounds record.
export const PACE = 26;

// A made-up golfer's hole: { over (strokes over par, gross), secs (to hole
// out) }. As sim/season.mjs simRound scores one, with how the hole's playing
// for everyone (ease, a share of a stroke) on top; their time from their
// strokes at their own pace (slow: theirs against everyone's).
export function madeUpHole(hcp, par, rand, { ease = 0, slow = 1, pace = PACE } = {}) {
  const over = clamp(Math.round(((0.9 * hcp + 1.2) / 18) * (par === 5 ? 1.15 : par === 3 ? 0.85 : 1) + ease + bell(rand) * 0.78), -2, 4);
  return { over, secs: (par + over) * pace * slow * Math.exp(0.2 * bell(rand)) };
}

// ---- What's on screen ----------------------------------------------------------

// The two lists (the plan's *On the screen*): who's still playing the hole,
// and who's finished it, with the elimination zone. field: those left at the
// start of the hole, each { id, name, real, strokes (on the hole so far),
// hitAt (when they last struck), done (finished), late (out of time), net,
// total }; me: your id (null: watching); h, n, holes as knockedOut has them.
// Returns { playing: [...] (you first, then the latest to hit), finished:
// [...] (best first, the zone's names last), zone: the ids out as it stands,
// going: how many that is }.
export function knockoutLists(field, me, h, n, holes, K = KNOCKOUT) {
  const playing = field.filter((p) => !p.done).sort((a, b) => (b.id === me) - (a.id === me) || (b.hitAt ?? -1) - (a.hitAt ?? -1));
  const finished = field.filter((p) => p.done);
  // The same rule, run on those who've finished so far: it grows as the names
  // build up, and at the end it is the cut. A name out of time is in it
  // whatever. (The last hole cuts nobody: its zone is everyone but the best.)
  const last = h >= holes;
  const nets = finished.filter((p) => !p.late).map((p) => p.net);
  const zone = new Set(finished.filter((p) => p.late).map((p) => p.id));
  const onPace = new Set();
  if (last) {
    const best = nets.length ? Math.min(...nets) : null;
    for (const p of finished) if (p.late || p.net !== best) zone.add(p.id);
  } else {
    // (Ties are split on the round so far only once 12 or fewer are left in
    // the hole - everyone playing it, not those finished so far: with 30
    // playing and 9 in, a par is never out while other pars stay.)
    const countback = field.length <= K.countback ? Infinity : -1;
    const going = knockedOut(finished, h, n, holes, { ...K, lead: 99, countback });
    for (const p of going) zone.add(p.id);
    for (const id of going.onPace ?? []) onPace.add(id);
  }
  finished.sort((a, b) => zone.has(a.id) - zone.has(b.id) || a.net - b.net || a.total - b.total);
  // Level on the hole with someone staying, yet going: split on the round so
  // far (the countback) - said with the zone, so it's clear why.
  const safeNets = new Set(finished.filter((p) => !zone.has(p.id)).map((p) => p.net));
  const countedBack = !onPace.size && finished.some((p) => zone.has(p.id) && !p.late && safeNets.has(p.net));
  return { playing, finished, zone, going: zone.size, countedBack, onPace };
}

// A place as it's said: 1st, 2nd, 17th.
export function ordinal(n) {
  const t = n % 100;
  const s = t >= 11 && t <= 13 ? "th" : ["th", "st", "nd", "rd"][n % 10] ?? "th";
  return `${n}${s}`;
}

// A score on a hole, to par, as it's said: E, +1, -1.
export const toParWords = (n) => (n === 0 ? "E" : n > 0 ? `+${n}` : `${n}`);
