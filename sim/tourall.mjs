// The Tour's boards with everybody on one (the owner, 6 December 2026:
// "have your launch monitor, have your mouse, finger and controller, but
// also have everybody combined, just so you can see against anybody who's
// been playing").
//
// The Tour keeps a board for each division - launch monitors, and the
// mouse, a finger or a controller (sim/tour.mjs DIVISIONS) - and the relay
// sends each one's top places. All together is those put on one board
// here, in the game: nothing new is kept or asked of the relay, a score
// still counts on its own division's board alone, and its place there is
// what wins. So this is a third way to look, beside the two.
//
// A place on the joint board is exact wherever it's shown: a board's entry
// has its place among its own, and the other board lists its best in
// order, so how many of them are better is counted - or, when every one
// listed is better and there are more unlisted, not known, and the entry's
// left off (it's below all of those anyway).

import { DIVISIONS, DIVISION_ORDER, goodDivision } from "./tour.mjs";

export const ALL = "all";
// What can be looked at: each division, then all together.
export const VIEW_ORDER = [...DIVISION_ORDER, ALL];
export const VIEWS = {
  ...DIVISIONS,
  [ALL]: { name: "All together", line: "Everyone who's played, however they swing - launch monitors and the mouse, a finger or a controller on one board" },
};
export const goodView = (v) => v === ALL || goodDivision(v);
// A division's name beside a player on the joint board.
export const DIVISION_TAGS = { monitor: "monitor", swing: "swing" };

const better = (a, b, low) => (low ? a < b : a > b);

// How many on a board beat a score - null when it can't be told (every
// place listed beats it, and the board has more than it lists).
export function beating(board, score, { low = false, by = "score" } = {}) {
  const top = board?.top ?? [];
  const n = top.filter((e) => better(e[by], score, low)).length;
  const whole = (board?.count ?? top.length) <= top.length;
  return n < top.length || whole ? n : null;
}

// A place among everyone, from a place on its own board and the other
// boards - or null where it can't be told.
export function placeTogether(place, score, others, opts = {}) {
  if (!Number.isFinite(place)) return null;
  let at = place;
  for (const board of others) {
    const n = beating(board, score, opts);
    if (n == null) return null;
    at += n;
  }
  return at;
}

// Boards by division as one: { count, top: [entry with its place among
// everyone, from (its division), index (where it is on its own board) and
// own (its place there)] }, best first. low: fewer is better (the round);
// by: what's compared (the season's is total).
export function together(byDivision, { low = false, by = "score" } = {}) {
  const boards = DIVISION_ORDER.map((d) => [d, byDivision?.[d] ?? { count: 0, top: [] }]);
  const top = [];
  let count = 0;
  for (const [d, board] of boards) {
    count += board.count ?? 0;
    const others = boards.filter(([o]) => o !== d).map(([, b]) => b);
    (board.top ?? []).forEach((e, index) => {
      const place = placeTogether(e.place, e[by], others, { low, by });
      if (place != null) top.push({ ...e, place, from: d, index, own: e.place });
    });
  }
  // (Level: in the divisions' order, then as each board had them.)
  top.sort((a, b) => a.place - b.place || DIVISION_ORDER.indexOf(a.from) - DIVISION_ORDER.indexOf(b.from) || a.index - b.index);
  return { count, top };
}

// A view's board from the boards by division: a division's own, each entry
// marked with where it's from, or all together.
export function boardFor(byDivision, view, opts = {}) {
  if (view === ALL) return together(byDivision, opts);
  const b = byDivision?.[view] ?? { count: 0, top: [] };
  return { count: b.count ?? 0, top: (b.top ?? []).map((e, index) => ({ ...e, from: view, index, own: e.place })) };
}

// The other divisions' boards, for placing one division's score among all.
export const otherBoards = (byDivision, division) => DIVISION_ORDER.filter((d) => d !== division).map((d) => byDivision?.[d] ?? { count: 0, top: [] });
