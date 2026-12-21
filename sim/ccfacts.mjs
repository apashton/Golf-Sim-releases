// What the control centre's scenes add for a course round (sim/ccmoment.mjs,
// course/centre.js), from the drawings the owner agreed on 18 December
// 2026: This hole on the tee, To the pin in the fairway and round the
// green, the last putt's numbers on the green, and the round's stats and
// highlights when it's over. Pure, for the page and the tests.

const YARD = 0.9144;
const FOOT = 0.3048;

// Yards from the ball to the front and the back of the green, along the
// line from the ball through the cup - null where the ball's on the green
// already, or the line never crosses it.
//   hole  { onGreen(x, z), cup: { x, z } } - a hole in play (courseplay.mjs)
//   ball  [x, z]
export function frontBack(hole, ball, step = 0.5) {
  if (typeof hole?.onGreen !== "function" || !hole.cup || !ball) return null;
  const dx = hole.cup.x - ball[0];
  const dz = hole.cup.z - ball[1];
  const pin = Math.hypot(dx, dz);
  if (!(pin > 0)) return null;
  const ux = dx / pin;
  const uz = dz / pin;
  const at = (s) => !!hole.onGreen(ball[0] + ux * s, ball[1] + uz * s);
  if (at(0)) return null;
  let front = null;
  let back = null;
  for (let s = step; s <= pin + 80; s += step) {
    if (at(s)) {
      front ??= s;
      back = s;
    } else if (front != null) break;
  }
  if (front == null) return null;
  return { front: Math.round(front / YARD), pin: Math.round(pin / YARD), back: Math.round(back / YARD) };
}

// This hole, on the tee: its par, length, stroke index and what's in play.
//   hole   { par, si, water: [], bunkers: [] }
//   yards  its length from the tees played
// Returns [{ label, value }].
export function holeFacts(hole, yards) {
  if (!hole) return [];
  const out = [
    { label: "Par", value: String(hole.par) },
    { label: "Length", value: `${yards} yds` },
  ];
  if (Number.isFinite(hole.si)) out.push({ label: "Stroke index", value: String(hole.si) });
  const water = hole.water?.length ?? 0;
  const sand = hole.bunkers?.length ?? 0;
  const watch = [water ? "water" : null, sand ? `${sand} bunker${sand === 1 ? "" : "s"}` : null].filter(Boolean);
  out.push({ label: "In play", value: watch.length ? watch.join(", ") : "nothing much" });
  return out;
}

const feet = (m) => `${Math.round(m / FOOT)} ft`;
const inches = (m) => (m < 2 * FOOT ? `${Math.max(1, Math.round(m / 0.0254))} in` : feet(m));

// The last putt's numbers for the Last shot box (of: "shot", as the
// putting green's are: sim/thisshot.mjs lastShotTiles).
//   putt  { from: metres it was from the cup, leave: metres it finished
//         from it, holed, speedMph, hla (degrees, + right), pace (metres
//         long, - short: sim/puttguide.mjs puttFeedback), runsAway }
export function puttTiles(putt) {
  if (!putt) return [];
  const finished = putt.holed ? "Holed" : `${inches(putt.leave)} ${putt.pace < 0 ? "short" : "past"}`;
  const line = Math.abs(putt.hla ?? 0) < 0.05 ? "0.0°" : `${Math.abs(putt.hla).toFixed(1)}° ${putt.hla < 0 ? "L" : "R"}`;
  const pace = putt.runsAway ? "Ran away" : Math.abs(putt.pace ?? 0) < 0.3 ? "Good" : `${feet(Math.abs(putt.pace))} ${putt.pace < 0 ? "short" : "long"}`;
  return [
    { label: "Length", value: String(Math.round(putt.from / FOOT)), unit: "ft", accent: true, of: "shot" },
    { label: "Finished", value: finished, of: "shot" },
    { label: "Ball speed", value: (putt.speedMph ?? 0).toFixed(1), unit: "mph", of: "shot" },
    { label: "Start line", value: line, of: "shot" },
    { label: "Pace", value: pace, of: "shot" },
  ];
}

// The round's stats for one player's card (sim/roundcard.mjs roundCard).
// Returns [{ label, value }], only those known.
export function roundStatRows(card) {
  const s = card?.stats ?? {};
  const rows = [
    { label: "Score", value: card?.gross != null ? `${card.gross}${card.toPar != null ? ` (${card.toPar > 0 ? "+" : ""}${card.toPar === 0 ? "E" : card.toPar})` : ""}` : null },
    { label: "Fairways", value: s.fairways },
    { label: "Greens", value: s.greens },
    { label: "Putts", value: s.putts != null ? String(s.putts) : null },
    { label: "Up and downs", value: s.upDowns },
    { label: "Birdies", value: card?.birdies ? String(card.birdies) : null },
  ];
  return rows.filter((r) => r.value != null && r.value !== "");
}
