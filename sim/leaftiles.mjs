// Small leaves at one size on every tree (the owner, 3 December 2026:
// "Having a texture with multiple small leaves on the triangle plane,
// rather than big leaves being drawn to help the improvement of the tree
// looks without resource spiking").
//
// A leaf card showed its kind's whole leaf picture (a cluster of leaves,
// clear round its edge), so a leaf was as big as its card - and cards run
// from a fifth of a metre to eleven (a shrub's to a far oak's). Now a card
// shows its picture as many times over as it's big: its leaves keep one
// size on the ground whatever the card's. No triangle, no draw and no
// picture more: four bytes a corner say how many (look/leaftiles.js reads
// them in the leaf cards' shader, and the shadows' the same).
//
// Here, the sums: how big a kind's cluster is, how many a card or a shoot
// end shows, and the four bytes. Nothing drawn.

// Each picture's leaf cards' middle size before this (metres, measured on
// Arrowmill Park's 13th, Medium): a cluster is SHARE of it across.
export const MIDDLE = Object.freeze({ pine: 1.23, leaf: 0.68, plane: 0.7, birch: 0.39, willowleaf: 0.49, poplar: 0.53, bush: 0.31, oak: 1.07, chestnut: 1.53, chestnutwhorl: 1.53, spruce: 1.06, beech: 1.31, hawthorn: 0.45, scots: 0.95, cedar: 0.95, holly: 0.43 });
export const SHARE = 0.6;
// A card takes another cluster across once it's this far over a whole
// number of them: a leaf is 0.6 - 1.25 of the size meant (the owner, of the
// odd big ones: "granted there will be some small variances between sizes,
// but they stick out").
export const OVER = 0.25;
// The most across one card (a byte's worth is far more than any card has).
export const MOST = 60;

// How big a picture's cluster is drawn, metres across.
export const leafSpan = (picture) => (MIDDLE[picture] ?? 1) * SHARE;

// How many clusters a card `w` by `h` metres shows across and up: [0, 0]
// where it shows its picture once, as it always did.
export function cardCount(w, h, span) {
  const n = (v) => Math.min(MOST, Math.max(1, Math.ceil(v / span - OVER)));
  const [ku, kv] = [n(w), n(h)];
  return ku * kv === 1 ? [0, 0] : [ku, kv];
}

// How many a shoot end shows across (look/shootends.js: round, its rim `R`
// metres from its middle): an odd number, so one cluster sits on its
// middle - 0 where it shows its picture once.
export function endCount(R, span) {
  const k = Math.min(MOST - 1, 2 * Math.round(((2 * R) / span - 1) / 2) + 1);
  return k >= 3 ? k : 0;
}

// A card's own seed from where it is (0 - 255): the same every time it's
// made, so a tree's leaves don't change between visits.
export function seedAt(x, y, z) {
  const s = Math.sin(x * 12.9898 + y * 78.233 + z * 37.719) * 43758.5453;
  return Math.floor((s - Math.floor(s)) * 256) & 255;
}

// The four bytes a corner carries: clusters across, up, its seed, and 1
// where it's round (a shoot end: only the clusters inside its rim drawn).
export const TILE_BYTES = 4;
export const tileBytes = (ku, kv, seed, round = false) => [ku, kv, seed & 255, round ? 1 : 0];

// Which of a round shape's clusters are drawn: the one in column `i`, row
// `j` of `k` across (its row shifted half a cluster where `shifted`) is,
// when it sits inside the rim. As the shader has it (look/leaftiles.js).
export const END_RIM = 0.47;
export const END_REACH = 0.4;
export function endShows(i, j, k, shifted = false) {
  const x = (i + 0.5 - (shifted ? 0.5 : 0)) / k - 0.5;
  const y = (j + 0.5) / k - 0.5;
  return Math.hypot(x, y) + END_REACH / k <= END_RIM;
}
