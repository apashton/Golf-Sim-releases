// The country round a practice green, worked out (docs/WEEK-PLAN.md C3):
// past its ring of trees, fields, hedgerows and woods, the shade under
// every tree, and the far woods standing in it - as look/country.js
// countryScene paints it, number for number, but as plain data in and out,
// so it runs on another of the computer's cores (buildworker.js,
// look/offload.js: the greenCountry task) while the green's other parts are
// built. Painted on the page in one step it held the page 330 - 440 ms on
// the laptop coming into each green, and again for every new green in Up
// and down. The page turns the pixels into the picture and the list into
// the woods mesh (greenscene.js).
//
// Nothing in it is a closure: how far past play a spot is (past the green,
// and past the club's 1st hole) is made again here from the club's grounds'
// own recipe (sim/clubgrounds.mjs clubGrounds).

import { makeCountry, paintCountry, paintCanopy, farWoods, COUNTRY, playReach } from "./country.mjs";
import { clubGrounds } from "./clubgrounds.mjs";

// How far past the club's 1st hole a spot must be to count as past play.
export const GROUNDS_PLAY = 46;

// How far beyond a practice green's play a place is: past where a ball
// can finish round the green, and past the club's 1st hole.
export function pastPlay(green, grounds) {
  const round = playReach({ line: [[green.cx, green.cz]], reach: 120 });
  return grounds ? (x, z) => Math.min(round(x, z), grounds.onHole(x, z) - GROUNDS_PLAY) : round;
}

// The box the green's country covers (world metres).
export function greenCountryBox(green) {
  return { x0: green.cx - 1200, z0: green.cz - 1200, size: 2400 };
}

// The country's part of a practice green. `a`:
//   green     { cx, cz, rx, rz } the putting surface
//   seed, treeSeed   the green's and its ring of trees' seeds
//   crowns    [[x, z, r]] the ring of trees' crowns (their shade)
//   near      the kinds of the ring's trees ({ kind: count }), which the
//             far woods take after
//   grounds   what the club's grounds are made from (clubGrounds's
//             options: { x, z, turn, away, seed, dense }), or null
//   high, extra   Standard's woods and its extra far woods (look/quality.js)
//   n, lines  the picture's size, pixels a side; hedgerows and tracks
//   colours   the country's colours (look/country.js countryColours)
//   shadow    which way, per metre of crown, a tree's shade lies
// Returns { pixels (n x n RGBA), n, box, woods: the far woods to draw,
// medium: how many of them are Low's }.
export function greenCountryParts(a) {
  const { green, n } = a;
  const box = greenCountryBox(green);
  const grounds = a.grounds ? clubGrounds(a.grounds) : null;
  const past = pastPlay(green, grounds);
  const seed = a.seed * 7919 + a.treeSeed;
  const character = "parkland";
  const country = makeCountry({ seed, character });
  const count = Math.round(COUNTRY.woodsCount * (a.high ? 1 : 0.5));
  const room = { x0: box.x0, x1: box.x0 + box.size, z0: box.z0, z1: box.z0 + box.size };
  const woodsOf = (k) => farWoods({ country, past, box: room, count: Math.max(0, k), seed, near: a.near ?? {}, avoid: null });
  const list = woodsOf(count);
  const shades = list.map((t) => [t.x, t.z, t.w * 0.5]);
  const pixels = paintCountry({ box, n, country, past, colours: a.colours, lines: a.lines, floor: null });
  paintCanopy(pixels, { box, n, trees: [...(a.crowns ?? []), ...shades], litter: a.colours.litter, shadow: a.shadow ?? [0, 0] });
  const woods = a.extra ? woodsOf(Math.round(count * COUNTRY.woodsHigh)) : list;
  return { pixels, n, box, woods, medium: list.length };
}
