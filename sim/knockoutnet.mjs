// Last One Holing with friends (docs/LAST-ONE-HOLING-PLAN.md, step 2): the
// room on the relay is the referee (relay/knockout.mjs runs
// sim/knockoutroom.mjs), and every bay keeps a copy of it - a mirror - that
// it draws the lists, the clock and the crowd from. Nobody's PC carries the
// round, so nobody leaving ends it.
//
// What the room does to its referee it writes down as ops, in order, each
// with the room's time (seconds from the round's start), and sends them to
// every bay in batches. A bay plays the same ops into its mirror with
// applyOp - the relay does too, so the two can't drift: the referee is
// pure, the made-up golfers come from the round's seed, and the ops are
// everything else. Between batches a bay moves its made-up golfers on
// itself (tick's mirror), never anyone real, and never closes a hole.
//
// Ops, each { op, t, ... }:
//   open, extra, pin (yards)  the next hole, sudden death's extra hole, nearest the pin
//   up (id)                   a player's hole is up on their bay: their clock starts
//   stroke (id, n)            their strokes on the hole so far
//   done (id, n)              holed out, in n
//   rest (id, on, far)        nearest the pin's tee shot at rest
//   watch (id, target)        who they're watching (null: nobody)
//   refuse (id, why)          the room took their hole off them (*Scores are taken on trust*)
//   tick                      the room's clock: real players out of time, holes closing
//   last                      every hole but the last played out (nobody real left)
//
// Also here, as both sides need them: the checks the room makes, a round's
// card, and a friend's shot as the crowd draws it. Pure; the relay's copy is
// relay/game/knockoutnet.mjs (node tools/relaygame.mjs).

import { KNOCKOUT, WHO, cleanKnockoutSettings } from "./knockout.mjs";
import { openHole, holeUp, stroke, finished, tick, openExtra, openPin, pinShot, watch, refuseHole, skipToLast } from "./knockoutroom.mjs";

// The room's numbers.
//   grace    seconds past a player's own time before the room marks them out
//            of it: a stroke struck in time can still be on its way
//   flight   a stroke struck in time is waited for this many seconds, to come
//            to rest wherever it goes (a buzzer beater that holes counts)
//   quick    two swings closer than this many seconds: refused (the owner's
//            quickest two in 233 strokes were 14 apart)
//   longest  no ball goes further than this, in metres (450 yards)
//   batch    the room's ops go out this often, in ms, while there are any
//   tick     the room's clock runs this often while a hole's open, in ms
//   claim    a stroke's own time, as its bay says, counts this far back at most
export const NET = { grace: 2, flight: 20, quick: 5, longest: 450 * 0.9144, batch: 250, tick: 1000, claim: 2 };

// One op played into a room (the relay's referee or a bay's mirror): what
// the referee said back.
export function applyOp(room, op, K = KNOCKOUT) {
  const t = op?.t;
  if (!Number.isFinite(t)) return [];
  switch (op.op) {
    case "open":
      return openHole(room, t);
    case "extra":
      return openExtra(room, t);
    case "pin":
      return openPin(room, t, op.yards);
    case "up":
      return holeUp(room, op.id, t);
    case "stroke":
      return stroke(room, op.id, op.n, t);
    case "done":
      return finished(room, op.id, op.n, t);
    case "rest":
      return pinShot(room, op.id, { on: !!op.on, far: op.far }, t);
    case "watch":
      return watch(room, op.id, op.target ?? null);
    case "refuse":
      return refuseHole(room, op.id, op.why);
    case "tick":
      return tick(room, t, K, { grace: NET.grace, flight: NET.flight });
    case "last":
      skipToLast(room, K);
      return [{ type: "last" }];
    default:
      return [];
  }
}

// ---- A round's card --------------------------------------------------------------

// The card a knockout plays a course's holes on: [{ par, yards, si }], as
// many as it plays (course: the course as the game loads it, its holes'
// specs cleaned - sim/netgame.mjs cleanHoleSpecs).
export function cardOf(course, holes = 18) {
  return (course?.holes ?? []).slice(0, Math.min(holes, course?.holes?.length ?? 0)).map((h) => ({ par: h.spec?.par ?? h.layout?.par ?? 4, yards: h.spec?.yards ?? 0, si: h.spec?.si }));
}

// A card as a bay sent it, cleaned: null if it isn't one.
export function cleanCard(card) {
  if (!Array.isArray(card) || card.length < 1 || card.length > 18) return null;
  const out = [];
  for (const h of card) {
    const par = Number(h?.par);
    if (!Number.isInteger(par) || par < 3 || par > 6) return null;
    const yards = Number.isFinite(h?.yards) ? Math.max(0, Math.min(900, Math.round(h.yards))) : 0;
    const si = Number.isInteger(h?.si) && h.si >= 1 && h.si <= 18 ? h.si : undefined;
    out.push({ par, yards, si });
  }
  return out;
}

// Whether the course a bay has plays the room's card: the same pars, hole
// for hole. Null if so, else why not.
export function cardRefusal(mine, theirs) {
  if (!mine?.length) return "You don't have that course";
  if (mine.length < theirs.length || theirs.some((h, i) => h.par !== mine[i].par)) return "Your copy of that course isn't the same as the room's - update the game, or ask the room's maker which course it is";
  return null;
}

// ---- What the room turns down ------------------------------------------------------

// How a bay swings: "monitor" (a launch monitor) or "swing" (a mouse, a
// finger or a controller - sim/mouseswing.mjs madeUpSwing).
export const KINDS = ["monitor", "swing"];

// Whether a bay swinging this way can enter a room for `who` (sim/knockout.mjs
// WHO). Null if so, else why not.
export function kindRefusal(who, kind) {
  if (who === "monitor" && kind !== "monitor") return `This room is for ${WHO.monitor.toLowerCase()}`;
  if (who === "swing" && kind !== "swing") return `This room is for ${WHO.swing.toLowerCase().replace("only", "swings only")}`;
  return null;
}

// A stroke the room won't take, or null. room: the referee; id: whose;
// shot: { swing (a swing, not a penalty), kind, far (metres the ball went) };
// lastSwing: the room time of their last swing on this hole.
export function strokeRefusal(room, id, shot, t, lastSwing = null) {
  if (shot.swing) {
    const kind = kindRefusal(room.settings.who, shot.kind);
    if (kind) return `${kind}: that swing wasn't one`;
    if (Number.isFinite(lastSwing) && t - lastSwing < NET.quick) return "Two strokes inside five seconds";
  }
  if (Number.isFinite(shot.far) && shot.far > NET.longest) return "A ball further than any drive could go";
  const a = room.hole?.at[id];
  if (a && Number.isFinite(shot.n) && shot.n < a.strokes) return "A stroke taken back";
  return null;
}

// A hole's score the room won't take: fewer than the strokes it was sent.
export function doneRefusal(room, id, n) {
  const a = room.hole?.at[id];
  if (!a) return null;
  if (!Number.isInteger(n) || n < 1) return "No score";
  return n < a.strokes ? "A score lower than the strokes struck" : null;
}

// ---- A friend's shot, for the crowd ---------------------------------------------------

// How far a sent flight (sim/netpath.mjs thinPath) went, in metres along the ground.
export function flightFar(f) {
  const p = f?.path;
  if (!Array.isArray(p) || p.length < 2) return 0;
  return Math.hypot(p.at(-1)[0] - p[0][0], p.at(-1)[2] - p[0][2]);
}

// A friend's shot as the crowd draws a made-up golfer's (sim/knockoutshots.mjs):
// { k, from, to, t0, t1, air, apex }. f: its flight ([x, y, z, t] points);
// t0: the room's time it was struck; putt: rolled, not flown.
export function friendShot(f, t0, k, putt = false) {
  const p = f.path;
  const y0 = p[0][1];
  const top = Math.max(...p.map((q) => q[1]));
  return { k, from: [p[0][0], p[0][2]], to: [p.at(-1)[0], p.at(-1)[2]], t0, t1: t0 + Math.max(0.5, p.at(-1)[3] - p[0][3]), air: !putt, apex: putt ? 0 : Math.max(0, top - y0) };
}

// ---- The lobby ------------------------------------------------------------------------

// A player as a bay says it joins: { id, name, index, kind }, cleaned; null
// if it isn't one.
export function cleanEntrant(e) {
  const id = typeof e?.id === "string" && /^[A-Za-z0-9_-]{6,40}$/.test(e.id) ? e.id : null;
  if (!id) return null;
  const name = typeof e.name === "string" ? e.name.trim().slice(0, 20) : "";
  const index = Number.isFinite(e.index) && e.index >= -10 && e.index <= 54 ? Math.round(e.index * 10) / 10 : null;
  return { id, name: name || "Golfer", index, kind: KINDS.includes(e.kind) ? e.kind : "monitor" };
}

// A room's settings as its maker sent them, as the room keeps them.
export const roomSettings = (s) => cleanKnockoutSettings(s);

// ---- A bay's copy ------------------------------------------------------------------------

// A batch from the room ({ at, ops }) put in a bay's log of ops, each in its
// place (one sent again, as to a bay back after a drop, lands where it was).
export function takeOps(log, msg) {
  if (!Number.isInteger(msg?.at) || !Array.isArray(msg.ops) || msg.at < 0) return log;
  msg.ops.forEach((op, i) => (log[msg.at + i] = op));
  return log;
}

// The ops not yet played into a bay's copy, played in order (stopping at
// a gap, till what's missing comes): what the referee said, and how many
// of the log are in now.
export function catchUp(room, log, from = 0, K = KNOCKOUT) {
  const events = [];
  let i = from;
  for (; i < log.length && log[i]; i++) events.push(...applyOp(room, log[i], K).map((e) => ({ ...e, op: log[i] })));
  return { events, applied: i };
}
