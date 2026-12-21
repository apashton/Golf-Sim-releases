// The control centre's scenes (arrange.js, on the fixed areas of
// sim/ccareas.mjs): which of the mode's boxes the middle shows, and in what
// order, for the moment of play - on the tee, in the fairway, around the
// green, putting, a hole finished, the round over (the owner, 18 December
// 2026: "when the control center changes IE TEE/FAIRWAY, PUTTING, END OF
// GAME.. IN A SCENE TYPE OF WAY CERTAIN THINGS SHOULD BE ON SCREEN OR NOT
// ON SCREEN", and of the drawings: "Ok happy with this"). The areas never
// move; only what's in the middle changes, and never while a ball flies.
// Pure, for the page and the tests.

// Inside this many yards of the pin, off the green: around the green.
export const CHIP_YARDS = 60;

export const MOMENTS = ["tee", "fairway", "chip", "putt", "holed", "end"];
export const MOMENT_NAMES = { tee: "On the tee", fairway: "In the fairway", chip: "Around the green", putt: "On the green", holed: "Hole finished", end: "Round over" };

// Where the ball lies, as the heading says it (sim/course.mjs LIES) - so
// a ball in the trees isn't "In the fairway" (the owner's screenshots, 19
// December 2026).
export const LIE_PLACES = { fairway: "In the fairway", fringe: "On the fringe", semi: "In the first cut", rough: "In the rough", deep: "In the deep rough", trees: "In the trees", bunker: "In a fairway bunker", greenside: "In a greenside bunker", waste: "In a waste area", water: "In the water", path: "On a cart path" };

// The heading's words for a moment, by the ball's lie where it matters:
// in the fairway's moment where it really is; around the green, where it
// is when that's anywhere but the short grass.
export function momentName(moment, lie = null) {
  if (moment === "fairway") return LIE_PLACES[lie] ?? MOMENT_NAMES.fairway;
  if (moment === "chip" && LIE_PLACES[lie] && lie !== "fairway" && lie !== "fringe") return `${LIE_PLACES[lie]}, near the green`;
  return MOMENT_NAMES[moment] ?? null;
}

// The moment of a course round, or null for no round (or another mode).
//   round  { finished, holeDone, lie, yards, putting } - finished: the
//          round's over; holeDone: this hole is (or this player's is);
//          lie: the ball's ("tee", "green", ...); yards: to the pin;
//          putting: the putter in hand where it's played as a putt
export function momentOf(round) {
  if (!round) return null;
  if (round.finished) return "end";
  if (round.holeDone) return "holed";
  if (round.putting || round.lie === "green") return "putt";
  if (round.lie === "tee") return "tee";
  if (Number.isFinite(round.yards) && round.yards <= CHIP_YARDS) return "chip";
  return "fairway";
}

// The moment shown: the last one while a ball's in the air, so nothing in
// the middle changes until it's at rest.
export function heldMoment(shown, now, flying) {
  return flying && shown !== undefined ? shown : now;
}

// What the middle shows at each moment, by the boxes' names (arrange.js
// sectionName). Last One Holing's lists come first whenever a knockout's
// on (the owner, 19 December 2026: an overlay "on all screens when playing
// this mode"); it's empty, and so no box, any other time.
//
// sectionName): first is put first (the left column, the biggest), hide
// never shows then. A box not named keeps its place after those named.
const ROUND_END = ["Map", "Reading the line", "This hole", "To the pin"];
export const SCENES = {
  tee: { first: ["Last One Holing", "Map", "This hole", "Scorecard"], hide: ["Reading the line", "To the pin", "Round stats", "Highlights"] },
  fairway: { first: ["Last One Holing", "Map", "To the pin", "Scorecard"], hide: ["Reading the line", "This hole", "Round stats", "Highlights"] },
  chip: { first: ["Last One Holing", "Map", "To the pin", "Scorecard"], hide: ["Reading the line", "This hole", "Round stats", "Highlights"] },
  putt: { first: ["Last One Holing", "Reading the line", "Scorecard"], hide: ["Map", "This hole", "To the pin", "Round stats", "Highlights"] },
  holed: { first: ["Last One Holing", "Scorecard"], hide: [...ROUND_END, "Round stats", "Highlights"] },
  end: { first: ["Scorecard", "Round stats", "Highlights"], hide: ROUND_END },
};

// The mode's boxes for a moment: those to show, in order.
//   list    [{ id, name }] as the mode gives them
//   moment  one of MOMENTS, or null (every box, as it comes)
// Returns { show: [...list in order], hidden: [ids] }.
export function sceneBoxes(list, moment) {
  const scene = SCENES[moment];
  if (!scene) return { show: [...list], hidden: [] };
  const hidden = list.filter((b) => scene.hide.includes(b.name)).map((b) => b.id);
  const rest = list.filter((b) => !hidden.includes(b.id));
  const rank = (b) => {
    const i = scene.first.indexOf(b.name);
    return i < 0 ? scene.first.length : i;
  };
  const show = rest.map((b, i) => ({ b, i })).sort((x, y) => rank(x.b) - rank(y.b) || x.i - y.i).map((x) => x.b);
  // (Nothing left to show: rather every box than an empty middle.)
  return show.length ? { show, hidden } : { show: [...list], hidden: [] };
}
