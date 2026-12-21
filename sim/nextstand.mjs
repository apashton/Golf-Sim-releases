// Where the next shot is played from, known as a shot's struck (docs/
// STEADY-FRAMES-PLAN.md, 1.2b): the whole flight, the roll and where the
// ball stops are worked out as the shot arrives (sim/courseplay.mjs
// playShot), so the next shot's surroundings can be made ready on another
// core while the ball's in the air (course/standprep.js) and be there when
// the camera arrives. The same rules course.js settle and passTurn play by,
// read ahead: a penalty's drop, a gimme, a ball picked up, whose turn's next
// with friends. Pure.

import { puttGiven } from "./courseplay.mjs";
import { nextPlayer } from "./players.mjs";

// result: playShot's (or playPutt's) - rest, lie, holed, penalty ({ kind,
// drop }); shooter: whose shot it was (an index into players); players:
// each as they stand at the strike - { ball, lie, strokes (this stroke
// counted), done }; rules:
//   lieAt(x, z)      the hole's lie
//   leftM(ball)      metres to the pin (course.js distanceToPin)
//   gimmeFeet        the round's gimmes (0: every putt holed)
//   maxStrokes       picked up at this many (course.js MAX_STROKES)
//   order, turns     the playing order and how turns go (sim/players.mjs
//                    nextPlayer) - with friends
//   multi            more than one player
//   scramble         a scramble: the team's ball is picked first
// Returns { spot, lie, whose, sure } - spot: [x, z] where the next shot's
// played from, lie its lie, whose the player's index; sure: false when a
// choice comes first (the relief card out of the water, a scramble's pick)
// or the hole's over - then spot is null, or where the ball would be if
// the choice went the game's way.
export function nextStand({ result, shooter, players, rules }) {
  const p = players[shooter];
  let strokes = p.strokes;
  let ball = null;
  let lie = null;
  let holed = !!result.holed;
  let water = false;
  if (result.penalty) {
    // (course.js settle: the stroke, and the drop - out of bounds and lost
    // from where it was, the water's choice of where.)
    strokes++;
    ball = result.penalty.drop;
    lie = rules.lieAt(...ball);
    // (Lost where it can't be played: the player chooses where too.)
    water = result.penalty.kind === "water" || result.penalty.kind === "lost";
  } else if (!holed) {
    ball = result.rest;
    lie = result.lie;
    if (puttGiven({ lie, leftM: rules.leftM(ball), gimmeFeet: rules.gimmeFeet ?? 0, strokes, maxStrokes: rules.maxStrokes })) holed = true;
  }
  if (!holed && strokes >= rules.maxStrokes) holed = true;
  const after = players.map((q, i) => (i === shooter ? { ...q, ball: ball ?? q.ball, lie: lie ?? q.lie, strokes, done: !!q.done || holed } : q));
  const unsure = (why) => ({ spot: holed ? null : ball, lie: holed ? null : lie, whose: shooter, sure: false, why });
  // A choice first: the team's ball to pick, where to drop out of the water.
  if (rules.scramble) return unsure("a scramble's pick");
  if (water) return unsure("the water's relief");
  if (!rules.multi) return holed ? unsure("the hole over") : { spot: ball, lie, whose: shooter, sure: true };
  // With friends: whoever's turn it is next (course.js whoseTurn).
  const next = nextPlayer(
    after.map((q) => ({ done: q.done, teed: q.strokes > 0, distance: rules.leftM(q.ball) })),
    rules.order ?? after.map((_, i) => i),
    rules.turns ?? "farthest",
  );
  if (next == null) return unsure("the hole over");
  return { spot: after[next].ball, lie: after[next].lie, whose: next, sure: true };
}
