// A report's steady-frames figures since the last report sent, beside
// those since the page loaded (docs/STEADY-FRAMES-PLAN.md, 1.0a). A
// report counts from when the game's page loaded, so a second report from
// the same run of the game includes the first: report #733's test round
// had to be worked out by taking #729's figures away by hand.
//
// The Windows app keeps a mark of the figures each report carried
// (electron/reporter.mjs: reportMark, in memory for the run) and hands it
// to the next (g.lastReport); the report then says what's happened since
// (sinceReport) - or, the page loaded again in between, that its figures
// are all since then. Pure: given the page's facts (app.js graphicsFacts).

const list = (v) => (Array.isArray(v) ? v : []);
const n0 = (v) => Number(v) || 0;
const r1 = (v) => Math.round(v * 10) / 10;
const FRAME_KEYS = ["n", "over25", "over33", "over50"];
const WAIT_KEYS = ["n", "over", "most"];
const STRIKE_KEYS = ["wait", "inShot", "play", "toFrame", "frame"];
const STRIKE_COUNTS = ["over50", "over100", "framesOver50", "framesOver100"];
const pick = (o, keys) => Object.fromEntries(keys.map((k) => [k, n0(o?.[k])]));
// A set of strikes' sums (sim/flightlog.mjs strikes: its own, unrounded;
// from an average back to one only where a page didn't send them). toFrame
// and frame are over the shots that were split.
const SPLIT_KEYS = ["toFrame", "frame"];
function strikeSums(s) {
  const n = n0(s?.n);
  const split = s?.split != null ? n0(s.split) : n;
  const sum = (k) => (s?.sums && Number.isFinite(Number(s.sums[k])) ? n0(s.sums[k]) : n0(s?.[k]) * (SPLIT_KEYS.includes(k) ? split : n));
  return { n, split, ...Object.fromEntries(STRIKE_KEYS.map((k) => [k, sum(k)])), ...pick(s, STRIKE_COUNTS) };
}

// The figures a report carried, to count from next time: the page load's
// id and when, the frames by part (sim/framerate.mjs PartBands), the
// flights' counts (sim/flightlog.mjs), the long frames and the lighter
// list's totals, the quiet moments' slow steps and the picture's rests.
export function reportMark(g) {
  if (!g || typeof g !== "object") return null;
  const f = g.flights && typeof g.flights === "object" ? g.flights : {};
  const s = f.setups ?? {};
  return {
    spell: g.spell?.id ?? null,
    at: n0(g.spell?.at) || null,
    parts: list(g.parts)
      .filter((r) => r && Array.isArray(r.bands))
      .map((r) => ({ part: r.part, frames: n0(r.frames), bands: r.bands.map(n0) })),
    flights: {
      shots: n0(f.shots),
      waits: pick(f.waits, WAIT_KEYS),
      frames: pick(f.frames, FRAME_KEYS),
      made: Object.fromEntries(Object.entries(f.made ?? {}).map(([k, v]) => [k, n0(v)])),
      setups: { n: n0(s.n), total: s.total != null ? n0(s.total) : n0(s.ms) * n0(s.n), over33: n0(s.over33) },
      strikes: { all: strikeSums(f.strikes?.all), rested: strikeSums(f.strikes?.rested), awake: strikeSums(f.strikes?.awake) },
      recPicture: { with: pick(f.recPicture?.with, FRAME_KEYS), without: pick(f.recPicture?.without, FRAME_KEYS) },
    },
    long: { total: n0(g.long?.total), counts: Object.fromEntries(list(g.long?.counts).filter(Array.isArray).map(([k, v]) => [k, n0(v)])) },
    flightFrames: { total: n0(g.flightFrames?.total) },
    quietSteps: { total: n0(g.quietSteps?.total) },
    still: { spells: n0(g.still?.spells) },
  };
}

const minus = (now, then, keys) => Object.fromEntries(keys.map((k) => [k, Math.max(0, n0(now?.[k]) - n0(then?.[k]))]));
function strikesSince(now, then) {
  const a = strikeSums(now);
  const n = Math.max(0, a.n - n0(then?.n));
  const split = Math.max(0, a.split - n0(then?.split ?? then?.n));
  const avg = (k) => {
    const over = SPLIT_KEYS.includes(k) ? split : n;
    return over ? r1(Math.max(0, a[k] - n0(then?.[k])) / over) : 0;
  };
  return { n, split, ...Object.fromEntries(STRIKE_KEYS.map((k) => [k, avg(k)])), rest: n ? r1(Math.max(0, a.inShot - n0(then?.inShot) - (a.play - n0(then?.play))) / n) : 0, ...minus(now, then, STRIKE_COUNTS) };
}

// What's happened since the last report (`last`: { at, number, mark } -
// when it was sent, its issue's number if known, and its reportMark), from
// the page's facts now. null with no last report this run; { at, number,
// newLoad: true } when the page has loaded again since (all its figures
// are since then). Otherwise { at, number, parts [{ part, frames, bands }],
// flights { shots, waits, frames, made, setups { n, ms (the average),
// over33 }, strikes (as sim/flightlog.mjs's, averaged), recPicture },
// long { total, counts [[kind, n]] }, flightFrames, quietSteps, still,
// switches (the hole changes since: course.js switchLog entries) }.
export function sinceReport(g, last) {
  const mark = last?.mark;
  if (!g || typeof g !== "object" || !mark) return null;
  const at = n0(last.at) || null;
  const number = last.number ?? null;
  if (!mark.spell || mark.spell !== g.spell?.id) return { at, number, newLoad: true };
  const now = reportMark(g);
  const thenParts = new Map(mark.parts.map((p) => [p.part, p]));
  const parts = now.parts
    .map((p) => {
      const t = thenParts.get(p.part);
      return { part: p.part, frames: Math.max(0, p.frames - n0(t?.frames)), bands: p.bands.map((b, i) => Math.max(0, b - n0(t?.bands?.[i]))) };
    })
    .filter((p) => p.frames > 0);
  const f = now.flights;
  const tf = mark.flights;
  const setupsN = Math.max(0, f.setups.n - tf.setups.n);
  const counts = Object.entries(now.long.counts)
    .map(([k, v]) => [k, Math.max(0, v - n0(mark.long.counts[k]))])
    .filter(([, v]) => v > 0)
    .sort((a, b) => b[1] - a[1]);
  return {
    at,
    number,
    parts,
    flights: {
      shots: Math.max(0, f.shots - tf.shots),
      waits: minus(f.waits, tf.waits, WAIT_KEYS),
      frames: minus(f.frames, tf.frames, FRAME_KEYS),
      made: Object.fromEntries(Object.keys(f.made).map((k) => [k, Math.max(0, f.made[k] - n0(tf.made[k]))])),
      setups: { n: setupsN, ms: setupsN ? r1(Math.max(0, f.setups.total - tf.setups.total) / setupsN) : 0, over33: Math.max(0, f.setups.over33 - tf.setups.over33) },
      strikes: Object.fromEntries(["all", "rested", "awake"].map((k) => [k, strikesSince(g.flights?.strikes?.[k], tf.strikes[k])])),
      recPicture: { with: minus(f.recPicture.with, tf.recPicture.with, FRAME_KEYS), without: minus(f.recPicture.without, tf.recPicture.without, FRAME_KEYS) },
    },
    long: { total: Math.max(0, now.long.total - mark.long.total), counts },
    flightFrames: { total: Math.max(0, now.flightFrames.total - mark.flightFrames.total) },
    quietSteps: { total: Math.max(0, now.quietSteps.total - mark.quietSteps.total) },
    still: { spells: Math.max(0, now.still.spells - mark.still.spells) },
    // (After the last report's figures were taken - not when it was sent:
    // a hole changed while it went is in this one.)
    switches: list(g.holeSwitches).filter((s) => s && n0(s.at) > (n0(mark.at) || n0(at))),
  };
}
