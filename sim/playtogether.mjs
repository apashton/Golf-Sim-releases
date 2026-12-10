// Play together: a scramble with everyone on one team (sim/teams.mjs) -
// the friends playing the course rather than each other. The Online tab's
// Play together hosts one (netplay.js; the owner, 8 December 2026: "a fun
// way to get people playing together not against each other"); at the bay
// it's a scramble with everyone on Team A. Its score is the team's against
// par, and the best together on a course - kept with its rounds
// (server/courses.mjs, sim/pocketserver.mjs) - is the score to beat next
// time. Pure.

import { teamsOf } from "./teams.mjs";

// Everyone on one team in a scramble, two players or more.
export function isTogether(format, teamOf) {
  return format === "scramble" && Array.isArray(teamOf) && teamOf.length >= 2 && teamsOf(teamOf).length === 1;
}

// n players, everyone on Team A.
export const oneTeam = (n) => Array.from({ length: Math.max(0, Math.floor(n) || 0) }, () => 0);

// "8 under par", "level par", "1 over par".
export function parWords(toPar) {
  if (!Number.isFinite(toPar) || toPar === 0) return "level par";
  return `${Math.abs(toPar)} ${toPar < 0 ? "under" : "over"} par`;
}

// A hole's score in words: "an eagle", "a birdie", "a par", "a bogey".
const HOLE = { "-3": "an albatross", "-2": "an eagle", "-1": "a birdie", 0: "a par", 1: "a bogey", 2: "a double bogey" };
export const holeName = (toPar) => HOLE[toPar] ?? (toPar < 0 ? `${-toPar} under` : `${toPar} over`);

// The round's title: "64 together - 8 under par" ("net 60" with
// handicaps), "after 9 holes" for a round that stopped short.
export function togetherTitle({ total, toPar, net = false, played = 0, holes = played } = {}) {
  if (!played) return "Round complete";
  const short = played < holes ? ` after ${played} hole${played === 1 ? "" : "s"}` : "";
  return `${net ? "net " : ""}${total} together - ${parWords(toPar)}${short}`;
}

// A hole finished together: "A birdie together - 3 under par so far".
export function togetherHole(score, par, toPar) {
  const words = holeName(score - par);
  return `${words[0].toUpperCase()}${words.slice(1)} together - ${parWords(toPar)} so far`;
}

// A course's best rounds from its rounds as kept ({ total, complete, name,
// together }): its best round of anyone's own (best, bestBy - a round
// together isn't one), and its best together (bestTogether,
// bestTogetherBy). Only finished rounds count.
export function courseBests(rounds) {
  const full = (Array.isArray(rounds) ? rounds : []).filter((r) => r?.complete && Number.isFinite(r.total));
  const out = {};
  const best = (list) => (list.length ? list.reduce((a, r) => (r.total < a.total ? r : a)) : null);
  const own = best(full.filter((r) => !r.together));
  const both = best(full.filter((r) => r.together));
  out.best = own?.total ?? null;
  if (own?.name) out.bestBy = own.name;
  if (both) {
    out.bestTogether = both.total;
    if (both.name) out.bestTogetherBy = both.name;
  }
  return out;
}

// What the round's end says to beat next time, from the best together
// before it (courseBests' bestTogether, bestTogetherBy) and this round's
// total (finished: every hole played). null when there's nothing to say.
export function bestTogetherWords(before, total, finished) {
  const prev = Number.isFinite(before?.bestTogether) ? before.bestTogether : null;
  const by = before?.bestTogetherBy ? ` (${before.bestTogetherBy})` : "";
  if (!finished || !Number.isFinite(total)) return prev == null ? null : `Best together here: ${prev}${by}`;
  if (prev == null) return "Your first round together here - the score to beat next time";
  if (total < prev) return `A new best together here - ${prev - total} better than the ${prev}${by}`;
  if (total === prev) return `Level with the best together here, ${prev}${by}`;
  return `Best together here: ${prev}${by} - ${total - prev} to find next time`;
}

// Said as a round together starts: who picks, and the score to beat.
export function togetherStartWords(captain, before) {
  const pick = captain ? `${captain} picks the ball` : "the first named picks the ball";
  const prev = Number.isFinite(before?.bestTogether) ? before.bestTogether : null;
  return `Playing together: everyone hits, ${pick}${prev == null ? "" : ` - the best together here is ${prev}, the score to beat`}`;
}
