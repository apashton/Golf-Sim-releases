// The Tour's friends board (relay/worker.mjs /tour/friends, docs/TOUR.md):
// the people in your match ladders and seasons by post - "found from what
// this bay already keeps, no friends list to manage" (docs/TOUR-PLAN.md) -
// and those you've finished a hole with in an online round in the last 90
// days (sim/tourmeet.mjs: a round's tag, linked on the relay).
// The game sends its memberships - each online ladder's or season's code
// and this bay's key there, as it sends them to the ladder itself - and
// the relay links each to the account and says back the boards of
// everyone linked in them, the people met online with them. Pure: the hub
// sends what this works out.

import { same } from "./tourmeet.mjs";

// At most this many sent at once (the relay asks no more).
export const FRIEND_CIRCLES = 24;

// This bay's online match ladders and seasons by post played as the
// signed-in account's player (a ladder played as another of the PC's
// players isn't this account's - it's never linked to it): [{ kind, code,
// key }]. None without a player.
export function tourCircles({ ladders = [], seasons = [] } = {}, player = null) {
  if (typeof player !== "string" || !player.trim()) return [];
  const out = [];
  for (const L of ladders ?? []) {
    const o = L?.online;
    if (o?.code && o.key && same(o.me?.name, player)) out.push({ kind: "ladder", code: o.code, key: o.key });
  }
  for (const S of seasons ?? []) if (S?.code && S.key && same(S.view?.me?.name, player)) out.push({ kind: "season", code: S.code, key: S.key });
  return out.slice(0, FRIEND_CIRCLES);
}

// What the friends board says above its boards: how many friends it has
// (others linked), from how many groups (circles), and how many of them
// met in an online round (met). (A friend with no go this week is counted
// but isn't on the boards: it never promises names.)
export function friendsLine({ count = 0, circles = 0, met = 0 } = {}) {
  if (!circles && !met) return "You're not in an online ladder or a season by post, and haven't finished a hole in an online round with anyone on the Tour lately - your friends board is the people in those.";
  if (!count) return "Nobody from your ladders, seasons or online rounds is on it yet - each shows once their A² Golf is up to date and they've looked at the Tour signed in.";
  return `${count} ${count === 1 ? "friend" : "friends"} from your online ladders, seasons by post and online rounds - places among you${count === 1 ? " two" : ""}.`;
}
