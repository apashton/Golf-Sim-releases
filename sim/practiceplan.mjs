// Practice plans: a short scored drill for the part of the game that costs
// the most strokes. What the drills are, how each shot scores, which one
// the stats point to, and the drill's running score. Pure: practiceplan.js
// runs one in the sim, the stats page suggests them.
//
// A drill is ten shots in one of the practice modes, set up by its own
// settings - the range's target somewhere in a band of distances, the
// putting green's distance anywhere in a band, the chipping green's the
// same - and scored 0 to 100 a shot, the drill's score the average. So a
// score is comparable with the last time: the stats page's trends show it.

export const SHOTS = 10;

// Each drill: its mode, what it's called and why it's scored as it is, the
// settings it plays with, and a shot's points from what the mode recorded
// (its target: distance, finish (yards away, or the miss on the range),
// made; its result: offline).
export const DRILLS = [
  {
    id: "tee",
    name: "Fairway finder",
    kind: "tee",
    mode: "range",
    club: "DR",
    what: "Ten drives down the middle: 100 for a fairway (within 15 yds of the line), 50 for the first cut (25), none beyond.",
    setup: { target: 0 },
    points: (ctx) => {
      const off = Math.abs(ctx.result?.offline ?? Infinity);
      return off <= 15 ? 100 : off <= 25 ? 50 : 0;
    },
  },
  ...[
    [50, 100],
    [100, 150],
    [150, 200],
    [200, 230],
  ].map(([lo, hi]) => ({
    id: `approach-${lo}-${hi}`,
    name: `Approach combine ${lo}-${hi} yds`,
    kind: "approach",
    band: [lo, hi],
    mode: "range",
    what: `Ten shots at targets anywhere from ${lo} to ${hi} yds, a new one each shot: 100 in the hole, nothing once you're 15% of the distance away (22 yds at 150). A tour pro averages about 60.`,
    setup: { targetBand: [lo, hi] },
    points: (ctx) => {
      const d = ctx.target?.distance;
      const miss = ctx.target?.finish;
      if (!Number.isFinite(d) || !Number.isFinite(miss)) return 0;
      return Math.round(100 * Math.max(0, 1 - miss / (0.15 * d)));
    },
  })),
  {
    id: "around",
    name: "Up and down: chips 10-30 yds",
    kind: "around",
    mode: "chipping",
    what: "Ten chips from anywhere between 10 and 30 yds: 100 holed, 10 less for every foot left (nothing from 10 ft).",
    setup: { minYards: 10, maxYards: 30 },
    points: (ctx) => (ctx.target?.made ? 100 : Math.round(Math.max(0, 100 - 10 * 3 * (ctx.target?.finish ?? Infinity)))),
  },
  {
    id: "putts-short",
    name: "Short putts 3-10 ft",
    kind: "putting",
    band: [3, 10],
    mode: "putting",
    what: "Ten putts from 3 to 10 ft, a new length each time: 100 for every one holed.",
    setup: { minFt: 3, maxFt: 10 },
    points: (ctx) => (ctx.target?.made ? 100 : 0),
  },
  {
    id: "putts-mid",
    name: "Makeable putts 10-20 ft",
    kind: "putting",
    band: [10, 20],
    mode: "putting",
    what: "Ten putts from 10 to 20 ft: 100 holed, 50 within 3 ft for a sure second putt.",
    setup: { minFt: 10, maxFt: 20 },
    points: (ctx) => (ctx.target?.made ? 100 : (ctx.target?.finish ?? Infinity) * 3 <= 3 ? 50 : 0),
  },
  {
    id: "putts-lag",
    name: "Lag putts 20-45 ft",
    kind: "putting",
    band: [20, 45],
    mode: "putting",
    what: "Ten long putts, 20 to 45 ft: 100 holed, 70 within 3 ft, 30 within 6 ft - no three putts.",
    setup: { minFt: 20, maxFt: 45 },
    points: (ctx) => {
      if (ctx.target?.made) return 100;
      const ft = (ctx.target?.finish ?? Infinity) * 3;
      return ft <= 3 ? 70 : ft <= 6 ? 30 : 0;
    },
  },
];
// Not ten scored shots but a session of its own (sim/gapping.mjs): five
// good balls with every club, the game picking each in turn. Listed with
// the drills so My stats can suggest it and "Practise this" can start it.
DRILLS.push({
  id: "gapping",
  name: "Gapping session",
  kind: "gapping",
  mode: "range",
  what: "Five good balls with every club in your bag, wedges first: A² Golf picks each club in turn and moves on by itself, and your gapping chart fills in. N skips a club you don't carry.",
  setup: { target: 0 },
  points: () => null,
});
export const drillById = (id) => DRILLS.find((d) => d.id === id) ?? null;
// The drills that are ten scored shots (all but the gapping session).
export const SCORED = DRILLS.filter((d) => d.kind !== "gapping");
// Clubs with this many good shots are in the gapping chart; a chart with
// fewer than CHARTED of them is worth a gapping session.
export const CHART_SHOTS = 5;
export const CHARTED = 6;
export const GAME_KIND = "practice-plan";

// A drill being played: its shots' points so far.
export class DrillRun {
  constructor(drill, { shots = SHOTS } = {}) {
    this.drill = drill;
    this.shots = shots;
    this.points = [];
  }
  get done() {
    return this.points.length >= this.shots;
  }
  get score() {
    return this.points.length ? Math.round(this.points.reduce((a, p) => a + p, 0) / this.points.length) : 0;
  }
  // A shot recorded in the drill's mode: its points. Putts and chips that
  // weren't for the hole (a zone game), or a shot in another mode, don't
  // count (null).
  add(mode, ctx) {
    if (this.done || mode !== this.drill.mode) return null;
    const p = this.drill.points(ctx);
    if (!Number.isFinite(p)) return null;
    this.points.push(p);
    return p;
  }
  // "Approach combine 150-200 yds: 4 of 10, 62 (average 55)".
  line(last = null) {
    return `${this.drill.name}: ${this.points.length} of ${this.shots}${last != null ? `, ${last}` : ""} (average ${this.score})`;
  }
}

// Roughly what share a tour pro holes from each of the stats page's putt
// lengths (0-3, 3-6, 6-10, 10-20, 20-40, 40+ ft).
const TOUR_MAKES = [97, 78, 50, 25, 8, 3];

const CATEGORY_WORDS = { tee: "Your driving", approach: "Your approach play", around: "Your short game", putting: "Your putting" };

// The drill for each part of the game, from the stats: the approach band
// that finds the fewest greens, the putt length furthest below the tour's.
function drillFor(kind, averages) {
  if (kind === "tee") return { drill: drillById("tee"), why: "" };
  if (kind === "around") return { drill: drillById("around"), why: "" };
  if (kind === "approach") {
    const bands = (averages?.approachBands ?? []).filter((b) => b.shots >= 3);
    const worst = bands.sort((a, b) => (a.greenPct ?? 0) - (b.greenPct ?? 0))[0];
    const id = worst ? { "50-100 yds": "approach-50-100", "100-150 yds": "approach-100-150", "150-200 yds": "approach-150-200", "200+ yds": "approach-200-230" }[worst.name] : "approach-100-150";
    return { drill: drillById(id ?? "approach-100-150"), why: worst ? `greens hit from ${worst.name}: ${worst.greenPct}%` : "" };
  }
  const putts = averages?.puttBands ?? [];
  let best = null;
  putts.forEach((b, i) => {
    if (!b.putts || b.madePct == null) return;
    const lost = ((TOUR_MAKES[i] - b.madePct) / 100) * b.putts;
    if (!best || lost > best.lost) best = { i, lost, b };
  });
  const id = !best || best.i <= 2 ? "putts-short" : best.i === 3 ? "putts-mid" : "putts-lag";
  return { drill: drillById(id), why: best ? `holed from ${best.b.name}: ${best.b.madePct}%` : "" };
}

// The drills the stats point to, most useful first: [{ drill, why }].
// report: the stats page's data (rounds.averages with strokes gained and
// the bands, the baseline it's against, the trends). With no rounds yet,
// what's declining in practice; failing that, a sensible start.
export function suggestDrills(report) {
  const a = report?.rounds?.averages ?? null;
  const sg = a?.sg ?? null;
  const against = report?.sgBaseline?.name ?? "a tour pro";
  const out = [];
  const seen = new Set();
  const push = (x) => {
    if (x?.drill && !seen.has(x.drill.id)) {
      seen.add(x.drill.id);
      out.push(x);
    }
  };
  if (sg) {
    const kinds = ["tee", "approach", "around", "putting"].sort((x, y) => sg[x] - sg[y]);
    for (const k of kinds) {
      const d = drillFor(k, a);
      const v = sg[k];
      const cost = v < 0 ? `costs you ${Math.abs(v).toFixed(1)} strokes a round against ${against}` : `gains you ${v.toFixed(1)} a round against ${against}`;
      push({ drill: d.drill, why: `${CATEGORY_WORDS[k]} ${cost}${d.why ? ` - ${d.why}` : ""}.`, sg: v });
    }
  }
  const t = report?.trends;
  if (t) {
    for (const c of t.clubs ?? []) if (c.offline?.direction === "worse" || c.carry?.direction === "worse") push({ drill: drillById(c.club === "DR" ? "tee" : "approach-100-150"), why: `Your ${c.club} is ${c.offline?.direction === "worse" ? "going further off line" : "carrying shorter"} lately.` });
    for (const m of t.short ?? []) {
      if (m.direction !== "worse") continue;
      push({ drill: drillById(m.key === "chips" ? "around" : "putts-short"), why: m.key === "chips" ? "Your chips are finishing further away lately." : "You're holing fewer short putts lately." });
    }
  }
  // A gapping chart with few clubs in it: a gapping session fills it in.
  if (report) {
    const charted = (report.clubs ?? []).filter((c) => c.n >= CHART_SHOTS).length;
    if (charted < CHARTED)
      push({
        drill: drillById("gapping"),
        why: charted ? `Your gapping chart has ${charted} club${charted === 1 ? "" : "s"} with ${CHART_SHOTS} good shots - a session fills in the rest.` : `Your gapping chart is empty - a session fills it in, ${CHART_SHOTS} good balls a club.`,
      });
  }
  for (const id of ["approach-100-150", "putts-short", "around", "tee"]) push({ drill: drillById(id), why: "" });
  return out;
}

// ---- The plan: its sessions, each signed off once it's done -------------------------
//
// The plan is the first few drills the stats point to: sessions to do. One
// is played (its ten shots counted and scored), then signed off by the
// player - and the plan moves on to the next. A session signed off stays
// off the plan for a week; after that it's back, if the stats still point
// to it (the owner, 10 December 2026: "you do it, you complete it, you then
// move on and do other things").

export const PLAN_SESSIONS = 3;
export const REST_DAYS = 7;
const DAY = 86400000;

// When a drill was signed off, while that still stands - or null. kept: the
// player's record at it ({ best, last, t, signed, signedScore }).
export function signedAt(kept, now = Date.now()) {
  const t = kept?.signed;
  return Number.isFinite(t) && now - t < REST_DAYS * DAY ? t : null;
}

// The plan now: { sessions, next, signed, done, back, gapping }.
//   sessions  the plan's drills, the most useful first: { drill, why,
//             signed (when, or null), score (the one signed off), back
//             (when it's on the plan again), best, last }
//   next      the first not signed off (or null: the plan's done)
//   signed    how many are; done: all of them; back: when the first is on
//             the plan again (done only)
//   gapping   the gapping session, while the stats suggest one - not a
//             session to sign off: its chart filling in is what ends it
// report: the stats page's data (suggestDrills); kept: the player's record
// at each drill, by its id.
export function planOf(report, kept = {}, now = Date.now()) {
  const all = suggestDrills(report);
  const sessions = all
    .filter((x) => x.drill.kind !== "gapping")
    .slice(0, PLAN_SESSIONS)
    .map((x) => {
      const k = kept?.[x.drill.id] ?? null;
      const signed = signedAt(k, now);
      return { drill: x.drill, why: x.why, signed, score: signed == null ? null : (k.signedScore ?? k.last ?? null), back: signed == null ? null : signed + REST_DAYS * DAY, best: k?.best ?? null, last: k?.last ?? null };
    });
  const next = sessions.find((s) => s.signed == null) ?? null;
  const done = sessions.length > 0 && !next;
  return { sessions, next, signed: sessions.filter((s) => s.signed != null).length, done, back: done ? Math.min(...sessions.map((s) => s.back)) : null, gapping: all.find((x) => x.drill.kind === "gapping") ?? null };
}

// My stats' Practise next: the plan's sessions in the stats' order, each
// signed off or not, with the gapping session among them while the stats
// suggest one - and the first there is to do marked (first).
export function practiseNext(report, kept = {}, now = Date.now()) {
  const plan = planOf(report, kept, now);
  const rows = suggestDrills(report)
    .map((x) => (x.drill.kind === "gapping" ? { drill: x.drill, why: x.why, signed: null, score: null, back: null } : plan.sessions.find((s) => s.drill.id === x.drill.id)))
    .filter(Boolean);
  const first = rows.find((r) => r.signed == null) ?? null;
  return { plan, rows: rows.map((r) => ({ ...r, first: r === first })) };
}

// Days between two times, by the calendar (a session signed off late last
// night was yesterday).
function daysApart(a, b) {
  const start = (t) => new Date(t).setHours(0, 0, 0, 0);
  return Math.round((start(a) - start(b)) / DAY);
}
// "today", "yesterday", "3 days ago"; and "today", "tomorrow", "in 6 days".
export function agoWords(t, now = Date.now()) {
  const n = daysApart(now, t);
  return n <= 0 ? "today" : n === 1 ? "yesterday" : `${n} days ago`;
}
export function inWords(t, now = Date.now()) {
  const n = daysApart(t, now);
  return n <= 0 ? "today" : n === 1 ? "tomorrow" : `in ${n} days`;
}

// A session signed off, in words: "Signed off today · 70. Back on your plan
// in 7 days, if your stats still point to it."
export function signedWords(session, now = Date.now()) {
  if (session?.signed == null) return "";
  return `Signed off ${agoWords(session.signed, now)}${Number.isFinite(session.score) ? ` · ${session.score}` : ""}. Back on your plan ${inWords(session.back, now)}, if your stats still point to it.`;
}

// How the plan stands, in a line: "1 of 3 signed off", or with all of them
// "All 3 signed off - that's your plan done. The first is back in 5 days."
export function planWords(plan, now = Date.now()) {
  const n = plan?.sessions?.length ?? 0;
  if (!n) return "";
  if (plan.done) return `All ${n} signed off - that's your plan done. The first is back ${inWords(plan.back, now)}.`;
  return `${plan.signed} of ${n} signed off`;
}

// A finished drill's score beside the ones before it (past: { best, last }
// as they stood before it, or null for a first go).
export function scoreWords(score, past = null) {
  if (!past) return "Your first go at it: the score to beat next time.";
  if (score > past.best) return `A new best - it was ${past.best}.`;
  return `Best ${past.best}, last ${past.last}.`;
}

// ---- What a drill shows: its scoreboard, and its card at the end ---------------------

// How a shot's points read: good (70 and up), fair (30 and up) or poor.
export const pointsTone = (p) => (p >= 70 ? "good" : p >= 30 ? "fair" : "poor");

// A run's shots as boxes, one a shot: { n, points (null: not hit yet),
// tone, next (the one being played) }.
export function shotBoxes(run) {
  const n = run.points.length;
  return Array.from({ length: run.shots }, (_, i) => ({ n: i + 1, points: i < n ? run.points[i] : null, tone: i < n ? pointsTone(run.points[i]) : "", next: i === n }));
}

// Where a drill is on the plan: { why, at, of } - the stats' reason for it
// and which of the plan's sessions it is - or null when it isn't one of
// them (a drill picked by hand).
export function sessionOf(plan, id) {
  const at = plan?.sessions?.findIndex((s) => s.drill.id === id) ?? -1;
  if (at < 0) return null;
  const s = plan.sessions[at];
  return { why: s.why, at: at + 1, of: plan.sessions.length, signed: s.signed };
}

// The scoreboard while a drill's on: what it is and what to do until the
// first shot's hit, then the shots and the score.
//   session: where it is on the plan (sessionOf), or null
//   past: the player's best and last at it, or null
export function scoreboard(run, { session = null, past = null } = {}) {
  const n = run.points.length;
  return {
    head: session ? `Your plan · session ${session.at} of ${session.of}` : "Practice plan",
    name: run.drill.name,
    what: n ? "" : run.drill.what,
    why: n ? "" : (session?.why ?? ""),
    boxes: shotBoxes(run),
    line: n ? `Shot ${Math.min(n + 1, run.shots)} of ${run.shots} · average ${run.score}` : `Shot 1 of ${run.shots}`,
    past: past ? `Best ${past.best} · last ${past.last}` : "",
  };
}

// The card when a drill's shots are all hit: its score, how that stands
// against before, and what can be done with it - signed off, when it's one
// of the plan's sessions and not signed off already; never with a made-up
// swing in it (those stay out of the stats, and out of the plan).
//   -> { title, boxes, words, ask, buttons: [{ act, label, primary }] }
//   acts: "sign", "again", "close".
export function resultCard(run, { session = null, past = null, mouse = false, now = Date.now() } = {}) {
  const base = { title: `${run.drill.name}: ${run.score}`, boxes: shotBoxes(run) };
  const again = { act: "again", label: "Go again" };
  if (mouse) return { ...base, words: "With a mouse or controller swing in it, it stays out of My stats and your bests, and isn't signed off.", ask: "", buttons: [{ ...again, primary: true }, { act: "close", label: "Close" }] };
  const words = scoreWords(run.score, past);
  if (!session) return { ...base, words, ask: "", buttons: [again, { act: "close", label: "Close", primary: true }] };
  if (session.signed != null) return { ...base, words, ask: `Signed off ${agoWords(session.signed, now)} already.`, buttons: [again, { act: "close", label: "Close", primary: true }] };
  return {
    ...base,
    words,
    ask: `That's session ${session.at} of ${session.of} on your plan done. Sign it off and your plan moves on - or go again first.`,
    buttons: [{ act: "sign", label: "Sign it off", primary: true }, again, { act: "close", label: "Not yet" }],
  };
}

// The card once it's signed off: how the plan stands, and the next session
// to start - or that the plan's done.
//   plan: the plan as it stands now (planOf, after the sign-off)
//   -> { title, words, next: { id, name, why } | null, buttons }
//   acts: "next", "close".
export function signedCard(drill, plan, now = Date.now()) {
  const next = plan?.next ?? null;
  return {
    title: `${drill.name}: signed off`,
    words: `Off your plan for a week. ${planWords(plan, now)}${plan?.done ? "" : "."}`,
    next: next ? { id: next.drill.id, name: next.drill.name, why: next.why || next.drill.what } : null,
    buttons: next ? [{ act: "next", label: "Start it", primary: true }, { act: "close", label: "Close" }] : [{ act: "close", label: "Close", primary: true }],
  };
}

// The drill's scores over time, for the trends: [{ t, v, w }] by drill.
export function drillScores(games) {
  const by = new Map();
  for (const g of games) {
    if (g.kind !== GAME_KIND || !Number.isFinite(g.score) || !drillById(g.key)) continue;
    if (!by.has(g.key)) by.set(g.key, []);
    by.get(g.key).push({ t: g.t, v: g.score, w: 1 });
  }
  return by;
}
