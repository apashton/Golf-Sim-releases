// Memory by hole (docs/STEADY-FRAMES-PLAN.md, 1.0): at each tee, the page's
// memory, the shapes, pictures and shader programs on the graphics card,
// and - counted in the quiet moments (cardbytes.js) - the bytes on the
// card by what owns them and by which hole holds them (the one played, the
// one parked for its replay, the one built ahead). A report's Memory row
// said a round's memory rose (347 to 711 MB, report #647) and nothing said
// whether that was three holes held at once, the trees' shelves filling,
// or something never given back. This says whether a round has levelled
// off, and how much a hole adds.
//
// Pure: sizes and sums from numbers it's given.

// What owns bytes on the card, in the order a report lists them.
export const OWNERS = ["ground", "trees", "tufts and grass", "country picture", "sky", "shadow maps", "effects", "tree pictures", "water", "other"];
// Which hole holds them.
export const HOLDERS = ["playing", "parked", "built ahead", "shared"];
// The rows kept (a round's tees and a few more), and the largest unplaced
// names kept with a count.
export const ROWS_KEPT = 40;
export const UNPLACED_KEPT = 8;
// From which tee a round is judged to have levelled off (the first two
// fill the shelves and hold three holes for the first time), and what
// level means: the page's memory rising by less than this a hole on
// average, and the card's counts within this share of that tee's.
export const LEVEL_FROM = 3;
export const LEVEL_MB_A_HOLE = 10;
export const LEVEL_SHARE = 0.05;

// A shape's bytes on the card: its attributes' and its index's arrays
// (`sizes`: each one's byteLength).
export function shapeBytes(sizes = []) {
  let n = 0;
  for (const s of sizes) if (Number.isFinite(s) && s > 0) n += s;
  return n;
}

// A picture's bytes on the card: width x height (x depth, for a stack of
// them) x bytes a pixel - a third more with its smaller copies (mipmaps),
// and `samples` times over again where it's drawn smoothed (a render
// target's multisampled store beside the picture itself).
export function pictureBytes({ width = 0, height = 0, depth = 1, bytes = 4, mipmaps = false, samples = 0 } = {}) {
  const px = Math.max(0, Number(width) || 0) * Math.max(0, Number(height) || 0) * Math.max(1, Number(depth) || 1);
  const one = px * Math.max(0, Number(bytes) || 0);
  return Math.round(one * (mipmaps ? 4 / 3 : 1) + one * Math.max(0, Number(samples) || 0));
}

// Who owns a thing, from its names - its own first, then what it's part
// of, outwards (a mesh's name, userData.census, role or kind, as
// tools/lookshots.mjs --census groups them) - and whether it's part of a
// tree (under a group of crowns) or a picture rather than a shape.
// The first name that places it wins. With none: the hole's own ground and
// what stands on it, if it's part of a hole's group (`hole` - the game's
// ground meshes have no names), else "other".
const PLACES = [
  ["sky", /sky|cloud|sun\b|moon|stars?|pmrem|cubeuv|environment/i],
  ["country picture", /country|far ?sheet|far ?ground|backdrop|horizon|hills?\b|ridge|far ?woods/i],
  ["tufts and grass", /tuft|grass|nest|blade|clump|heather|gorse|bracken|reed|rush|fescue|wear|dressing|flowers?|bits\b/i],
  ["water", /water|pond|lake|burn|stream|sea\b|shore|mirror|reflection|ripple|foam/i],
  ["trees", /tree|crown|trunk|bough|branch|leaf|leaves|canopy|shrub|bush|thicket|wood\b|woods\b/i],
  ["ground", /ground|terrain|fairway|green|rough|sand|bunker|tee\b|path|apron|fringe|collar|cut\b|mown|splat|land|dune|links|relief|cup|hole\b|rock|wall|bridge|building|house|hotel|sign|fence|bench|post|decor|cart|buggy|marker/i],
];
export function ownerOf({ names = [], tree = false, picture = false, hole = false } = {}) {
  if (tree) return picture ? "tree pictures" : "trees";
  for (const n of names) {
    const name = String(n ?? "");
    if (!name) continue;
    for (const [owner, re] of PLACES) {
      if (!re.test(name)) continue;
      // (A tree's or a leaf's picture, by name: the atlases, the bark.)
      if (owner === "trees" && picture) return "tree pictures";
      return owner;
    }
  }
  return hole ? "ground" : "other";
}

// The count over what's on the card: each shape and picture once, however
// many meshes draw it or holes hold it (the first to claim it has it).
export class CardCount {
  constructor() {
    this.seen = new Set();
    this.owners = new Map();
    this.holders = new Map();
    this.unplaced = new Map();
    this.shapes = { n: 0, bytes: 0 };
    this.pictures = { n: 0, bytes: 0 };
    this.objects = 0;
  }

  // One more object looked at (for the count's own size).
  looked(n = 1) {
    this.objects += n;
  }

  has(id) {
    return this.seen.has(id);
  }

  // A shape (kind "shape") or a picture ("picture"), by an id of its own,
  // with its bytes, its owner (ownerOf) and which hole holds it. `name`:
  // what it was called, kept for the largest that no owner was found for.
  // False when it was counted already.
  add(kind, id, bytes, { owner = "other", holder = "playing", name = "" } = {}) {
    if (this.seen.has(id)) return false;
    this.seen.add(id);
    const b = Math.max(0, Number(bytes) || 0);
    const of = kind === "picture" ? this.pictures : this.shapes;
    of.n++;
    of.bytes += b;
    this.owners.set(owner, (this.owners.get(owner) ?? 0) + b);
    this.holders.set(holder, (this.holders.get(holder) ?? 0) + b);
    if (owner === "other") {
      const key = `${kind}: ${String(name || "unnamed").slice(0, 60)}`;
      this.unplaced.set(key, (this.unplaced.get(key) ?? 0) + b);
    }
    return true;
  }

  // { bytes, shapes: { n, bytes }, pictures: { n, bytes }, owners: { name:
  // bytes }, holders: { name: bytes }, unplaced: [[name, bytes]] the
  // largest with no owner found, objects }.
  result() {
    const inOrder = (map, order) => Object.fromEntries([...map].sort((a, b) => (order.indexOf(a[0]) < 0 ? order.length : order.indexOf(a[0])) - (order.indexOf(b[0]) < 0 ? order.length : order.indexOf(b[0]))));
    return {
      bytes: this.shapes.bytes + this.pictures.bytes,
      shapes: { ...this.shapes },
      pictures: { ...this.pictures },
      owners: inOrder(this.owners, OWNERS),
      holders: inOrder(this.holders, HOLDERS),
      unplaced: [...this.unplaced].sort((a, b) => b[1] - a[1]).slice(0, UNPLACED_KEPT),
      objects: this.objects,
    };
  }
}

const num = (v) => (Number.isFinite(Number(v)) && v !== null && v !== "" ? Number(v) : null);

export class MemLedger {
  constructor({ keep = ROWS_KEPT } = {}) {
    this.keep = keep;
    this.rows = [];
  }

  // A tee reached: hole (its number), at (the wall clock), and what's
  // known at once - heapMB (the page's memory), geometries and textures
  // (shapes and pictures on the card), programs (shader programs). The
  // row, for the card's bytes to be put on when they've been counted.
  tee({ hole = null, at = Date.now(), heapMB = null, geometries = null, textures = null, programs = null } = {}) {
    const row = { hole, at, heapMB: num(heapMB), shapes: num(geometries), pictures: num(textures), programs: num(programs), card: null };
    this.rows.push(row);
    if (this.rows.length > this.keep) this.rows.shift();
    return row;
  }

  // Which course a row's tee is on (its name) and whether that hole is a
  // mapped one (its ground from a real map: its heights cost more to ask
  // for - docs/STEADY-FRAMES-PLAN.md, 1.0a). A report heads its tables
  // with it.
  on(row, { course = null, mapped = null } = {}) {
    if (!row || !this.rows.includes(row)) return;
    if (course != null) row.course = String(course);
    if (mapped != null) row.mapped = !!mapped;
  }

  // The card's bytes counted for a row (a CardCount's result), and how
  // long after its tee (ms) - the count waits for a quiet moment.
  counted(row, result, at = Date.now()) {
    if (!row || !this.rows.includes(row)) return;
    row.card = { ...result, after: Math.max(0, Math.round(at - row.at)) };
  }

  // For a report: { rows, level } (levelOff).
  report() {
    return { rows: this.rows.map((r) => ({ ...r })), level: levelOff(this.rows) };
  }
}

// The courses a page's tees were on, in the order first played: [{ name,
// mapped }] - mapped true when every tee seen on it was a mapped hole,
// false when none was, "part" between.
export function coursesOf(rows = []) {
  const seen = new Map();
  for (const r of Array.isArray(rows) ? rows : []) {
    if (!r || r.course == null) continue;
    const c = seen.get(r.course) ?? { name: r.course, tees: 0, mapped: 0 };
    c.tees++;
    if (r.mapped) c.mapped++;
    seen.set(r.course, c);
  }
  return [...seen.values()].map((c) => ({ name: c.name, mapped: c.mapped === 0 ? false : c.mapped === c.tees ? true : "part" }));
}

// Whether a reading of the page's memory (performance.memory's
// usedJSHeapSize, bytes) is exact. Chrome without its precise-memory
// switch rounds it to three figures - a multiple of 10,000 bytes or more
// at any size the game runs at - and reads it again only every twenty
// minutes: a drop across one frame (the browser tidying memory) can't be
// seen then. An exact reading is a multiple of 10,000 one time in ten
// thousand. null for no reading.
export function exactMemory(bytes) {
  if (!Number.isFinite(bytes) || bytes <= 0) return null;
  return bytes % 10000 !== 0;
}

// Whether a round's memory has levelled off, from its tees' rows:
//   tees     how many rows it's judged on (from the LEVEL_FROM-th)
//   heapMB   the page's memory added a hole, on average, over those
//   shapes, pictures, cardMB   the same for the card's counts and bytes
//   level    true when the page adds under LEVEL_MB_A_HOLE a hole and the
//            card's shapes and pictures end within LEVEL_SHARE of where
//            they stood at that tee; false when not; null with too few
//            tees to say (fewer than two from the LEVEL_FROM-th on).
export function levelOff(rows = []) {
  const from = (Array.isArray(rows) ? rows : []).slice(LEVEL_FROM - 1);
  if (from.length < 2) return { tees: from.length, level: null };
  const first = from[0];
  const last = from.at(-1);
  const holes = from.length - 1;
  const per = (a, b) => (num(a) === null || num(b) === null ? null : Math.round(((b - a) / holes) * 10) / 10);
  const mb = (r) => (r?.card ? r.card.bytes / 1e6 : null);
  const within = (a, b) => num(a) === null || num(b) === null || a <= 0 || (b - a) / a <= LEVEL_SHARE;
  const heapMB = per(first.heapMB, last.heapMB);
  return {
    tees: from.length,
    heapMB,
    shapes: per(first.shapes, last.shapes),
    pictures: per(first.pictures, last.pictures),
    cardMB: per(mb(first), mb(last)),
    level: (heapMB === null || heapMB < LEVEL_MB_A_HOLE) && within(first.shapes, last.shapes) && within(first.pictures, last.pictures),
  };
}
