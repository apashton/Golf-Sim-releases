// Where a panel over the picture starts so the top bar stays above it, in
// reach (Home, the Tour's and Online's panels: the bar is how you get
// around - docs/MENU-BUILD.md session 3). The bar is one box in the game's
// own page; in the controls window, arranged, it's two (its halves, each a
// box of its own, placed by Arrange) - so this takes the boxes it's drawn
// as and starts under the lowest of those at the top of the window.
//
// Pure: given the boxes' rectangles ({ top, bottom }) and the window's
// height, the top in pixels - or null when there's no bar at the top to
// keep clear (hidden, folded away, or arranged further down the window).

// The bar's at the top when it's all in the window's top third (a half
// arranged lower down is left to be covered, as any other box is).
export const TOP_SHARE = 1 / 3;

// gap: room between the bar and the panel; was: the panel's own top, kept
// if it's lower (a blank area at the window's top, say).
export function barBottom(rects = [], height = 0, { gap = 0, was = 0 } = {}) {
  if (!(height > 0)) return null;
  const limit = height * TOP_SHARE;
  const shown = rects.filter((r) => r && r.bottom > r.top && r.bottom > 0 && r.top < limit);
  const atTop = shown.filter((r) => r.bottom <= limit);
  if (!atTop.length) return null;
  return Math.round(Math.max(was, Math.max(...atTop.map((r) => r.bottom)) + gap));
}
