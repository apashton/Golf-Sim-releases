// My stats' report from a player's entry (part of sim/statsreport.mjs:
// readLog makes the entry from their log). The server answers the page
// with it (server/stats.mjs), and a browser reading the log from the
// player's Google Drive makes the same - nothing here touches a file.

import { summarise } from "../shotstats.mjs";
import { insights } from "../insights.mjs";
import { powerSwings } from "../modswing.mjs";
import { tagsOf } from "../shotnotes.mjs";
import { powerOf } from "../power.mjs";
import { inView, dayList, sessionList, viewFilter, dayKey, periodStart } from "../statdays.mjs";
import { roundsReport, roundsInView } from "../roundstats.mjs";
import { trendsReport } from "../trends.mjs";
import { fortnightReport } from "../fortnight.mjs";
import { handicapReport } from "../handicap.mjs";
import { madeUpHandicaps } from "../madeuphcp.mjs";
import { skillsOf } from "../skills.mjs";
import { BASELINES, baselineLevel, baselineName } from "../strokesgained.mjs";
import { CLUB_ORDER } from "../clubs.mjs";
import { tidySuggestions } from "../tidy.mjs";
import { wrongClubReview } from "../wrongclub.mjs";
import { historyOf } from "./log.mjs";
import { sourceCounts } from "../shotsource.mjs";

// The first moment of a local day, "2026-09-30".
const dayStartTime = (day) => {
  const [y, m, d] = day.split("-").map(Number);
  return new Date(y, m - 1, d).getTime();
};

// The stats page's report, with what the player has said about shots: each
// listed shot's power, notes and tags, and every club's carry at each power.
function withSaid(rep, entry, shots = entry.shots) {
  const said = (s) => {
    const shot = entry.byId.get(s.id);
    if (!shot) return s;
    const pw = powerOf(shot);
    const notes = (shot.notes ?? []).map((n) => n.text);
    return { ...s, ...(pw != null ? { pw } : {}), ...(notes.length ? { notes, tags: tagsOf(shot) } : {}) };
  };
  return { ...rep, recent: rep.recent.map((g) => ({ ...g, shots: g.shots.map(said) })), power: powerSwings(shots) };
}

// The stats page's data for one player; with `since`, only the notes for
// that session. `filter` ({ period, days, formats, source }: statdays.mjs)
// is what the page is looking at - by default every day, practice and
// round play, from the launch monitor alone (sim/shotsource.mjs),
// which is also what the range's lie guidance and the driving challenge
// take a player's clubs from. Days left out count nowhere.
//
// sg: who strokes gained is measured against (strokesgained.mjs
// BASELINES: "mine" - the player's handicap index - by default).
// hand: "left" for a left-hander's tips (sim/insights.mjs).
export function statsReport(entry, { since = null, filter = null, sg = "mine", hand = "right", fortnight = null, now = Date.now() } = {}) {
  if (since != null) return { name: entry.name, insights: insights(historyOf(entry), { since, hand }).slice(0, 3) };
  const f = viewFilter(filter ?? {});
  const view = inView(entry.shots, entry.games, entry.days, f, now);
  // The handicap: every practice and round-format course round, whatever
  // the period in view. And apart from it, the mouse's and a
  // controller's, from the experimental rounds played with them
  // (sim/madeuphcp.mjs).
  const handicap = handicapReport(roundsInView(entry.shots, entry.games, entry.days, { period: "all", formats: ["p", "r"] }, now));
  const madeUp = madeUpHandicaps(roundsInView(entry.shots, entry.games, entry.days, { period: "all", formats: ["x"], source: "all" }, now));
  const choice = BASELINES.includes(sg) ? sg : "mine";
  const level = baselineLevel(choice, handicap.index);
  const rounds = roundsInView(entry.shots, entry.games, entry.days, f, now, { level });
  const byId = new Map(handicap.history.map((h) => [h.id, h]));
  for (const r of rounds) if (byId.has(r.id)) r.hcp = byId.get(r.id);
  const start = periodStart(f, dayKey(now));
  // With what the player has said about the shots in view: powers, notes
  // and tags, and every club's carry at each power (from the same view).
  return withSaid(
    {
      name: entry.name,
      ...summarise(view.shots, view.games),
      insights: insights(view.shots, { hand }),
      // (And how many shots each source has, for the page's picker -
      // sim/shotsource.mjs: only the one in view is counted.)
      view: { ...f, today: dayKey(now), all: entry.shots.length, sources: sourceCounts(entry.shots) },
      days: dayList(entry.shots, entry.games, entry.days),
      sessionList: sessionList(entry.shots, entry.games, entry.days),
      tidy: tidySuggestions(view.shots),
      // Shots that flew like another club, over the whole history (sim/
      // wrongclub.mjs): runs to move in one go, single shots, and those
      // moved by themselves.
      wrong: wrongClubReview(historyOf(entry)),
      rounds: roundsReport(entry.shots, entry.games, entry.days, f, now, rounds),
      handicap: { index: handicap.index, rounds: handicap.rounds, counting: handicap.counting, of: handicap.of, history: handicap.history.slice(-40).map(({ t, diff, index }) => ({ t, diff, index })) },
      madeUp,
      // Skill points for made-up swings (sim/skills.mjs).
      skills: skillsOf(entry.games, entry.skills),
      sgBaseline: { choice, level, name: baselineName(choice, handicap.index) },
      // Which way each number is going over the period in view.
      trends: trendsReport({ shots: view.shots, rounds, games: view.games, from: start ? dayStartTime(start) : null, now, clubOrder: CLUB_ORDER }),
      // The two-week summary: this fortnight (or the one asked for).
      fortnight: fortnightFor(entry, { formats: f.formats, source: f.source, at: fortnight, now, level, hcp: byId }),
    },
    entry,
    view.shots,
  );
}

// The two-week summary (sim/fortnight.mjs) for a player's entry: a
// fortnight of what the page counts - the formats ticked and the days not
// left out, whatever period is picked above it. at: a day in the fortnight
// wanted. level: the strokes gained baseline's; hcp: each round's handicap
// differential, by id.
export function fortnightFor(entry, { formats, source, at = null, now = Date.now(), level = null, hcp = null } = {}) {
  const f = viewFilter({ period: "all", formats, source });
  const view = inView(entry.shots, entry.games, entry.days, f, now);
  // Only the rounds on the fortnights' days: working out every round is slow.
  const rounds = (days) => {
    const list = roundsInView(entry.shots, entry.games, entry.days, { period: "days", days, formats: f.formats, source: f.source }, now, { level });
    if (hcp) for (const r of list) if (hcp.has(r.id)) r.hcp = hcp.get(r.id);
    return list;
  };
  return fortnightReport({ shots: view.shots, games: view.games, rounds, at, now, clubOrder: CLUB_ORDER });
}

// Just the two-week summary, for stepping from one fortnight to another.
export function fortnightOnly(entry, { at = null, formats = null, source = null, sg = "mine", now = Date.now() } = {}) {
  const f = viewFilter({ formats, source });
  const handicap = handicapReport(roundsInView(entry.shots, entry.games, entry.days, { period: "all", formats: ["p", "r"] }, now));
  const level = baselineLevel(BASELINES.includes(sg) ? sg : "mine", handicap.index);
  return { name: entry.name, fortnight: fortnightFor(entry, { formats: f.formats, source: f.source, at, now, level, hcp: new Map(handicap.history.map((h) => [h.id, h])) }) };
}

// A player's handicaps, as their stats page has them: the real one (every
// practice and round-format course round on the launch monitor) and the mouse's and a
// controller's (sim/madeuphcp.mjs) - { handicap: { index, rounds },
// madeUp } - sent back to the phone with its stats (phonestats.mjs).
export function handicapsOf(entry, now = Date.now()) {
  const handicap = handicapReport(roundsInView(entry.shots, entry.games, entry.days, { period: "all", formats: ["p", "r"] }, now));
  const madeUp = madeUpHandicaps(roundsInView(entry.shots, entry.games, entry.days, { period: "all", formats: ["x"], source: "all" }, now));
  return { handicap: { index: handicap.index, rounds: handicap.rounds }, madeUp, skills: skillsOf(entry.games, entry.skills) };
}

// A player's line in the list of everyone with stats.
export const playerRow = (e) => ({ name: e.name, shots: e.shots.length, games: e.games.length, last: e.shots.at(-1)?.t ?? e.games.at(-1)?.t ?? null });
