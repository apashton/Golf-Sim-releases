// The clubhouse (sim/buildings.mjs CLUBHOUSE): the club's own building,
// behind the practice greens' hole and past a designed course's last
// green. An Edwardian pavilion of the kind many an old club has: cream
// rendered walls on a stone plinth with dressed stone at its corners, a
// slate roof laid slate by slate under a terracotta ridge, a gabled wing
// at each end of its front with oak timbers in the gable and a bay window
// under it, a veranda between the wings with a balcony over it, dormers,
// brick chimneys, and a clock turret under a copper cap on its ridge - the
// clock telling the time. Before it a terrace of stone flags with tables
// under parasols, and a garden of flower beds edged with box.
//
// In the club's family (look/club.js, look/signs.js): painted timber,
// cream and dark green, a little metal - nothing black, nothing pure
// white. Its windows are let into its walls (so they sit in shade of their
// own), their glass a sheet of its own that takes the sky's reflection.
//
// It keeps to the plot, the place and the heights sim/buildings.mjs gives
// it (the camera keeps clear of those, and the trees are grown round
// them): only what stands on the plot is new.
//
// Most of what's seen of it from a practice green is its front, in shade
// of an afternoon (the sun's beyond it): so its depth is in its colours as
// well as its shadows - walls darker up under the eaves and the balcony,
// each opening's sides darker than the wall.

import * as THREE from "three";
import { PALETTE } from "./palette.js";
import { Kit, PIECES, kitMaterial, paintedShadow } from "./club.js";
import { boardFace } from "./signs.js";
import { makeFlag } from "../scenery.js";
import { CLUBHOUSE } from "../sim/buildings.mjs";
import { HOUSE, roofLines, wingUnder, handTurns } from "../sim/clubhouse.mjs";
import { stepDue, stepsThrough } from "../sim/idlework.mjs";
import { tone, seeded, Sheet, prism, wall, gableWall, windowIn, doorIn, quoins, plinth, SLATE, slates, soffit, taper, STUFF, paving, glassMaterial, skyGlass } from "./clubparts.js";

const P = PALETTE;
const C = CLUBHOUSE;
const W = C.width;
const D = C.depth;
const E = C.eaves;
const T = C.terrace;
// Its own measures and its roof's lines (sim/clubhouse.mjs HOUSE,
// roofLines): how far its walls reach below the ground, its floors, where
// the slates' plane crosses the walls' faces and how far the roof
// overhangs them, the plinth's top, the main roof's slope, the wings and
// the balcony's depth.
const LINES = roofLines();
const SUNK = HOUSE.sunk;
const FLOOR = HOUSE.floor;
const FIRST = HOUSE.first;
const ET = LINES.at;
const OVER = HOUSE.over;
const PLINTH = HOUSE.plinth;
const MAIN = { tan: LINES.tan };
const WING = { ...HOUSE.wing, x: LINES.wingX };
const DECK = HOUSE.deck;

// Oak timbers in a gable `hw` half-wide rising `rise` from y0: a beam along
// its foot, studs, a collar and a pair of braces, standing proud of the
// render.
function timbers(k, hw, y0, rise, fine) {
  const d = 0.14;
  const under = (x) => y0 + rise * (1 - Math.abs(x) / hw);
  k.box(2 * hw, 0.24, d + 0.04, P.oak, { at: [0, y0 + 0.12, 0] });
  const yc = y0 + rise * 0.6;
  k.box(2 * hw * 0.4 - 0.1, 0.15, d, P.oak, { at: [0, yc, 0] });
  for (let i = -3; i <= 3; i++) {
    const x = i * 0.64;
    const top = under(x) - 0.18;
    if (top - y0 < 0.5) continue;
    k.box(0.14, top - y0 - 0.24, d, P.oak, { at: [x, (y0 + 0.24 + top) / 2, 0] });
  }
  if (!fine) return;
  // (A brace each side, from the beam's ends up to the middle stud.)
  for (const s of [-1, 1]) {
    const len = 0.95;
    k.box(len, 0.12, d, P.oak, { at: [s * 0.96, y0 + 0.62, 0], tilt: [0, s * 0.72] });
  }
}

// A bay window on a wall, `half` half-wide and `out` deep with canted
// sides: a stone base, its lights between painted mullions, a transom
// across them, a little roof up to the wall.
function bay(k, g, { half = 1.5, out = 0.75, y0 = FLOOR, sill = 1.02, head = 2.72, top = 2.96, fine = true } = {}) {
  const cant = out;
  const plan = (grow = 0) => [
    [-half - grow, 0],
    [-half + cant - grow * 0.42, out + grow],
    [half - cant + grow * 0.42, out + grow],
    [half + grow, 0],
  ];
  k.add(prism(plan(0.03), y0 - SUNK, sill - 0.08), P.stone);
  k.add(prism(plan(0.09), sill - 0.08, sill), P.dressedStone);
  g.add(prism(plan(-0.06), sill, head), tone(P.window, 1.25));
  k.add(prism(plan(0.05), head, top), P.paint);
  // Its mullions: at each corner, and one in the middle of its front.
  const front = half - cant;
  const tall = head - sill;
  const mid = (sill + head) / 2;
  for (const s of [-1, 1]) {
    k.box(0.13, tall, 0.13, P.paint, { at: [s * front, mid, out - 0.02], turn: (s * Math.PI) / 8 });
    k.box(0.11, tall, 0.16, P.paint, { at: [s * (half - 0.03), mid, 0.06] });
    // (And a transom across each canted side, and its glazing bar.)
    const sx = s * (half - cant / 2);
    const len = Math.hypot(cant, out);
    k.box(len, 0.07, 0.09, P.paint, { at: [sx, sill + tall * 0.7, out / 2], turn: (s * Math.PI) / 4 });
    if (fine) k.box(0.05, tall, 0.09, P.paint, { at: [sx, mid, out / 2], turn: (s * Math.PI) / 4 });
  }
  k.box(0.1, tall, 0.1, P.paint, { at: [0, mid, out - 0.02] });
  k.box(2 * front, 0.07, 0.09, P.paint, { at: [0, sill + tall * 0.7, out - 0.03] });
  if (fine) for (const x of [-front / 2, front / 2]) k.box(0.05, tall, 0.09, P.paint, { at: [x, mid, out - 0.03] });
  // Its roof, the slates' colour: up from its eaves to the wall.
  const s = new Sheet();
  const [a, b, c, d] = plan(0.14).map(([x, z]) => [x, top, z]);
  const up = top + 0.55;
  const u1 = [-half + 0.5, up, 0];
  const u2 = [half - 0.5, up, 0];
  const lead = tone(P.roofSlate, SLATE.lift);
  const dark = tone(P.roofSlate, SLATE.lift * 0.9);
  s.tri3(a, b, u1, dark, [-1, 1, 0.5]);
  s.quad(b, c, u2, u1, [lead, lead, dark, dark], [0, 1, 1]);
  s.tri3(c, d, u2, dark, [1, 1, 0.5]);
  k.add(s.geometry(), null);
}

// Flowers in a bed, edged with box hedges: on Standard little coloured heads
// in drifts (seeded, so a bed always grows the same; into the trim `t`:
// too small to cast a shadow), a clipped ball of box at each of its front
// corners; on Very low its colour as patches of ground.
function flowerBed(k, t, x0, z0, x1, z1, y, seed, high) {
  k.box(x1 - x0, 0.5, z1 - z0, P.soil, { at: [(x0 + x1) / 2, y - 0.2, (z0 + z1) / 2] });
  const h = 0.4;
  const thick = 0.36;
  k.box(x1 - x0 + thick, h, thick, P.hedge, { at: [(x0 + x1) / 2, y + h / 2 - 0.05, z0] });
  k.box(x1 - x0 + thick, h, thick, P.hedge, { at: [(x0 + x1) / 2, y + h / 2 - 0.05, z1] });
  k.box(thick, h, z1 - z0, P.hedge, { at: [x0, y + h / 2 - 0.05, (z0 + z1) / 2] });
  k.box(thick, h, z1 - z0, P.hedge, { at: [x1, y + h / 2 - 0.05, (z0 + z1) / 2] });
  const rand = seeded(seed);
  if (!high) {
    const n = 4;
    for (let i = 0; i < n; i++) {
      const cx = x0 + ((i + 0.5) / n) * (x1 - x0);
      k.box(((x1 - x0) / n) * 0.8, 0.06, (z1 - z0) * 0.6, P.flowers[i % P.flowers.length], { at: [cx, y + 0.06, (z0 + z1) / 2] });
    }
    return;
  }
  for (const x of [x0, x1]) k.add(new THREE.SphereGeometry(0.42, 10, 7), tone(P.hedge, 1.08), { at: [x, y + 0.5, z1] });
  // The plants' leaves, a mound of them as high as the hedge, and the
  // flowers over it: seen over the hedge from the green.
  k.box(x1 - x0 - 0.5, 0.36, z1 - z0 - 0.5, tone(P.hedge, 1.35), { at: [(x0 + x1) / 2, y + 0.2, (z0 + z1) / 2] });
  const head = new THREE.OctahedronGeometry(0.1, 0);
  const area = (x1 - x0) * (z1 - z0);
  for (let i = 0; i < area * 8; i++) {
    const x = x0 + 0.32 + rand() * (x1 - x0 - 0.64);
    const z = z0 + 0.32 + rand() * (z1 - z0 - 0.64);
    // In drifts: the colour goes with where along the bed it is; taller
    // towards the back.
    const c = P.flowers[Math.floor(((x - x0) / (x1 - x0)) * 3 + rand() * 1.6) % P.flowers.length];
    const tallest = 0.12 + 0.4 * (1 - (z - z0) / (z1 - z0));
    t.add(head, c, { at: [x, y + 0.4 + rand() * tallest, z], turn: rand() * 3 });
  }
}

// A wisteria: its stem up a post at x0 from `foot`, then along under an
// edge at `y` as far as x1, in leaf, its flowers hanging in lilac
// tassels. Leaves and flowers into the trim `t` (too small to cast).
function wisteria(k, t, x0, x1, foot, y, z, rand) {
  const stem = P.timberGrain;
  k.cyl(0.035, 0.05, y - foot, 5, stem, { at: [x0 - 0.12, (foot + y) / 2, z + 0.02], tilt: [0, 0.05] });
  k.cyl(0.03, 0.03, x1 - x0, 5, stem, { at: [(x0 + x1) / 2, y + 0.02, z], tilt: [0, Math.PI / 2] });
  const leaf = new THREE.OctahedronGeometry(0.13, 0);
  const bead = [0.075, 0.062, 0.045].map((r) => new THREE.OctahedronGeometry(r, 0));
  const greens = [tone(P.hedge, 1.25), tone(P.hedge, 1.6), tone(P.hedge, 1.0)];
  const pale = new THREE.Color(P.flowers[2]).lerp(new THREE.Color(P.paint), 0.35);
  const lilac = [tone(P.flowers[2], 1.1), pale, pale.clone().lerp(new THREE.Color(P.paint), 0.3)];
  for (let x = x0 - 0.1; x < x1; x += 0.11) {
    // (Thick where it climbs, thinning along the edge, a gap here and there.)
    const far = (x - x0) / (x1 - x0);
    if (rand() < 0.12 + far * 0.3) continue;
    t.add(leaf, greens[Math.floor(rand() * 3)], { at: [x + (rand() - 0.5) * 0.1, y + (rand() - 0.3) * 0.22, z + (rand() - 0.3) * 0.16], turn: rand() * 3, tilt: [rand(), rand()] });
    // (A tassel: three beads of flower, each smaller and paler than the one over it.)
    if (rand() < 0.55) {
      const [ty, tz] = [y - 0.16 - rand() * 0.12, z + 0.04 + rand() * 0.1];
      bead.forEach((b, i) => t.add(b, lilac[i], { at: [x, ty - i * 0.12, tz], turn: rand() * 3 }));
    }
  }
  // (And up the post.)
  for (let h = foot + 0.5; h < y; h += 0.16) {
    if (rand() < 0.35) continue;
    t.add(leaf, greens[Math.floor(rand() * 3)], { at: [x0 - 0.12 + (rand() - 0.5) * 0.24, h, z + 0.06 + rand() * 0.1], turn: rand() * 3, tilt: [rand(), rand()] });
  }
}

// ---- The clock --------------------------------------------------------------------------

let handMat = null;
function handMaterial() {
  handMat ??= new THREE.MeshLambertMaterial({ color: tone(P.signBoard, 0.8) });
  handMat.userData.shared = true;
  return handMat;
}

// The clock's hands, on every face of the turret, as one mesh: they tell
// the time (the page's clock; sim/clubhouse.mjs handTurns), moved on as
// each minute passes - looked at only as it's drawn. faces: [{ at: [x, y, z], turn }] (each face's
// middle, and the turn about the upright that faces it out); r: the
// face's radius.
function clockHands(faces, r) {
  const geo = new THREE.BufferGeometry();
  const pos = new Float32Array(faces.length * 2 * 6 * 3);
  const nor = new Float32Array(pos.length);
  geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.BufferAttribute(nor, 3));
  const set = (minutes) => {
    const t = handTurns(minutes);
    let i = 0;
    faces.forEach(({ at, turn }) => {
      const c = Math.cos(turn);
      const s = Math.sin(turn);
      // (The face's own frame -> the building's: x along it, z out of it.)
      const out = (x, y, z) => [at[0] + x * c + z * s, at[1] + y, at[2] - x * s + z * c];
      for (const [a, len, wide, z] of [[t.hour, r * 0.56, 0.085, 0.07], [t.minute, r * 0.86, 0.06, 0.09]]) {
        // Along the hand (clockwise from twelve, seen from in front) and across it.
        const along = [Math.sin(a), Math.cos(a)];
        const across = [Math.cos(a), -Math.sin(a)];
        const p = (u, v) => out(along[0] * u + across[0] * v, along[1] * u + across[1] * v, z);
        const q = [p(-len * 0.18, -wide / 2), p(-len * 0.18, wide / 2), p(len, wide / 2), p(len, -wide / 2)];
        for (const j of [0, 1, 2, 0, 2, 3]) {
          pos.set(q[j], i * 3);
          nor.set([s, 0, c], i * 3);
          i++;
        }
      }
    });
    geo.attributes.position.needsUpdate = true;
  };
  const now = () => {
    const d = new Date();
    return d.getHours() * 60 + d.getMinutes();
  };
  // (Set as they're first drawn, not as they're made: the building made
  // now is the building made a minute on. Until then every hand is a
  // point at its face's middle - and the mesh's reach is the faces'.)
  let i = 0;
  for (const { at } of faces) for (let k = 0; k < 12; k++) pos.set(at, i++ * 3);
  geo.computeBoundingSphere();
  geo.boundingSphere.radius += r;
  let shown = -1;
  const mesh = new THREE.Mesh(geo, handMaterial());
  mesh.onBeforeRender = () => {
    const m = now();
    if (m === shown) return;
    shown = m;
    set(m);
  };
  return mesh;
}

// ---- The clubhouse ------------------------------------------------------------------------

// Everything that's merged, made once for each way it's asked for (with a
// board's posts or without, fine or plain) and kept: a practice green is
// built again for each new putt, and the building takes a tenth of a
// second to make. Three shapes:
//   body: its masses - walls, roofs, chimneys, the veranda, the terrace
//     and what stands on it - which cast the sun's shadows
//   trim: what's too fine to cast one worth having (a sill's shadow is a
//     speckled line a texel wide in the sun's map) - frames and glazing
//     bars, sills and heads, the dressed stone, the gables' timbers, rails,
//     gutters, flower heads
//   glass: every pane
// and where the clock's faces are.
const made = new Map();
export function parts(withBoard = true, fine = true) {
  return stepsThrough(partsSteps(withBoard, fine));
}
// The same made a part at a time (a yield when the step's clock says so:
// sim/idlework.mjs stepDue), for a practice green built a step at a time:
// the first was 93 ms of one step on the laptop (docs/WEEK-PLAN.md C3).
// The same shapes.
export function* partsSteps(withBoard = true, fine = true) {
  const key = `${withBoard ? "board" : "plain"}-${fine ? "fine" : "standard"}`;
  if (!made.has(key)) made.set(key, yield* buildSteps(withBoard, fine));
  return made.get(key);
}

// The board's size and place, and the flagpole's (its foot, in the
// building's own frame).
const BOARD = { wide: 2.6, high: 0.9, x: W / 2 + 1.5, z: C.front - 1, foot: 0.75 };
const POLE = { x: -W / 2 - 2.5, z: T - 0.5 };
// The beds and the baskets always grow the same: it's one clubhouse,
// wherever it's seen from.
const SEED = 5;

function* buildSteps(withBoard, fine) {
  const k = new Kit();
  const t = new Kit();
  const g = new Kit();
  const at = (x, y, z, turn = 0) => {
    k.place(x, y, z, turn);
    t.place(x, y, z, turn);
    g.place(x, y, z, turn);
  };
  const hw = WING.wide / 2;
  // The middle bay's half width, between the wings.
  const HW = WING.x - hw;
  const head = (h) => t.box(h.x1 - h.x0 + 0.3, 0.2, 0.14, P.dressedStone, { at: [(h.x0 + h.x1) / 2, h.y1 + 0.13, 0] });
  // A band of dressed stone along a wall at the first floor.
  const band = (x0, x1) => t.box(x1 - x0, 0.15, 0.13, P.dressedStone, { at: [(x0 + x1) / 2, FIRST + 0.13, 0] });

  // -- Its front between the wings: the doors and a window each side under
  // the veranda, three pairs of glazed doors onto the balcony over it.
  at(0, 0, 0);
  const door = { x0: -0.95, x1: 0.95, y0: FLOOR, y1: 2.78, step: true };
  const low = [-2.3, 2.3].map((x) => ({ x0: x - 0.6, x1: x + 0.6, y0: 1.05, y1: 2.62 }));
  wall(k, -HW, HW, -SUNK, FIRST, P.render, [door, ...low], { lit: 0.84, under: 0.82, band: 0.6 });
  doorIn(t, g, door, { fine });
  for (const h of low) windowIn(t, g, h, { fine, up: 4 });
  const onto = [-2.3, 0, 2.3].map((x) => ({ x0: x - 0.62, x1: x + 0.62, y0: FIRST, y1: 4.82, step: true }));
  wall(k, -HW, HW, FIRST, E, P.render, onto, { under: 0.76, band: 0.55 });
  for (const h of onto) {
    doorIn(t, g, h, { hex: P.paint, fan: 0, glazed: 0.82, fine });
    head(h);
  }
  plinth(k, -HW, door.x0);
  plinth(k, door.x1, HW);

  if (stepDue()) yield "the clubhouse";
  // -- The wings' fronts: a bay window, three lights over it with a box of
  // flowers at their sill, and the gable's timbers.
  for (const sx of [-1, 1]) {
    at(sx * WING.x, 0, WING.out);
    const up = { x0: -1.3, x1: 1.3, y0: 3.72, y1: 4.98 };
    wall(k, -hw, hw, -SUNK, ET, P.render, [up], { under: 1 });
    windowIn(t, g, up, { fine, lights: 3 });
    gableWall(k, -hw, hw, 0, ET, ET + WING.rise, P.render);
    timbers(t, hw, ET, WING.rise, fine);
    bay(k, g, { fine });
    plinth(k, -hw, -1.5);
    plinth(k, 1.5, hw);
    if (fine) {
      for (const s of [-1, 1]) quoins(t, s * hw, -s, PLINTH + 0.04, E - 0.1, 40 + sx + s * 3);
      // The box of flowers.
      const rand = seeded(SEED + 7 + sx);
      t.box(2.5, 0.2, 0.24, P.signBoard, { at: [0, up.y0 - 0.26, 0.2] });
      const bloom = new THREE.OctahedronGeometry(0.1, 0);
      for (let i = 0; i < 26; i++) t.add(bloom, P.flowers[i % 3 === 0 ? 3 : 0], { at: [-1.15 + rand() * 2.3, up.y0 - 0.14 + rand() * 0.12, 0.14 + rand() * 0.14] });
    }
    // (A little louvre high in the gable.)
    t.box(0.36, 0.4, 0.16, P.signBoard, { at: [0, ET + WING.rise * 0.6 + 0.34, 0] });
    // The wing's side towards the veranda.
    k.place(sx * HW, 0, WING.out / 2, (-sx * Math.PI) / 2);
    wall(k, -WING.out / 2, WING.out / 2, -SUNK, E, P.render, [], { lit: 0.9 });
  }

  if (stepDue()) yield "the clubhouse";
  // -- Its ends: the main gable over three windows a floor, a round window
  // in its peak.
  for (const sx of [-1, 1]) {
    const cz = (WING.out - D) / 2;
    const wide = D + WING.out;
    at((sx * W) / 2, 0, cz, (sx * Math.PI) / 2);
    // (Where along this wall a place z along the building's side is.)
    const lx = (z) => -sx * (z - cz);
    const wins = [-7.6, -5, -2.4].flatMap((z) => [[1.05, 2.62], [3.62, 4.95]].map(([y0, y1]) => ({ x0: lx(z) - 0.55, x1: lx(z) + 0.55, y0, y1 })));
    wall(k, -wide / 2, wide / 2, -SUNK, ET, P.render, wins, { under: 1 });
    for (const h of wins) windowIn(t, g, h, { fine });
    const [a, b] = [lx(-D), lx(0)].sort((p, q) => p - q);
    gableWall(k, a, b, lx(-D / 2), ET, C.ridge, P.render);
    plinth(k, -wide / 2, wide / 2);
    band(-wide / 2 + 0.5, wide / 2 - 0.5);
    if (fine) for (const s of [-1, 1]) quoins(t, (s * wide) / 2, -s, PLINTH + 0.04, E - 0.1, 60 + sx + s * 3, true);
    // The round window: a stone ring, its glass.
    const ox = lx(-D / 2);
    t.add(new THREE.RingGeometry(0.42, 0.6, 20), P.dressedStone, { at: [ox, 6.75, 0.07] });
    g.add(new THREE.CircleGeometry(0.42, 20), tone(P.window, 1.1), { at: [ox, 6.75, 0.07] });
    for (const r of [0, Math.PI / 2]) t.box(0.84, 0.05, 0.05, P.paint, { at: [ox, 6.75, 0.09], tilt: [0, r] });
  }

  if (stepDue()) yield "the clubhouse";
  // -- Its back: plainer, a door and a row of windows a floor.
  at(0, 0, -D, Math.PI);
  const back = { x0: -1.95, x1: -0.85, y0: 0.15, y1: 2.5, step: true };
  const rear = [
    ...[-7, -4.2, 1.4, 4.2, 7].map((x) => ({ x0: x - 0.55, x1: x + 0.55, y0: 1.05, y1: 2.62 })),
    ...[-7, -4.2, -1.4, 1.4, 4.2, 7].map((x) => ({ x0: x - 0.55, x1: x + 0.55, y0: 3.62, y1: 4.9 })),
  ];
  wall(k, -W / 2, W / 2, -SUNK, E, P.render, [back, ...rear], { under: 0.8 });
  doorIn(t, g, back, { fine, fan: 0.36, glazed: 0.4 });
  for (const h of rear) windowIn(t, g, h, { fine });
  plinth(k, -W / 2, back.x0);
  plinth(k, back.x1, W / 2);
  band(-W / 2 + 0.5, W / 2 - 0.5);
  if (fine) for (const s of [-1, 1]) quoins(t, (s * W) / 2, -s, PLINTH + 0.04, E - 0.1, 80 + s);

  at(0, 0, 0);

  if (stepDue()) yield "the clubhouse";
  // -- The roof: the main slopes front and back, each wing's pair running
  // back into the front one (and stopping where they run in under it),
  // all in slates; their undersides where they overhang.
  const roof = new Sheet();
  const cosM = 1 / Math.hypot(1, MAIN.tan);
  const sinM = MAIN.tan * cosM;
  const eaveM = ET - OVER * MAIN.tan;
  const runM = (D / 2 + OVER) / cosM;
  const lenM = W + 2 * OVER;
  const mainSlopes = [
    [[-W / 2 - OVER, eaveM, OVER], [1, 0, 0], [0, sinM, -cosM], 11],
    [[W / 2 + OVER, eaveM, -D - OVER], [-1, 0, 0], [0, sinM, cosM], 12],
  ];
  for (const [o, ax, up, sd] of mainSlopes) {
    slates(roof, o, ax, up, lenM, runM, { fine, seed: sd });
    soffit(roof, o, ax, up, 0, lenM, runM);
  }
  const tanW = WING.rise / hw;
  const cosW = 1 / Math.hypot(1, tanW);
  const sinW = tanW * cosW;
  const eaveW = ET - OVER * tanW;
  const runW = (hw + OVER) / cosW;
  const zf = WING.out + OVER;
  const zb = LINES.wingBack - 0.5;
  const ridgeW = LINES.wingRidge;
  // How far back a wing's slope is laid at `v` up it: to where the main
  // roof comes down over it (sim/clubhouse.mjs wingUnder), and a little
  // under.
  const under = (v) => wingUnder(eaveW + v * sinW) - 0.15;
  for (const sx of [-1, 1]) {
    const cx = sx * WING.x;
    slates(roof, [cx - hw - OVER, eaveW, zb], [0, 0, 1], [cosW, sinW, 0], zf - zb, runW, { fine, seed: 21 + sx, span: (v) => [under(v) - zb, zf - zb] });
    soffit(roof, [cx - hw - OVER, eaveW, zb], [0, 0, 1], [cosW, sinW, 0], WING.out - zb, zf - zb, runW);
    slates(roof, [cx + hw + OVER, eaveW, zf], [0, 0, -1], [-cosW, sinW, 0], zf - zb, runW, { fine, seed: 24 + sx, span: (v) => [0, zf - under(v)] });
    soffit(roof, [cx + hw + OVER, eaveW, zf], [0, 0, -1], [-cosW, sinW, 0], 0, OVER, runW);
  }
  k.add(roof.geometry(), null);

  // Its ridges in terracotta, tile by tile, a finial at each gable's peak.
  const ridge = (x0, z0, x1, z1, y, sd) => {
    const len = Math.hypot(x1 - x0, z1 - z0);
    const n = fine ? Math.round(len / 0.46) : 1;
    const along = Math.abs(x1 - x0) > Math.abs(z1 - z0);
    const rand = seeded(sd);
    for (let i = 0; i < n; i++) {
      const f = (i + 0.5) / n;
      const size = along ? [len / n, 0.17, 0.36] : [0.36, 0.17, len / n];
      k.box(...size, tone(P.roofTile, 0.9 + rand() * 0.18), { at: [x0 + (x1 - x0) * f, y + 0.05, z0 + (z1 - z0) * f] });
    }
  };
  ridge(-W / 2 - OVER, -D / 2, W / 2 + OVER, -D / 2, C.ridge, 3);
  for (const sx of [-1, 1]) ridge(sx * WING.x, zb + 0.3, sx * WING.x, zf, ridgeW, 4 + sx);
  const finial = (x, y, z) => {
    k.box(0.13, 0.95, 0.13, P.paint, { at: [x, y + 0.2, z] });
    k.add(new THREE.SphereGeometry(0.11, 8, 5), P.paint, { at: [x, y + 0.74, z] });
  };

  // Bargeboards up each gable, painted, under the slates' edge; the eaves
  // boxed in, a gutter along them and pipes down from it.
  const angM = Math.atan(MAIN.tan);
  const angW = Math.atan(tanW);
  for (const sx of [-1, 1]) {
    // The main gables' (each end): front slope and back.
    const x = sx * (W / 2 + OVER - 0.04);
    for (const s of [1, -1]) {
      const zm = -D / 2 + (s * (D / 2 + OVER)) / 2;
      k.box(0.08, 0.3, runM, P.paint, { at: [x, (eaveM + C.ridge) / 2 - 0.19, zm], tilt: [s * angM, 0] });
    }
    finial(x, C.ridge - 0.3, -D / 2);
    // The wings': left of the peak and right.
    const cx = sx * WING.x;
    for (const s of [1, -1]) {
      k.box(runW, 0.3, 0.08, P.paint, { at: [cx - (s * (hw + OVER)) / 2, (eaveW + ridgeW) / 2 - 0.2, zf - 0.04], tilt: [0, s * angW] });
      // Its eaves along each side, as far back as the main roof.
      const ex = cx + s * (hw + OVER / 2);
      k.box(OVER - 0.04, 0.24, zf - OVER, P.paint, { at: [ex, eaveW - 0.15, (zf + OVER) / 2] });
      t.box(0.1, 0.1, zf - OVER, P.signBoard, { at: [cx + s * (hw + OVER + 0.03), eaveW - 0.06, (zf + OVER) / 2] });
    }
    finial(cx, ridgeW - 0.3, zf - 0.04);
    // A pipe down the wing's outer corner, and one down the back's.
    t.cyl(0.05, 0.05, eaveW + SUNK, 8, P.signBoard, { at: [sx * (W / 2 - 0.22), (eaveW - SUNK) / 2, WING.out + 0.12] });
    t.cyl(0.05, 0.05, eaveM + SUNK, 8, P.signBoard, { at: [sx * (W / 2 - 0.22), (eaveM - SUNK) / 2, -D - 0.12] });
  }
  // The main eaves: between the wings at the front, the whole back.
  k.box(2 * HW, 0.24, OVER - 0.04, P.paint, { at: [0, eaveM - 0.15, (OVER - 0.04) / 2] });
  t.box(2 * HW, 0.1, 0.1, P.signBoard, { at: [0, eaveM - 0.06, OVER + 0.03] });
  k.box(lenM, 0.24, OVER - 0.04, P.paint, { at: [0, eaveM - 0.15, -D - (OVER - 0.04) / 2] });
  t.box(lenM, 0.1, 0.1, P.signBoard, { at: [0, eaveM - 0.06, -D - OVER - 0.03] });

  if (stepDue()) yield "the clubhouse";
  // -- Chimneys: a brick stack astride the ridge at each end, a stone band
  // and a cope, three clay pots.
  for (const sx of [-1, 1]) {
    const x = sx * (W / 2 - 0.95);
    const z = -D / 2;
    const top = C.ridge + 1.9;
    k.box(1.0, top - (C.ridge - 1.2), 1.5, P.brick, { at: [x, (top + C.ridge - 1.2) / 2, z] });
    k.box(1.14, 0.14, 1.64, P.dressedStone, { at: [x, C.ridge + 1.15, z] });
    k.box(1.2, 0.16, 1.7, P.dressedStone, { at: [x, top, z] });
    for (const dz of [-0.46, 0, 0.46]) k.cyl(0.13, 0.17, 0.55, 8, P.chimneyPot, { at: [x, top + 0.35, z + dz] });
  }

  if (stepDue()) yield "the clubhouse";
  // -- Dormers in the front slope, either side of the turret.
  for (const sx of [-1, 1]) {
    const x = sx * 2.3;
    const wd = 1.5;
    const front = -1.3;
    const yb = ET + MAIN.tan * -front;
    const ye = yb + 1.1;
    const rise = 0.62;
    const zback = -((ye + rise - ET) / MAIN.tan) - 0.3;
    for (const s of [-1, 1]) k.box(0.1, ye - yb + 1.4, front - zback, P.lead, { at: [x + s * (wd / 2 - 0.05), (ye + yb - 1.4) / 2, (front + zback) / 2] });
    at(x, 0, front);
    const h = { x0: -0.48, x1: 0.48, y0: yb + 0.12, y1: ye - 0.1 };
    wall(k, -wd / 2, wd / 2, yb - 0.4, ye, P.paint, [h], { deep: 0.1, under: 0.85, band: 0.2 });
    windowIn(t, g, h, { deep: 0.1, fine, sill: false, head: false });
    gableWall(k, -wd / 2, wd / 2, 0, ye, ye + rise, P.paint, 0.92);
    at(0, 0, 0);
    // Its little roof.
    const reach = wd / 2 + 0.16;
    const a = Math.atan2(rise, wd / 2);
    const sl = reach / Math.cos(a);
    for (const s of [-1, 1]) k.box(sl, 0.08, front + 0.22 - zback, tone(P.roofSlate, SLATE.lift), { at: [x + (s * reach) / 2, ye + rise - (Math.tan(a) * reach) / 2 + 0.03, (front + 0.22 + zback) / 2], tilt: [0, -s * a] });
    k.box(0.16, 0.12, front + 0.22 - zback, P.roofTile, { at: [x, ye + rise + 0.1, (front + 0.22 + zback) / 2] });
  }

  if (stepDue()) yield "the clubhouse";
  // -- The clock turret on the ridge: a lead foot astride it, the clock's
  // stage boarded and painted with a face each way, a cornice, a copper
  // cap swept up to a ball and a weathervane.
  const tz = -D / 2;
  const ty = C.ridge;
  const TU = HOUSE.turret;
  const stage = { half: TU.half, y0: ty + TU.from, y1: ty + TU.to };
  k.box(2.1, 1.7, 2.1, P.lead, { at: [0, ty - 0.45, tz] });
  const cap = new Sheet();
  taper(cap, 0, tz, 1.2, ty + 0.3, stage.half + 0.04, ty + 0.56, P.lead);
  k.box(2 * stage.half, stage.y1 - stage.y0, 2 * stage.half, P.paint, { at: [0, (stage.y0 + stage.y1) / 2, tz] });
  // (Corner posts and a rail under the cornice, a touch darker: boarded.)
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) k.box(0.16, stage.y1 - stage.y0, 0.16, tone(P.paint, 0.9), { at: [x * (stage.half - 0.02), (stage.y0 + stage.y1) / 2, tz + z * (stage.half - 0.02)] });
  k.box(2 * stage.half + 0.34, 0.14, 2 * stage.half + 0.34, P.paint, { at: [0, stage.y1 + 0.07, tz] });
  k.box(2 * stage.half + 0.14, 0.1, 2 * stage.half + 0.14, tone(P.paint, 0.86), { at: [0, stage.y1 - 0.05, tz] });
  taper(cap, 0, tz, stage.half + 0.2, stage.y1 + 0.14, 0.52, stage.y1 + 0.62, P.verdigris);
  taper(cap, 0, tz, 0.52, stage.y1 + 0.62, 0.05, LINES.peak, P.verdigris);
  k.add(cap.geometry(), null);
  // (Its vane's rod up to CLUBHOUSE.top: the camera keeps clear to there.)
  const vy = LINES.peak;
  k.add(new THREE.SphereGeometry(0.14, 10, 6), P.gilt, { at: [0, vy + 0.06, tz] });
  k.cyl(0.03, 0.03, LINES.vane - vy - 0.08, 6, P.gilt, { at: [0, (LINES.vane + vy + 0.08) / 2, tz] });
  for (const r of [0, Math.PI / 2]) k.box(0.7, 0.04, 0.04, P.gilt, { at: [0, vy + 0.42, tz], turn: r });
  // (The vane: an arrow, turned a little off the building's lines.)
  k.box(1.0, 0.05, 0.03, P.gilt, { at: [0, vy + 0.86, tz], turn: 0.5 });
  k.box(0.3, 0.26, 0.03, P.gilt, { at: [-0.4 * Math.cos(0.5), vy + 0.86, tz + 0.4 * Math.sin(0.5)], turn: 0.5 });
  k.box(0.16, 0.16, 0.03, P.gilt, { at: [0.5 * Math.cos(0.5), vy + 0.86, tz - 0.5 * Math.sin(0.5)], turn: 0.5, tilt: [0, Math.PI / 4] });
  // The clock's faces, one each way: a dark green ring, a cream face, gilt
  // at the hours.
  const cy = (stage.y0 + stage.y1) / 2 + 0.02;
  const faces = [0, 1, 2, 3].map((i) => {
    const r = (i * Math.PI) / 2;
    return { at: [Math.sin(r) * (stage.half + 0.08), cy, tz + Math.cos(r) * (stage.half + 0.08)], turn: r };
  });
  for (const f of faces) {
    t.place(f.at[0], f.at[1], f.at[2], f.turn);
    t.add(new THREE.CircleGeometry(CLOCK.r, 28), P.paint);
    t.add(new THREE.RingGeometry(CLOCK.r, CLOCK.r + 0.11, 28), P.signBoard);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const big = i % 3 === 0;
      t.box(big ? 0.07 : 0.045, big ? 0.17 : 0.1, 0.12, big ? P.signBoard : P.gilt, { at: [Math.sin(a) * CLOCK.r * 0.82, Math.cos(a) * CLOCK.r * 0.82, 0], tilt: [0, -a] });
    }
    t.add(new THREE.CircleGeometry(0.06, 10), P.gilt, { at: [0, 0, 0.11] });
  }
  at(0, 0, 0);

  if (stepDue()) yield "the clubhouse";
  // -- The veranda between the wings: painted posts with brackets, the
  // balcony's deck on them, its rail of crossed bars between newels.
  k.box(2 * HW, 0.2, DECK, P.paint, { at: [0, FIRST - 0.1, DECK / 2] });
  k.box(2 * HW + 0.08, 0.08, DECK + 0.06, tone(P.paint, 0.9), { at: [0, FIRST - 0.24, DECK / 2] });
  const posts = [-HW + 0.15, -1.2, 1.2, HW - 0.15];
  const pz = DECK - 0.14;
  for (const x of posts) {
    k.box(0.17, FIRST - 0.28 - FLOOR, 0.17, P.paint, { at: [x, (FIRST - 0.28 + FLOOR) / 2, pz] });
    k.box(0.27, 0.34, 0.27, P.paint, { at: [x, FLOOR + 0.17, pz] });
    k.box(0.27, 0.08, 0.27, P.paint, { at: [x, FIRST - 0.4, pz] });
    for (const s of [-1, 1]) {
      if (Math.abs(x + s * 0.3) > HW) continue;
      k.box(0.6, 0.09, 0.09, P.paint, { at: [x + s * 0.24, FIRST - 0.56, pz], tilt: [0, s * 0.8] });
    }
  }
  const railTop = FIRST + 1.02;
  const cross = (x0, x1, z) => {
    const span = x1 - x0;
    const tall = railTop - FIRST - 0.26;
    const len = Math.hypot(span, tall);
    const a = Math.atan2(tall, span);
    for (const s of [-1, 1]) t.box(len, 0.055, 0.055, P.paint, { at: [(x0 + x1) / 2, FIRST + 0.13 + tall / 2, z], tilt: [0, s * a] });
  };
  const rz = DECK - 0.1;
  k.box(2 * HW, 0.08, 0.13, P.paint, { at: [0, railTop, rz] });
  t.box(2 * HW, 0.07, 0.08, P.paint, { at: [0, FIRST + 0.1, rz] });
  const newels = [-HW + 0.07, ...posts.slice(1, 3), HW - 0.07];
  for (const x of newels) {
    k.box(0.14, 1.14, 0.14, P.paint, { at: [x, FIRST + 0.57, rz] });
    k.add(new THREE.SphereGeometry(0.095, 8, 5), P.paint, { at: [x, FIRST + 1.2, rz] });
  }
  for (let i = 0; i < newels.length - 1; i++) {
    const n = 2;
    const [a, b] = [newels[i] + 0.07, newels[i + 1] - 0.07];
    for (let j = 0; j < n; j++) {
      cross(a + ((b - a) * j) / n + 0.02, a + ((b - a) * (j + 1)) / n - 0.02, rz);
      if (j) t.box(0.06, railTop - FIRST, 0.06, P.paint, { at: [a + ((b - a) * j) / n, FIRST + (railTop - FIRST) / 2, rz] });
    }
  }
  // (Its ends, from the wings' fronts out to the rail.)
  for (const s of [-1, 1]) {
    const x = s * (HW - 0.07);
    const len = rz - WING.out;
    k.box(0.13, 0.08, len, P.paint, { at: [x, railTop, WING.out + len / 2] });
    t.box(0.08, 0.07, len, P.paint, { at: [x, FIRST + 0.1, WING.out + len / 2] });
    const tall = railTop - FIRST - 0.26;
    const a = Math.atan2(tall, len - 0.1);
    for (const r of [-1, 1]) t.box(0.055, 0.055, Math.hypot(len - 0.1, tall), P.paint, { at: [x, FIRST + 0.13 + tall / 2, WING.out + len / 2], tilt: [r * a, 0] });
  }
  // (A wisteria up the veranda's end post and along the balcony's edge.)
  if (fine) wisteria(k, t, -HW + 0.15, HW - 0.4, FLOOR, FIRST - 0.32, pz + 0.14, seeded(SEED + 5));
  // (Baskets of flowers from the posts.)
  if (fine) {
    const rand = seeded(SEED + 3);
    for (const x of posts) {
      k.place(x, FIRST - 0.86, pz + 0.08, 0);
      STUFF.basket(k, rand);
    }
    k.place(0, 0, 0, 0);
  }

  if (stepDue()) yield "the clubhouse";
  // -- The terrace: stone flags on a low base of coursed stone, stone
  // piers along its front with painted rails between, a gap for the steps
  // with a lantern on the pier each side; tables under parasols; planters
  // by the doors.
  const TX = W / 2 + 0.5;
  const ground = new Sheet();
  const base = tone(P.stone, 0.95);
  const baseLow = tone(P.stone, 0.8);
  ground.quad([-TX, -SUNK, T], [TX, -SUNK, T], [TX, FLOOR, T], [-TX, FLOOR, T], [baseLow, baseLow, base, base], [0, 0, 1]);
  for (const s of [-1, 1]) ground.quad([s * TX, -SUNK, 0], [s * TX, -SUNK, T], [s * TX, FLOOR, T], [s * TX, FLOOR, 0], [baseLow, baseLow, base, base], [s, 0, 0]);
  paving(ground, -TX, TX, 0, T, FLOOR, { seed: SEED + 11, fine });
  // The path out to the front, between the beds.
  paving(ground, -1.2, 1.2, T + 0.8, C.front, 0.04, { seed: SEED + 12, fine, deep: 0.8 });
  k.add(ground.geometry(), null);
  k.box(2 * TX + 0.1, 0.08, 0.12, tone(P.dressedStone, 0.98), { at: [0, FLOOR - 0.04, T + 0.06] });
  for (let i = 0; i < 2; i++) {
    const top = FLOOR - (FLOOR / 3) * (i + 1);
    k.box(3.4, top + 0.5, 0.4, tone(P.flagstone, 0.96 - i * 0.05), { at: [0, (top - 0.5) / 2, T + 0.2 + i * 0.4] });
  }
  const piers = [1.9, 5.6, TX - 0.2];
  const railZ = T - 0.2;
  for (const s of [-1, 1]) {
    for (const x of piers) {
      k.box(0.42, 0.92, 0.42, P.stone, { at: [s * x, FLOOR + 0.46, railZ] });
      k.box(0.52, 0.09, 0.52, P.dressedStone, { at: [s * x, FLOOR + 0.96, railZ] });
    }
    for (let i = 0; i < piers.length - 1; i++) {
      const [a, b] = [piers[i] + 0.21, piers[i + 1] - 0.21];
      for (const y of [0.42, 0.8]) t.box(b - a, 0.08, 0.08, P.paint, { at: [(s * (a + b)) / 2, FLOOR + y, railZ] });
      if (fine) {
        const n = Math.round((b - a) / 1.15);
        for (let j = 1; j < n; j++) t.box(0.07, 0.8, 0.07, P.paint, { at: [s * (a + ((b - a) * j) / n), FLOOR + 0.42, railZ] });
      }
    }
    // (Down each side, back to the wing.)
    const sideX = s * (TX - 0.2);
    for (const y of [0.42, 0.8]) t.box(0.08, 0.08, railZ - 0.21, P.paint, { at: [sideX, FLOOR + y, (railZ - 0.21) / 2] });
    k.place(s * piers[0], FLOOR + 1.0, railZ, 0);
    STUFF.lantern(k, 1.0);
    k.place(s * WING.x, FLOOR, 3.4, s * 0.4);
    STUFF.table(k);
    if (fine) {
      k.place(s * 1.45, FLOOR, 0.5, 0);
      STUFF.planter(k);
    }
    k.place(0, 0, 0, 0);
  }

  if (stepDue()) yield "the clubhouse";
  // -- The garden before it: flower beds edged with box either side of the
  // path, a bench before each looking out over the green.
  flowerBed(k, t, -W / 2 + 0.4, T + 0.7, -1.9, T + 2.3, 0.05, SEED, fine);
  flowerBed(k, t, 1.9, T + 0.7, W / 2 - 0.4, T + 2.3, 0.05, SEED + 1, fine);
  for (const x of [-5.4, 5.4]) {
    k.place(x, 0, C.front - 0.55, 0);
    PIECES.bench(k);
  }
  k.place(0, 0, 0, 0);

  if (stepDue()) yield "the clubhouse";
  // -- Beside it: a bag stand (a timber rack, bags leaning in it, their
  // clubs' heads showing), the flagpole on its stone foot, and the board's
  // posts and frame.
  const sx = W / 2 + 2.2;
  k.box(2.4, 0.08, 0.5, P.timber, { at: [sx, 0.75, 1] });
  k.box(2.4, 0.06, 0.08, P.timber, { at: [sx, 0.3, 1.2] });
  for (const x of [-1.1, 1.1]) k.box(0.09, 0.82, 0.5, P.timber, { at: [sx + x, 0.41, 1] });
  P.bags.forEach((c, i) => {
    const x = sx - 0.9 + i * 0.6;
    k.cyl(0.13, 0.12, 0.95, 8, c, { at: [x, 0.55, 1.15], tilt: [-0.22, 0] });
    k.cyl(0.14, 0.14, 0.1, 8, P.paint, { at: [x, 1.02, 1.05], tilt: [-0.22, 0] });
    if (fine) for (const [dx, up] of [[-0.05, 0.22], [0.04, 0.3], [0.0, 0.16]]) t.box(0.035, up, 0.035, P.metal, { at: [x + dx, 1.07 + up / 2, 1.03], tilt: [-0.22, 0] });
  });
  k.cyl(0.045, 0.075, C.flag + SUNK, 8, P.pole, { at: [POLE.x, (C.flag - SUNK) / 2, POLE.z] });
  k.add(new THREE.SphereGeometry(0.1, 8, 4), P.gilt, { at: [POLE.x, C.flag + 0.05, POLE.z] });
  k.box(0.7, 0.24 + SUNK, 0.7, P.stone, { at: [POLE.x, (0.24 - SUNK) / 2, POLE.z] });
  k.box(0.5, 0.16, 0.5, P.dressedStone, { at: [POLE.x, 0.3, POLE.z] });
  if (withBoard) {
    const B = BOARD;
    for (const x of [-B.wide * 0.38, B.wide * 0.38]) {
      k.box(0.1, 1.7 + SUNK, 0.1, P.timber, { at: [B.x + x, (1.7 - SUNK) / 2, B.z - 0.1] });
      k.add(new THREE.SphereGeometry(0.075, 6, 4), P.paint, { at: [B.x + x, 1.76, B.z - 0.1] });
    }
    k.box(B.wide + 0.1, B.high + 0.1, 0.07, P.signBoard, { at: [B.x, B.foot + B.high / 2, B.z - 0.02] });
    k.box(B.wide + 0.2, 0.05, 0.2, P.timberGrain, { at: [B.x, B.foot + B.high + 0.08, B.z - 0.06] });
  }
  if (stepDue()) yield "the clubhouse";
  const body = k.mesh().geometry;
  if (stepDue()) yield "the clubhouse";
  const trim = t.mesh().geometry;
  if (stepDue()) yield "the clubhouse";
  return { body, trim, glass: g.mesh().geometry, faces };
}

// The clock's faces' radius.
const CLOCK = { r: HOUSE.turret.clock };

// The clubhouse and all that stands on its plot (sim/buildings.mjs
// CLUBHOUSE, CLUBHOUSE_PLOT): the building, its terrace and garden, its
// flagpole, board, benches and bag stand. The group's origin is the middle
// of its front wall on the ground, its front towards +z; turned by `turn`
// about the upright.
//   cast: whether it casts into the sun's shadow map (where it's inside
//     the map's box already: the practice greens); else `painted` gives it
//     a painted shadow instead
//   board: the words on its board ("Practice Green"), or null
//   high: the finer things (Very low has it plainer: each slope of the
//     roof in broad bands, no glazing bars or dressed corners, no flower
//     heads or baskets)
// Six draws: its masses, its trim, its glass, the clock's hands, the
// board's face and the flag's cloth (and the painted shadow, if it has
// one). The flag flies in the mode's wind as every flag does (scenery.js
// animateScenery); the clock tells the time.
export function makeClubhouse({ turn = 0, cast = true, painted = false, board = null, high = true } = {}) {
  const p = parts(!!board, high);
  const group = new THREE.Group();
  const body = new THREE.Mesh(p.body, kitMaterial());
  body.castShadow = cast;
  body.receiveShadow = true;
  const trim = new THREE.Mesh(p.trim, kitMaterial());
  trim.receiveShadow = true;
  // (Its glass with the sky of the scene it's drawn in: clubparts.js skyGlass.)
  const glass = skyGlass(new THREE.Mesh(p.glass, glassMaterial()));
  glass.receiveShadow = true;
  // (Its shapes are kept from one building to the next - `parts` - so a
  // scene that frees what it built leaves them be: course/holefree.js.)
  for (const m of [body, trim, glass]) m.userData.keepGeometry = true;
  group.add(body, trim, glass, clockHands(p.faces, CLOCK.r));
  if (board) {
    const face = boardFace(board, BOARD.wide, BOARD.high);
    face.position.set(BOARD.x, BOARD.foot + BOARD.high / 2, BOARD.z + 0.02);
    group.add(face);
  }
  // The club's flag: a flag's cloth (scenery.js makeFlag) on this pole,
  // without its own pole, and with no painted shadow (it flies high, far
  // from the ground).
  const flag = makeFlag({ color: P.clubFlag, height: 2.3 });
  for (const o of [...flag.children]) if (o !== flag.userData.flag) flag.remove(o);
  const scale = 3.2;
  flag.scale.setScalar(scale);
  flag.position.set(POLE.x, C.flag - 2.3 * scale + 0.1, POLE.z);
  group.add(flag);
  if (painted) {
    const sh = paintedShadow(W + 4, D + T + 3, C.ridge, 0);
    // (In the group's own frame: the sun's offset turned back by its turn.)
    const [ox, oz] = sh.userData.offset;
    const c = Math.cos(-turn);
    const s = Math.sin(-turn);
    sh.position.set(ox * c + oz * s, 0.05, (T - D) / 2 - ox * s + oz * c);
    group.add(sh);
  }
  group.rotation.y = turn;
  return group;
}
