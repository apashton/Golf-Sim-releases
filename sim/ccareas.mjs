// The control centre's fixed areas (arrange.js): every box in a tray of its
// own that never moves, rather than boxes dragged anywhere (the owner, 18
// December 2026: "take away the customization, but just make everything
// fit on screen correctly ... the main thing should stick in these trays",
// with the customising in the drawers down each side, and "the recording
// screen can always be down in that left-hand corner").
//
//   left    This shot at its head, the messages below it, the Game screen
//           box (the game or the recording) at its foot - the left-hand
//           corner
//   middle  the mode's box: the mode's own boxes (sim/modebox.mjs)
//   right   the rest for every mode - the Last shot's numbers, the cameras,
//           a number on its own - one under another; on a window too narrow
//           for three areas, they go down the left between This shot and
//           the messages
//
// Each area is inside the room between the drawers' tabs and below the
// strip, round the blank area (a webcam hanging over the screen), and no
// two overlap. Pure, for the page and the tests.

import { GAP, MIN_H, overlaps } from "./arrange.mjs";

// The left and right areas' widths: a share of the room between the
// drawers' tabs, no narrower than least, no wider than most. The middle is
// never narrower than middle; below that there's no right area.
export const AREAS = { share: 0.23, least: 240, most: 440, middle: 440 };

// The room an area has once the blank area is out of it: a blank area that
// starts in its top half takes the top off it, one lower down the foot.
export function clearOfBlank(r, blank, gap = GAP) {
  if (!blank || !overlaps(r, blank)) return r;
  const mid = r.y + r.h / 2;
  if (blank.y <= mid) {
    const y = Math.min(r.y + r.h - MIN_H, blank.y + blank.h + gap);
    return { ...r, y, h: r.y + r.h - y };
  }
  return { ...r, h: Math.max(MIN_H, blank.y - gap - r.y) };
}

// Where the areas are.
//   room   { x, y, w, h } between the drawers' tabs, below the strip
//   blank  the blank area in pixels, or null
//   side   whether there are boxes for the right area
// Returns { left, middle, right } - right null when there's nothing for it
// or no room (side boxes then go down the left).
export function placeAreas({ room, blank = null, side = true, gap = GAP }) {
  const inner = { x: room.x + gap, y: room.y + gap, w: Math.max(1, room.w - 2 * gap), h: Math.max(1, room.h - 2 * gap) };
  const width = Math.round(Math.min(AREAS.most, Math.max(AREAS.least, inner.w * AREAS.share)));
  const three = side && inner.w - 2 * (width + gap) >= AREAS.middle;
  const lw = Math.min(width, Math.max(1, (inner.w - gap) / 2));
  const left = { x: inner.x, y: inner.y, w: lw, h: inner.h };
  const right = three ? { x: inner.x + inner.w - width, y: inner.y, w: width, h: inner.h } : null;
  const mx = left.x + left.w + gap;
  const middle = { x: mx, y: inner.y, w: (right ? right.x - gap : inner.x + inner.w) - mx, h: inner.h };
  const clear = (r) => (r ? clearOfBlank(r, blank, gap) : null);
  return { left: clear(left), middle: clear(middle), right: clear(right) };
}

// How much taller the first of the mode's boxes can be drawn, down to the
// foot of the middle: nothing where another box is under it.
//   first   { x, y, w, h } as it's placed
//   others  the other boxes' rectangles
//   foot    the middle's foot
export function roomToGrow(first, others, foot, gap = GAP) {
  const under = others.some((r) => r.x < first.x + first.w - 0.5 && r.x + r.w > first.x + 0.5 && r.y > first.y);
  return under ? 0 : Math.max(0, foot - gap - (first.y + first.h));
}

// Boxes one under another in an area, each as tall as what's in it where
// they all fit; where they don't, the tallest held shorter (each the same
// share of what's left, none below MIN_H), scrolling what's left inside it.
//   items  [{ id, h, grow, foot, keep }] top to bottom - h what's in it
//          needs; grow: takes what room is left over (the messages); foot:
//          sits at the area's foot (the Game screen box), after the rest;
//          keep: held to its height before the others are (a picture);
//          squeeze: the height it gives way to first, before any other
//          box is cut (the messages: Now is read, the messages scroll)
//   area   { x, y, w, h }
// Returns { id: { x, y, w, h, held } } - held: shorter than it needs.
// A picture's box gives way to no less than this share of its height.
export const KEEP_LEAST = 0.6;

export function stackArea(items, area, gap = GAP) {
  const out = {};
  if (!items.length) return out;
  const order = [...items.filter((i) => !i.foot), ...items.filter((i) => i.foot)];
  const room = Math.max(0, area.h - gap * (order.length - 1));
  const want = Object.fromEntries(order.map((i) => [i.id, Math.max(MIN_H, i.h)]));
  const total = order.reduce((s, i) => s + want[i.id], 0);
  const h = { ...want };
  if (total > room) {
    // The pictures first, held to at most half the area between them;
    // then the rest share what's left, the shorter ones as they are.
    const kept = order.filter((i) => i.keep);
    const keptWant = kept.reduce((s, i) => s + want[i.id], 0);
    const keptRoom = Math.min(keptWant, room / 2);
    for (const i of kept) h[i.id] = Math.max(MIN_H, keptWant ? (want[i.id] * keptRoom) / keptWant : 0);
    // Those that give way first, to their least; then the pictures, to
    // KEEP_LEAST of theirs - so the others aren't cut (the owner's
    // screenshots, 19 December 2026: Now cut off mid-sentence at 1366 x 768).
    const sum = (list, of) => list.reduce((t, i) => t + of(i), 0);
    const give = order.filter((i) => !i.keep && Number.isFinite(i.squeeze));
    for (const i of give) want[i.id] = Math.max(MIN_H, Math.min(want[i.id], i.squeeze));
    const others = order.filter((i) => !i.keep);
    const over = sum(kept, (i) => h[i.id]) + sum(others, (i) => want[i.id]) - room;
    const canGive = sum(kept, (i) => Math.max(0, h[i.id] - Math.max(MIN_H, i.h * KEEP_LEAST)));
    if (over > 0 && canGive > 0) {
      const k = Math.min(1, over / canGive);
      for (const i of kept) h[i.id] -= k * Math.max(0, h[i.id] - Math.max(MIN_H, i.h * KEEP_LEAST));
    }
    const rest = others;
    let left = room - kept.reduce((s, i) => s + h[i.id], 0);
    let open = [...rest].sort((a, b) => want[a.id] - want[b.id]);
    while (open.length) {
      const fair = left / open.length;
      const small = open.filter((i) => want[i.id] <= fair);
      if (!small.length) {
        for (const i of open) h[i.id] = Math.max(MIN_H, fair);
        break;
      }
      for (const i of small) {
        h[i.id] = want[i.id];
        left -= want[i.id];
      }
      open = open.filter((i) => !small.includes(i));
    }
    // (What's left over after giving way: back to the one that grows.)
    const spare = room - sum(order, (i) => h[i.id]);
    const grow = order.find((i) => i.grow);
    if (grow && spare > 0.5) h[grow.id] += spare;
  } else {
    const grow = order.find((i) => i.grow);
    if (grow) h[grow.id] += room - total;
  }
  // Down from the top; the foot's boxes up from the foot.
  let y = area.y;
  for (const i of order.filter((x) => !x.foot)) {
    out[i.id] = { x: area.x, y, w: area.w, h: h[i.id], held: h[i.id] < i.h - 0.5 };
    y += h[i.id] + gap;
  }
  let foot = area.y + area.h;
  for (const i of order.filter((x) => x.foot).reverse()) {
    foot -= h[i.id];
    out[i.id] = { x: area.x, y: foot, w: area.w, h: h[i.id], held: h[i.id] < i.h - 0.5 };
    foot -= gap;
  }
  return out;
}

// The fixed trays' text size in the mode's box: by its width alone (a
// 1920-wide window's middle, about 1000 across, at 1.1), so it's the same
// in every moment - never sized to what's showing.
export const STEADY_ZOOM = { at: 1000, z: 1.1, least: 0.9, most: 1.3 };
export const steadyZoom = (w) => Math.round(Math.min(STEADY_ZOOM.most, Math.max(STEADY_ZOOM.least, (w / STEADY_ZOOM.at) * STEADY_ZOOM.z)) * 100) / 100;

// The game's (or the recording's) box in the bottom-left quarter of the
// window (the owner, 19 December 2026: "can we place the game/recording
// view there, and always use that quarter of the screen"): from the left
// area's left edge to the window's middle, as tall as its picture at 16:9
// with its heading - shorter, and narrower with it, where Now above it
// would be left less than nowLeast (never below half the left area's
// height for Now's sake), and never narrower than the left area.
//   room     the room below the strip (placeAreas' room)
//   left     the left area
//   head     the box's heading's height over its picture
//   nowLeast the height Now and the latest messages want above it
export function gameQuarter({ room, left, head = 52, nowLeast = 0, gap = GAP }) {
  const foot = left.y + left.h;
  const wide = Math.max(left.w, Math.round(room.x + room.w / 2 - gap / 2 - left.x));
  const most = Math.max(MIN_H, left.h - Math.min(Math.max(0, nowLeast), left.h / 2) - gap);
  let w = wide;
  let h = Math.round((w * 9) / 16) + head;
  if (h > most) {
    h = Math.round(most);
    w = Math.max(left.w, Math.round(((h - head) * 16) / 9));
  }
  return { x: left.x, y: foot - h, w, h };
}
