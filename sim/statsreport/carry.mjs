// A shot's carry as today's ball flight, at 20°C and sea level, would
// have carried it (part of sim/statsreport.mjs): how a stats log's shots
// from an earlier flight model, or hit in other air, are read so they sit
// fairly among a club's numbers. The log itself keeps the carry as shown.
//
// fm is the version of the ball flight that measured the carry (flight.mjs
// FLIGHT_MODEL). A shot from an earlier model (none kept: the first) has
// its carry and total brought into line with today's model when the log is
// read - in memory only, the file is never rewritten - so a club's history
// and its new shots compare fairly.

import { FLIGHT_MODEL, carryNowFor, seaLevelFactor } from "../flight.mjs";

// Bringing a shot from an earlier ball flight into line with today's (see
// the top of this file). The factor - how much further today's flight
// carries the same launch numbers - takes two flights to work out, and a
// file can hold thousands of old shots, read when the first shot of each
// app run is recorded or the stats page opens. Worked out for every shot,
// that held everything else up for about two seconds with 3,000 shots. So
// it's worked out exactly only at points on a grid - every 5 mph of ball
// speed, 3 degrees of launch and 500 rpm of spin, each point once per app
// run - and a shot in between blends the eight points around it by how
// near it is to each. For a normal shot the blend is within about 0.2% of
// the exact factor (a third of a yard on a 7-iron) and within 1% for odd
// launch and spin together, and 3,000 shots take about a fifth of a second
// (test/stats.test.mjs). Below 5 degrees of launch (a thin or topped ball)
// the carry changes too sharply between grid points, so those few are
// worked out exactly.
const GRID = { speed: 5, launch: 3, spin: 500 };
const gridPoints = new Map();
function gridFactor(speedMph, vla, totalSpin, from = 1) {
  const key = `${from}:${speedMph}:${vla}:${totalSpin}`;
  let f = gridPoints.get(key);
  if (f == null) {
    f = carryNowFor({ speedMph, vla, totalSpin }, from);
    if (gridPoints.size > 20000) gridPoints.clear();
    gridPoints.set(key, f);
  }
  return f;
}
export function modelFactor(b, from = 1) {
  if (!b || !(b.s >= 30) || !Number.isFinite(b.v)) return 1;
  const spin = Math.max(0, b.sp ?? 0);
  if (b.v < 5) return carryNowFor({ speedMph: b.s, vla: b.v, totalSpin: spin }, from);
  // Where the shot sits on the grid: the point below it on each scale,
  // and how far (0 to 1) it is towards the next.
  const at = [b.s / GRID.speed, b.v / GRID.launch, spin / GRID.spin];
  const low = at.map(Math.floor);
  const part = at.map((x, i) => x - low[i]);
  let f = 0;
  for (let corner = 0; corner < 8; corner++) {
    let weight = 1;
    const p = [0, 1, 2].map((i) => {
      const up = (corner >> i) & 1;
      weight *= up ? part[i] : 1 - part[i];
      return low[i] + up;
    });
    if (weight > 0) f += weight * gridFactor(p[0] * GRID.speed, p[1] * GRID.launch, p[2] * GRID.spin, from);
  }
  return f;
}
// A shot as this flight model at 20°C and sea level would have carried it:
// an older model's carry scaled to this one's, and a range shot hit in
// other air (a hot day, altitude: air in the file) scaled back to the air
// every other shot flew in, so it sits fairly among the club's numbers.
// The file keeps the carry as it was shown.
export function upToDate(shot) {
  if (shot.sw === "putt" || !shot.r || !Number.isFinite(shot.r.carry)) return shot;
  const f = ((shot.fm ?? 1) === FLIGHT_MODEL ? 1 : modelFactor(shot.b, shot.fm ?? 1)) * airFactor(shot.b, shot.air);
  if (f === 1) return shot;
  const carry = Math.round(shot.r.carry * f * 10) / 10;
  const r = { ...shot.r, carry };
  if (Number.isFinite(shot.r.total)) r.total = Math.round((shot.r.total + carry - shot.r.carry) * 10) / 10;
  return { ...shot, r };
}

// What a carry in this air ({ temp, alt, hum } as a shot keeps it) would
// have been at 20°C, sea level and in dry air (flight.mjs seaLevelFactor);
// 1 for still, standard air or a shot without its ball.
export function airFactor(b, air) {
  if (!air || (!(air.temp != null && air.temp !== 20) && !(air.alt > 0) && !(air.hum > 0))) return 1;
  if (!b || !(b.s >= 30) || !Number.isFinite(b.v)) return 1;
  return seaLevelFactor({ speedMph: b.s, vla: b.v, totalSpin: Math.max(0, b.sp ?? 0) }, { temperatureC: air.temp ?? 20, altitudeM: air.alt ?? 0, humidity: air.hum ?? 0 });
}
