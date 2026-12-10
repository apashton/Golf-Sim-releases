// The few either side of you on a Tour board (docs/TOUR-PLAN.md: "a board
// shows the top 20 and your place as a number; at 143rd that's nobody you
// can catch"). The relay sends, with an account's own places, the two
// above and the two below it on each board (sim/tour.mjs nearView; the
// season's from relay/tourseason.mjs seasonMine): this says which of them
// the Tour panel draws under the board's top places, and whether there's a
// gap between - none at all when the player's own row is among the top
// places already shown.
//
// A board's shown rows are the top of its order, and each near row says
// where it stands in that order (n, 1 first): one at or above the last
// shown is among them. Where that can't be had (the few put among every
// division's, All together - nearTogether), a near row with a better place
// than the last shown is among them, and one level with it may be (a tie
// across the line), told by its name and score.

import { placeTogether } from "./tourall.mjs";

// shown: the rows drawn ([{ place, name, [by] }], the top of the order,
// best first); near: the relay's few ([{ n, place, name, [by], you }]). by:
// what's compared ("score", the season's "total"). -> { gap: someone's
// between the last shown and the first of these, rows: [near rows to draw
// under the top] }.
export function nearRows(shown, near, { by = "score" } = {}) {
  if (!Array.isArray(near) || !near.length) return { gap: false, rows: [] };
  const list = Array.isArray(shown) ? shown : [];
  if (near.every((e) => Number.isInteger(e.n))) {
    const me = near.find((e) => e.you);
    if (!me || me.n <= list.length) return { gap: false, rows: [] };
    const rows = near.filter((e) => e.n > list.length);
    return { gap: rows[0].n - 1 > list.length, rows };
  }
  const last = list.length ? list[list.length - 1].place : 0;
  const has = (e) => list.some((s) => s.place === e.place && s.name === e.name && s[by] === e[by]);
  const you = near.find((e) => e.you);
  if (!you || has(you)) return { gap: false, rows: [] };
  const rows = near.filter((e) => e.place > last || (e.place === last && !has(e)));
  // (Better than the first of them: place - 1 of the board. More than are
  // shown: some aren't, between.)
  return { gap: rows.length > 0 && rows[0].place - 1 > list.length, rows };
}

// The few as they stand on the joint board (All together - sim/tourall.mjs):
// each row's place among everyone, where it can be told (a row that can't
// be is left out), and its division. others: the other divisions' boards.
export function nearTogether(near, from, others, opts = {}) {
  if (!Array.isArray(near)) return null;
  const by = opts.by ?? "score";
  const rows = [];
  for (const e of near) {
    const place = placeTogether(e.place, e[by], others, opts);
    // (Its place in its own division's order says nothing of the joint one.)
    const { n: _n, ...row } = e;
    if (place != null) rows.push({ ...row, place, from, own: e.place });
  }
  return rows;
}
