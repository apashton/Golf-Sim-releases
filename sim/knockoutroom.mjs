// Last One Holing's referee (docs/LAST-ONE-HOLING-PLAN.md, *The order to
// build it*): who's in, each player's own clock, the line, who's out and
// what's next. It takes what players do (a hole up, a stroke, a hole
// finished) and the time, and says what changed. In step 1 it runs on your
// own PC; in step 2 the relay runs the same file - so it's pure, and every
// made-up golfer's score and pace comes from the round's seed.
//
// A room: newRoom; then openHole, holeUp, stroke, finished, tick (each takes
// the time now, in seconds) until room.over. view() is what the page draws.

import { KNOCKOUT, aboutGoing, knockedOut, outOfTimeScore, extraHoles, nearestPin, eveningWinners, minutesFor, madeUpHole, seededRand, bell, knockoutLists, cleanKnockoutSettings, FIRST, ROLL_IN } from "./knockout.mjs";
import { makeField } from "./season.mjs";
import { courseRating, courseHandicap, strokesByHole } from "./handicap.mjs";
import { clamp } from "./mathutil.mjs";

// A handicap index's strokes on each hole of this card ([{ par, yards, si }]),
// at this share of it (0: none).
export function strokesFor(index, card, share = 1) {
  if (!Number.isFinite(index) || !share || !card.length) return card.map(() => 0);
  const rating = courseRating(card);
  const par = card.reduce((a, h) => a + h.par, 0);
  return strokesByHole(card, courseHandicap(index * share, { rating, par, holes: Math.min(18, card.length) }));
}

// A new room. seed: the round's; settings: as cleanKnockoutSettings keeps
// them; card: the round's holes [{ par, yards, si }], as many as it plays;
// real: the real players [{ id, name, index }] (index: their handicap, or
// null), who take the last made-up golfers' places. The field's made-up
// golfers are season mode's (sim/season.mjs makeField), their handicaps drawn
// round 14, as the plan's figures have them.
export function newRoom({ seed, settings, card, real = [] }) {
  const s = cleanKnockoutSettings(settings);
  const n = Math.max(s.golfers, real.length);
  const rand = seededRand(seed ^ 0x6b6e6f63);
  const names = makeField(seed, "club", n);
  const share = s.handicap.on ? s.handicap.share : 0;
  const field = names.map((g, i) => {
    const index = Math.round(clamp(14 + bell(rand) * 8, 0, 36) * 10) / 10;
    return { id: `m${i}`, name: g.name, real: false, index, slow: Math.exp(0.25 * bell(rand)) };
  });
  // Each real player in a made-up golfer's place, from the end.
  real.forEach((p, k) => {
    field[n - 1 - k] = { id: p.id, name: p.name, real: true, index: Number.isFinite(p.index) ? p.index : null, slow: 1 };
  });
  for (const p of field) Object.assign(p, { give: strokesFor(p.index, card, share), total: 0, out: null, place: null, net: 0, late: false, outHow: null });
  return { seed: seed >>> 0, settings: s, card, n, field, h: 0, hole: null, between: false, over: false, winners: null, evening: null, closedAt: null };
}

// Those still in.
export const alive = (room) => room.field.filter((p) => p.out == null);
const byId = (room, id) => room.field.find((p) => p.id === id);

// The next hole opens for everyone at once. Each made-up golfer's hole is
// worked out now, from the seed: their strokes, and when they'd hole out on
// their own clock (late: they wouldn't).
export function openHole(room, now) {
  if (room.over || room.h >= room.card.length) return [];
  room.h += 1;
  room.between = false;
  const i = room.h - 1;
  const par = room.card[i].par;
  const rand = seededRand((room.seed ^ Math.imul(room.h, 0x9e3779b1)) >>> 0);
  const wait = seededRand((room.seed ^ Math.imul(room.h + 57, 0x2c1b3c6d)) >>> 0);
  const ease = bell(rand) * 0.25;
  const allow = minutesFor(room.settings.clock, i, par, room.h) * 60;
  const at = {};
  for (const p of alive(room)) {
    // (Drawn for everyone, so a made-up golfer's hole doesn't hang on who's real.)
    const plan = madeUpHole(p.index ?? 14, par, rand, { ease, slow: p.slow });
    if (p.real) at[p.id] = { up: null, deadline: null, strokes: 0, hitAt: null, done: false, late: false, gross: null };
    else at[p.id] = madeUpAt(plan, par, now, allow, wait);
  }
  room.hole = { h: room.h, index: i, par, opens: now, allow, at, closed: false };
  return [{ type: "opened", h: room.h }];
}

// A real player's hole is up on their bay: their clock starts now.
export function holeUp(room, id, now) {
  const a = room.hole?.at[id];
  if (!a || a.up != null || room.hole.closed) return [];
  a.up = now;
  a.deadline = now + room.hole.allow;
  return [{ type: "up", id }];
}

// Seconds left on a player's own clock (Infinity: no clock; null: not up).
export function timeLeft(room, id, now) {
  const a = room.hole?.at[id];
  if (!a || a.up == null) return null;
  return Number.isFinite(a.deadline) ? Math.max(0, a.deadline - now) : Infinity;
}

// The hole's own clock: seconds till the last still playing it runs out of
// time (everyone's own clock - each from when their hole was up, the real
// not yet up from when it opened), for those finished or watching to see
// how long the hole has left. Null: no hole open, or no clock on it.
export function holeTimeLeft(room, now) {
  const H = room.hole;
  if (!H || H.closed || !Number.isFinite(H.allow)) return null;
  let end = -Infinity;
  for (const p of alive(room)) {
    const a = H.at[p.id];
    if (!a || a.done || a.late) continue;
    end = Math.max(end, Number.isFinite(a.deadline) ? a.deadline : H.opens + H.allow);
  }
  return end > -Infinity ? Math.max(0, end - now) : 0;
}

// A real player struck: their strokes on the hole so far. A shot struck
// after their own time was up doesn't count.
export function stroke(room, id, strokes, now) {
  const a = room.hole?.at[id];
  if (!a || a.done || a.late || room.hole.closed) return [];
  if (a.up == null) holeUp(room, id, now);
  // (Struck after the buzzer: never counted, nor what it holes.)
  if (now > a.deadline) return (a.hitLate = true), [];
  a.strokes = strokes;
  a.hitAt = now;
  return [{ type: "struck", id }];
}

// A real player's hole finished, in this many strokes (gross). After their
// time's up it still counts if its last stroke was struck in time - a
// buzzer beater, played out wherever it goes (the owner, 19 December 2026:
// "allowed to hit a ball in the last second and the shot plays out").
export function finished(room, id, strokes, now) {
  const a = room.hole?.at[id];
  if (!a || a.done || a.late || room.hole.closed) return [];
  if (now > a.deadline && (a.hitLate || a.hitAt == null || a.hitAt > a.deadline)) return [];
  a.strokes = strokes;
  a.gross = strokes;
  a.done = true;
  a.at = now;
  return [{ type: "finished", id }];
}

// A real player's hole taken off them by the room (sim/knockoutnet.mjs's
// checks, *Scores are taken on trust*: a swing of the wrong kind, two
// strokes too quick, a ball further than any drive): scored as out of time,
// and the why kept to say.
export function refuseHole(room, id, why) {
  const a = room.hole?.at[id];
  if (!a || a.done || a.late || room.hole.closed) return [];
  a.late = true;
  a.refused = String(why ?? "");
  return [{ type: "late", id, refused: a.refused }];
}

// A made-up golfer's strokes so far, by the time: the first `first` seconds
// in, then one each `each` seconds (as sim/knockoutshots.mjs plays them),
// none after their time's up.
function madeUpStrokes(a, opens, now) {
  const t = Math.min(now, a.ends);
  return clamp(Math.floor((t - opens - a.first) / a.each) + 1, 0, a.gross);
}
// When a made-up golfer struck their nth stroke.
const struckAt = (a, opens, n) => opens + a.first + (n - 1) * a.each;

// A made-up golfer's hole as it opens, from their plan: when they first hit
// (wait: their own draw, apart from the plan's, so the plans stay as they
// were), and a stroke each `each` seconds after, all within their time.
function madeUpAt(plan, par, now, allow, wait) {
  const late = plan.secs > allow;
  const gross = par + plan.over;
  const first = Math.min(FIRST.least + wait() * FIRST.more, plan.secs * 0.5);
  // Their last putt struck ROLL_IN before their time's done, so they're
  // finished as it drops.
  const each = gross > 1 ? Math.max(1, (plan.secs - first - ROLL_IN) / (gross - 1)) : plan.secs;
  const holed = first + (gross - 1) * each + ROLL_IN;
  return { up: now, deadline: now + allow, strokes: 0, hitAt: null, done: false, late: false, gross, first, each, ends: now + (late ? allow : holed), plannedLate: late };
}

// The time moves on: made-up golfers hole out (or run out of time) as their
// hole has them, real players out of time are marked, one whose hole hasn't
// come up in KNOCKOUT.load seconds is out of the round, and once everyone
// still in has finished or run out of time the hole closes - its cut made.
// Played with friends (sim/knockoutnet.mjs), the relay's copy is the
// referee: grace - seconds past a real player's time before they're marked
// out of it, for a stroke struck in time that's still on its way; flight -
// seconds after a stroke struck in time before they're marked out of time,
// for the ball to come to rest (a bay's own copy waits while it flies:
// course/knockout.js); mirror -
// a bay's own copy, moving its made-up golfers on between what the relay
// says, never marking anyone real nor closing the hole (the relay does).
export function tick(room, now, K = KNOCKOUT, { mirror = false, grace = 0, flight = 0 } = {}) {
  const H = room.hole;
  if (!H || H.closed || room.over) return [];
  if (H.pin) return tickPin(room, now, K, { mirror, grace: Math.max(grace, flight) });
  const out = [];
  for (const p of alive(room)) {
    const a = H.at[p.id];
    if (a.done || a.late) continue;
    if (mirror && p.real) continue;
    if (!p.real) {
      const s = madeUpStrokes(a, H.opens, now);
      if (s > a.strokes) (a.strokes = s), (a.hitAt = struckAt(a, H.opens, s));
      if (now >= a.ends) {
        if (a.plannedLate) a.late = true;
        else a.done = true;
        out.push({ type: a.late ? "late" : "finished", id: p.id });
      }
    } else if (a.up == null) {
      if (now >= H.opens + K.load) (a.late = true), (a.noLoad = true), out.push({ type: "late", id: p.id, load: true });
    } else if (now >= Math.max(a.deadline + grace, a.hitAt != null && a.hitAt <= a.deadline ? a.hitAt + flight : -Infinity)) (a.late = true), out.push({ type: "late", id: p.id });
  }
  if (mirror) return out;
  if (inHole(room).every((p) => H.at[p.id].done || H.at[p.id].late)) out.push(...(H.extra ? closeExtra(room, now, K) : closeHole(room, now, K)));
  return out;
}
// Those playing the open hole: everyone still in, or in a sudden death those level.
const inHole = (room) => alive(room).filter((p) => room.hole?.at[p.id]);

// The hole closes: those out of time scored one worse than the worst who
// finished, everyone's round moved on, and the cut made (the last hole: the
// lowest score wins). Places for those going: from the bottom of those left.
function closeHole(room, now, K) {
  const H = room.hole;
  H.closed = true;
  room.between = true;
  room.closedAt = now;
  const left = alive(room);
  for (const p of left) {
    const a = H.at[p.id];
    p.late = a.late;
    p.outHow = a.noLoad ? "load" : a.refused ? "refused" : a.late ? "time" : null;
    p.net = a.late ? null : a.gross - H.par - (p.give[H.index] ?? 0);
    p.taken = takenOver(a);
  }
  const worst = outOfTimeScore(left.filter((p) => !p.late).map((p) => p.net));
  for (const p of left) {
    if (p.late) p.net = worst;
    p.total += p.net;
  }
  const last = room.h >= room.card.length;
  let going;
  if (last) {
    const best = Math.min(...left.map((p) => p.net));
    going = left.filter((p) => p.net !== best);
  } else going = knockedOut(left, room.h, room.n, room.card.length, K);
  // (Out on the last tie-break, level but slowest over the hole: said so.)
  for (const id of going.onPace ?? []) left.find((p) => p.id === id).outHow = "pace";
  placeOut(left, going, room.h);
  const stay = left.filter((p) => p.out == null);
  if (last) startSudden(room, stay, K);
  return [{ type: "closed", h: room.h, out: going.map((p) => p.id), left: stay.length, over: room.over }];
}

// How long a golfer took over the hole, seconds: from their hole being up
// to their finishing it (a made-up golfer's, as their last putt drops). Null
// for anyone not finished in time.
const takenOver = (a) => (a.done && !a.late && a.up != null ? (a.at ?? a.ends) - a.up : null);

// Those going go: places from the bottom of those that were left, best of
// them first, level on the hole and the round sharing one.
function placeOut(left, going, h) {
  const order = [...going].sort((a, b) => a.net - b.net || a.total - b.total);
  const top = left.length - going.length + 1;
  order.forEach((p, k) => {
    const prev = order[k - 1];
    p.out = h;
    p.place = prev && prev.net === p.net && prev.total === p.total ? prev.place : top + k;
  });
}

// The round's won (by those given: none, nobody won - nearest the pin from
// 25 yards with nobody on), and the evening's winner.
function settle(room, won) {
  room.over = true;
  room.sudden = room.sudden && { ...room.sudden, stage: "over" };
  for (const p of won) p.place = 1;
  // Those level who didn't win it: second, level.
  for (const p of alive(room)) if (!won.includes(p)) (p.place = won.length + 1), (p.out = room.h);
  room.winners = won.map((p) => p.id);
  room.evening = eveningWinners(room.field.map((p) => ({ who: p.id, real: p.real, out: p.out, net: p.net, total: p.total })));
}

// ---- Sudden death --------------------------------------------------------------
//
// Level on the last hole: one extra hole drawn from the round's (lowest
// score wins, handicap strokes as the card gives them), then nearest the pin
// on a par 3 drawn with it - one tee shot each, a ball on the green beating
// any off it; nobody on, again from half as far, down to 25 yards; nobody on
// from there, no winner. Both holes come from the round's seed.
// room.sudden: { stage: "extra" | "pin" | "over", extra (the extra hole's
// index on the card), pin (the par 3's, or null), yards (nearest the pin's,
// this go), goes }.

function startSudden(room, stay, K) {
  if (stay.length <= 1) return settle(room, stay);
  const drawn = extraHoles(room.card.map((h) => h.par), seededRand((room.seed ^ 0x5d5d5d5d) >>> 0), K);
  room.sudden = { stage: "extra", extra: drawn.holes[0] ?? room.card.length - 1, pin: drawn.pin, yards: null, goes: 0 };
  room.between = true;
  // Nobody real in it: settled there and then.
  if (!stay.some((p) => p.real)) playSudden(room, K);
}

// The extra hole opens for those level.
export function openExtra(room, now) {
  const S = room.sudden;
  if (room.over || S?.stage !== "extra") return [];
  const i = S.extra;
  const par = room.card[i].par;
  const rand = seededRand((room.seed ^ 0x3c3c3c3c) >>> 0);
  const wait = seededRand((room.seed ^ 0x6a09e667) >>> 0);
  const ease = bell(rand) * 0.25;
  const allow = minutesFor(room.settings.clock, i, par, room.card.length + 1) * 60;
  const at = {};
  for (const p of alive(room)) {
    const plan = madeUpHole(p.index ?? 14, par, rand, { ease, slow: p.slow });
    if (p.real) at[p.id] = { up: null, deadline: null, strokes: 0, hitAt: null, done: false, late: false, gross: null };
    else at[p.id] = madeUpAt(plan, par, now, allow, wait);
  }
  room.between = false;
  room.hole = { h: room.h, index: i, par, opens: now, allow, at, closed: false, extra: true };
  return [{ type: "opened", h: room.h, extra: i }];
}

function closeExtra(room, now, K) {
  const H = room.hole;
  H.closed = true;
  room.between = true;
  const left = inHole(room);
  for (const p of left) {
    const a = H.at[p.id];
    p.late = a.late;
    p.net = a.late ? null : a.gross - H.par - (p.give[H.index] ?? 0);
    p.taken = takenOver(a);
  }
  const worst = outOfTimeScore(left.filter((p) => !p.late).map((p) => p.net));
  for (const p of left) if (p.late) p.net = worst;
  const best = Math.min(...left.map((p) => p.net));
  const won = left.filter((p) => p.net === best);
  for (const p of left) if (!won.includes(p)) (p.out = room.h), (p.place = 2);
  if (won.length === 1) settle(room, won);
  else if (room.sudden.pin == null) {
    // No par 3 on the card: another extra hole, drawn from the seed.
    const S = room.sudden;
    S.extras = (S.extras ?? 1) + 1;
    const r = seededRand((room.seed ^ Math.imul(S.extras, 0x165667b1)) >>> 0);
    S.extra = (S.extra + 1 + Math.floor(r() * (room.card.length - 1))) % room.card.length;
  } else {
    room.sudden.stage = "pin";
    room.sudden.goes = 0;
  }
  return [{ type: "closed", h: room.h, extra: true, out: left.filter((p) => !won.includes(p)).map((p) => p.id), left: won.length, over: room.over }];
}

// A made-up golfer's tee shot at nearest the pin from this many yards: { on,
// far (metres from the hole) }. Nearer and better, more often on.
export function madeUpPin(hcp, yards, rand) {
  const on = rand() < clamp(0.97 - ((Math.max(0, yards - 25) / 230) * (0.55 + (hcp ?? 14) / 30)), 0.05, 0.97);
  return { on, far: on ? 0.3 + Math.abs(bell(rand)) * (1.5 + yards * 0.035) : 99 };
}

// Nearest the pin's next go opens, from this many yards (the par 3's own
// length the first time): a minute for the one shot.
export function openPin(room, now, yards) {
  const S = room.sudden;
  if (room.over || S?.stage !== "pin") return [];
  S.yards = S.goes ? S.yards : (yards ?? room.card[S.pin]?.yards ?? 170);
  S.goes += 1;
  const rand = seededRand((room.seed ^ Math.imul(S.goes, 0x27d4eb2f)) >>> 0);
  const at = {};
  for (const p of alive(room)) {
    const shot = madeUpPin(p.index, S.yards, rand);
    at[p.id] = p.real ? { up: null, deadline: null, done: false, late: false, shot: null } : { up: now, deadline: now + 60, done: false, late: false, shot, ends: now + 8 + rand() * 30 };
  }
  room.between = false;
  room.hole = { h: room.h, index: S.pin, par: 3, opens: now, allow: 60, at, closed: false, pin: true, yards: S.yards };
  return [{ type: "opened", h: room.h, pin: S.pin, yards: S.yards }];
}

// A real player's tee shot at nearest the pin has come to rest: { on (the
// green, not the fringe), far (metres from the hole) }.
export function pinShot(room, id, shot, now) {
  const a = room.hole?.pin ? room.hole.at[id] : null;
  if (!a || a.done || a.late || room.hole.closed || now > a.deadline) return [];
  a.shot = { on: !!shot.on, far: Number.isFinite(shot.far) ? shot.far : 99 };
  a.done = true;
  return [{ type: "finished", id }];
}

function tickPin(room, now, K, { mirror = false, grace = 0 } = {}) {
  const H = room.hole;
  const out = [];
  for (const p of inHole(room)) {
    const a = H.at[p.id];
    if (a.done || a.late || (mirror && p.real)) continue;
    if (!p.real && now >= a.ends) (a.done = true), out.push({ type: "finished", id: p.id });
    else if (p.real && a.up == null && now >= H.opens + K.load) (a.late = true), out.push({ type: "late", id: p.id, load: true });
    else if (p.real && a.up != null && now >= a.deadline + grace) (a.late = true), out.push({ type: "late", id: p.id });
  }
  if (mirror) return out;
  if (inHole(room).every((p) => H.at[p.id].done || H.at[p.id].late)) out.push(...closePin(room, K));
  return out;
}

function closePin(room, K) {
  const H = room.hole;
  H.closed = true;
  room.between = true;
  const left = inHole(room);
  const res = nearestPin(left.map((p) => ({ who: p, on: !!H.at[p.id].shot?.on, far: H.at[p.id].shot?.far ?? 99 })), H.yards, K);
  if (res.won) settle(room, [res.won]);
  else if (res.next == null) settle(room, []);
  else room.sudden.yards = res.next;
  return [{ type: "closed", h: room.h, pin: true, won: res.won?.id ?? null, next: res.next ?? null, over: room.over }];
}

// A sudden death with nobody real in it, or left by them: played out at once.
export function playSudden(room, K = KNOCKOUT) {
  for (let guard = 0; guard < 12 && !room.over && room.sudden; guard++) {
    if (room.hole && !room.hole.closed) {
      for (const p of inHole(room)) {
        const a = room.hole.at[p.id];
        if (a.done || a.late) continue;
        if (p.real || a.plannedLate) a.late = true;
        else a.done = true;
      }
      if (room.hole.pin) closePin(room, K);
      else if (room.hole.extra) closeExtra(room, 0, K);
      continue;
    }
    if (room.sudden.stage === "extra") openExtra(room, 0);
    else if (room.sudden.stage === "pin") openPin(room, 0);
  }
  // Still level after all that (made-up golfers only, by a long chance): they share it.
  if (!room.over && room.sudden) settle(room, inHole(room).length ? inHole(room) : alive(room));
  return room;
}

// The rest of the round played by the made-up golfers at once, as their
// holes would have gone (anyone real still in counts as not up in time).
export function playOut(room, K = KNOCKOUT) {
  if (room.hole && !room.hole.closed) {
    for (const p of alive(room)) {
      const a = room.hole.at[p.id];
      if (a.done || a.late) continue;
      if (p.real) a.late = true;
      else if (a.plannedLate) a.late = true;
      else a.done = true;
    }
    if (room.hole.pin || room.hole.extra) playSudden(room, K);
    else closeHole(room, 0, K);
  }
  if (room.sudden && !room.over) playSudden(room, K);
  while (!room.over && room.h < room.card.length) {
    openHole(room, 0);
    for (const p of alive(room)) {
      const a = room.hole.at[p.id];
      if (p.real) (a.late = true), (a.noLoad = true);
      else if (a.plannedLate) a.late = true;
      else a.done = true;
    }
    closeHole(room, 0, K);
  }
  return room;
}

// Whether anybody real is still in (once nobody is, the page can play the
// rest out at once, or watch it, or skip to the last hole).
export const realLeft = (room) => alive(room).some((p) => p.real);

// Every hole but the last played out at once (Skip to the last hole, once
// nobody real is in): the next hole opened is the last.
export function skipToLast(room, K = KNOCKOUT) {
  while (!room.over && room.h < room.card.length - 1) {
    openHole(room, 0);
    for (const p of alive(room)) {
      const a = room.hole.at[p.id];
      if (p.real) (a.late = true), (a.noLoad = true);
      else if (a.plannedLate) a.late = true;
      else a.done = true;
    }
    closeHole(room, 0, K);
  }
  return room;
}

// Who's watching whom (the owner, 19 December 2026: "the people being
// watched should know that and how many people currently viewing them"):
// a watcher (anyone, in the round or out of it) watches one player, or
// nobody (target null).
export function watch(room, watcher, target) {
  room.watch ??= {};
  if (target == null || !byId(room, target)) delete room.watch[watcher];
  else room.watch[watcher] = target;
  return [{ type: "watch", watcher, target: room.watch[watcher] ?? null }];
}
// How many are watching this player now.
export const watchersOf = (room, id) => Object.values(room.watch ?? {}).filter((t) => t === id).length;

// What the page draws: the hole's two lists (sim/knockout.mjs knockoutLists)
// from those still in, and the clock. me: your id.
export function view(room, me, now, K = KNOCKOUT) {
  const H = room.hole;
  if (!H) return null;
  // (Closed, the round's already moved on: the hole's own score taken back off.)
  const before = (p) => (H.closed ? p.total - p.net : p.total);
  // (Sudden death: only those in it. Nearest the pin: each shot's distance
  // as its score, any ball on the green beating one off it.)
  const sudden = !!(H.extra || H.pin);
  const rows = room.field
    .filter((p) => (sudden ? !!H.at[p.id] : p.out == null || p.out === room.h))
    .map((p) => {
      const a = H.at[p.id] ?? {};
      const net = !a.done ? null : H.pin ? (a.shot?.on ? a.shot.far : 1000) : a.gross - H.par - (p.give[H.index] ?? 0);
      return { id: p.id, name: p.name, real: p.real, watched: watchersOf(room, p.id), strokes: a.strokes ?? 0, hitAt: a.hitAt, done: !!(a.done || a.late), late: !!a.late, taken: H.pin ? null : takenOver(a), net, gross: a.done && !a.late ? a.gross : null, given: p.give[H.index] ?? 0, total: H.pin ? 0 : before(p), pin: H.pin ? a.shot ?? null : undefined };
    });
  // Out of time: one worse than the worst who's finished so far.
  const late = H.pin ? 1000 : outOfTimeScore(rows.filter((r) => r.done && !r.late).map((r) => r.net));
  for (const r of rows) {
    if (r.late) r.net = late;
    if (r.done) r.total += r.net;
  }
  const lists = knockoutLists(rows, me, room.h, room.n, room.card.length, K);
  if (sudden) lists.zone = new Set();
  return { h: room.h, sudden: sudden ? { pin: !!H.pin, index: H.index, yards: H.yards ?? null } : null, watchers: watchersOf(room, me), left: rows.length, about: aboutGoing(rows.length, room.h, room.n, room.card.length, K), ...lists, timeLeft: timeLeft(room, me, now), closed: H.closed };
}

// Where a player finished: { place, of, out (the hole), how ("time", "load"
// or null) }.
export function placeOf(room, id) {
  const p = byId(room, id);
  return p ? { place: p.place, of: room.n, out: p.out, how: p.outHow, won: room.winners?.includes(id) ?? false } : null;
}
