// A panel over the picture opened below the top bar, so the bar stays in
// reach above it (Home, the Tour's panel, the Online panel) - in the game's
// page, where the bar is one box, and in the controls window with the
// screens separate, where Arrange draws it as two (its halves: header.topbar
// is display: contents there, and has no box of its own to measure).
// Where it starts is sim/belowbar.mjs barBottom.

import { barBottom } from "./sim/belowbar.mjs";

// The boxes the page's top bar is drawn as, as they are on screen.
export function barRects(doc) {
  const bar = doc?.querySelector("header.topbar");
  if (!bar) return [];
  const own = bar.getBoundingClientRect();
  const boxes = own.height > 0 ? [bar] : [...bar.querySelectorAll(".bar-group")];
  return boxes.filter((b) => b.checkVisibility?.() !== false).map((b) => b.getBoundingClientRect());
}

// The panel's top set under the bar (its own top again if there's no bar at
// the top to keep clear). gap: room left between them.
export function placeBelowBar(el, { gap = 0 } = {}) {
  const doc = el.ownerDocument;
  const win = doc?.defaultView;
  el.style.top = "";
  // (Marked, so it's placed again when the bar changes while it's up.)
  if (el.dataset) el.dataset.belowBar = String(gap);
  if (!win) return null;
  const was = parseFloat(win.getComputedStyle(el).top) || 0;
  const top = barBottom(barRects(doc), win.innerHeight, { gap, was });
  if (top != null) el.style.top = `${top}px`;
  return top;
}

// Every panel up below the bar placed again: the bar changed while it was
// up (the control centre's strip grown to two lines, the window opened
// small and then filled the screen) - else it was left part over the bar,
// or with a band of the boxes behind showing above it (the owner, 19
// December 2026: "still some artifacts in the background that eventually
// disappeared").
export function placeAgain(doc) {
  for (const el of doc?.querySelectorAll?.("[data-below-bar]") ?? []) {
    if (!el.hidden) placeBelowBar(el, { gap: Number(el.dataset.belowBar) || 0 });
  }
}
