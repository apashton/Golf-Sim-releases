// The recording's picture's layout worked out once, while nothing it's
// worked out from changes (docs/STEADY-FRAMES-PLAN.md 1.9b, remedy (a)).
// Recording at 60 frames a second, every frame is laid out, and on the
// owner's PC a picture's layout took 3.27 ms of the page's time - 1.94 of
// it "the rest of the layout" (report #766): under the scenes' look, where
// each layer's box goes (compositor.js boxesOf) and the sizes of its words
// (statFits, lineFits), all worked out afresh every frame from the same
// layers, the same look, the same size and the same words. Now they're
// worked out again only when one of those changes: the layout or the look,
// the picture's size, which layers are shown and how faded each is, and
// the game's words (fetched four times a second: compositor.js INFO_MS).
// The picture's the same - what's worked out from the same inputs is the
// same - and the words' sizes a quarter of a second behind at most.
//
// Pure: the key that says whether anything's changed.

// Each object's own number, for its part of a key (the same object is the
// same layout, the same words): weakly held, so nothing's kept alive by it.
const ids = new WeakMap();
let next = 1;
function idOf(o) {
  if (o == null || typeof o !== "object") return "-";
  let id = ids.get(o);
  if (id == null) ids.set(o, (id = next++));
  return id;
}

// How faded a layer is, to this many steps (a fade's in-between alphas a
// box's plate and frame are drawn with: steps of a quarter of a percent
// can't be told apart in the picture).
export const ALPHA_STEPS = 400;

// The key for a layout worked out from these - or null when it shouldn't
// be kept at all: the designer's preview, whose layers are changed in
// place as they're dragged (a key of the same objects wouldn't see it).
//   layout: the layout drawn (its object); look: the look's spec (its key);
//   W, H: the picture's size; shown: [{ layer, alpha }] in draw order;
//   data: the game's words now (its object: a new one each fetch).
export function laidOutKey({ layout = null, look = null, W = 0, H = 0, shown = [], data = null, preview = false } = {}) {
  if (preview) return null;
  let key = `${idOf(layout)}|${look?.key ?? idOf(look)}|${W}x${H}|${idOf(data)}`;
  for (const { layer, alpha } of shown) key += `|${layer?.id}:${Math.round((Number(alpha) || 0) * ALPHA_STEPS)}`;
  return key;
}
