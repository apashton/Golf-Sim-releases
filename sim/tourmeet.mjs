// The Tour's friends from online rounds (docs/TOUR.md "Your friends"): the
// people you've finished a hole with in an online round.
//
// The host gives each course round a random tag of its own (netgame.mjs
// start's meet: 32 hex, made from nothing about anyone), which goes to
// every bay in the game - through the relay, only to the bays let in, never
// in the changes the room hands every connection (net/relayplay.mjs
// changed()). Bays never exchange accounts or
// Tour ids: a bay signed in to the Tour, once its account's own player has
// finished a hole that a player of another bay finished too, sends the
// relay its own login and that tag (net/tourhub.mjs meetFrom), and the
// relay links the accounts that sent the same tag (relay/tourmet.mjs).
// Pure: this works out when a bay may.

import { MEET_TAG } from "./netgame.mjs";

// The same player's name: case and spaces either side aside (as the
// account's player is matched everywhere - sim/tourfriends.mjs).
export const same = (a, b) => typeof a === "string" && typeof b === "string" && a.trim().toLowerCase() === b.trim().toLowerCase();

// A player finished hole h, with a score (a scramble team-mate's holed ball
// finishes it for the whole team: netgame.mjs).
const doneOn = (g, id, h) => {
  const at = g?.progress?.[id]?.[h];
  return !!at?.done && Number.isFinite(at.score);
};

// The round's tag: a course round's, when it's a good one - none for
// putting, chipping, a challenge or golf pong, nor after the lobby (which
// clears the round).
function tagOf(g) {
  const r = g?.round;
  if (!r || (r.mode ?? "course") !== "course") return null;
  return typeof r.meet === "string" && MEET_TAG.test(r.meet) ? r.meet : null;
}

// Some hole finished by one of `mine` and one of `others`.
function shared(g, mine, others) {
  const holes = Number.isInteger(g.round.holes) && g.round.holes > 0 ? g.round.holes : 0;
  for (let h = 0; h < holes; h++) if (mine.some((p) => doneOn(g, p.id, h)) && others.some((p) => doneOn(g, p.id, h))) return true;
  return false;
}
const othersOf = (g, bay) => (Array.isArray(g.players) ? g.players : []).filter((p) => p?.bay && p.bay !== bay);

// The cheap look first, before any login: a hole finished by one of this
// bay's players and one of another bay's, in a round with a tag.
export function metHole(g, bay) {
  if (!tagOf(g) || typeof bay !== "string" || !bay) return false;
  const mine = (g.players ?? []).filter((p) => p?.bay === bay);
  return shared(g, mine, othersOf(g, bay));
}

// The round's tag to send for the signed-in account's player (its name:
// the login's player) at this bay - { meet } once that player has finished
// a hole another bay's player finished too, else null. (Not "ended": a
// round played to the end still counts until the lobby.)
export function meetDue(g, bay, player) {
  const meet = tagOf(g);
  if (!meet || typeof bay !== "string" || !bay || typeof player !== "string" || !player.trim()) return null;
  const me = (g.players ?? []).filter((p) => p?.bay === bay && same(p.name, player));
  if (!me.length) return null;
  return shared(g, me, othersOf(g, bay)) ? { meet } : null;
}
