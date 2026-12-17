// The course designer: keep the holes you like (docs/COURSE-DESIGN-PLAN.md -
// "one hole at a time, New layout until you like it"). Two ways to more
// holes worth keeping, neither changing how a hole's made - only which
// you keep (sim/course.mjs rebuildHole, with a new seed, is New layout's
// own):
//   - a lock on each hole, and Make the rest again: every hole that isn't
//     kept designed afresh. Kept: locked, changed on the map by hand
//     (layout.edits), or from a map (nothing to design again);
//   - Show me three for the hole in hand: three new layouts of it side by
//     side, with their yardage and what's in play, one picked or none.
// The lock's kept with the course (hole.keep), so it's there next time,
// and through any change to the hole (rebuildHole keeps it).
// Pure: the designer (designer.js) draws and asks.

import { rebuildHole, newSeed } from "./course.mjs";

// Whether a hole stays as it is when the rest are made again, and why:
// "locked", "hand" (changed by hand), "map" (a hole from a map) - or null.
export function keptBecause(hole) {
  if (!hole) return null;
  if (hole.layout?.source === "map") return "map";
  if (hole.keep === true) return "locked";
  if (hole.layout?.edits?.length) return "hand";
  return null;
}

// The course with hole `index` locked (or not).
export function withLock(course, index, keep) {
  const holes = course.holes.map((h, i) => {
    if (i !== index) return h;
    const { keep: _was, ...rest } = h;
    return keep ? { ...rest, keep: true } : rest;
  });
  return { ...course, holes };
}

// Every hole that isn't kept designed again (a new seed each: seedFor(i)
// gives it, newSeed by default) - its par, length, stroke index, choices
// and mowing as they were. -> { course, remade: [indexes], kept: [{ index,
// why }] }. The course before is the designer's to put back (undone in one
// step).
export function remakeRest(course, seedFor = () => newSeed()) {
  let next = course;
  const remade = [];
  const kept = [];
  course.holes.forEach((h, i) => {
    const why = keptBecause(h);
    if (why) {
      kept.push({ index: i, why });
      return;
    }
    next = rebuildHole(next, i, { seed: seedFor(i) });
    remade.push(i);
  });
  return { course: next, remade, kept };
}

// Three new layouts of hole `index` (seeds: three, newSeed's by default):
// [{ seed, hole: { spec, layout }, par, yards, inPlay: words }]. None is
// on the course till it's taken (takeChoice).
export const CHOICES = 3;
export function threeLayouts(course, index, seeds = Array.from({ length: CHOICES }, () => newSeed())) {
  return seeds.slice(0, CHOICES).map((seed) => {
    const hole = rebuildHole(course, index, { seed }).holes[index];
    return { seed, hole, par: hole.spec.par, yards: hole.spec.yards, inPlay: inPlayWords(hole.layout) };
  });
}

// A choice taken: the course with that layout for hole `index` - its lock
// and its mowing as they are now (either may have changed since the three
// were made).
export function takeChoice(course, index, choice) {
  const now = course.holes[index];
  const layout = { ...choice.hole.layout };
  if (now.layout?.mow) layout.mow = now.layout.mow;
  else delete layout.mow;
  const holes = course.holes.slice();
  holes[index] = { spec: choice.hole.spec, layout, ...(now.keep === true ? { keep: true } : {}) };
  return { ...course, holes };
}

// What's in play on a hole, in a few words: which way it bends, its sand
// and water. "Bends left - 3 bunkers, water".
export function inPlayWords(layout) {
  const words = [];
  const bend = bendOf(layout?.path);
  words.push(bend === 0 ? "Straight" : `Bends ${bend < 0 ? "left" : "right"}`);
  const sand = layout?.bunkers?.length ?? 0;
  const water = layout?.water?.length ?? 0;
  const parts = [];
  if (sand) parts.push(`${sand} bunker${sand === 1 ? "" : "s"}`);
  if (water) parts.push("water");
  return `${words.join("")}${parts.length ? ` - ${parts.join(", ")}` : " - no sand or water"}`;
}

// Which way a hole's line turns overall: -1 left, 1 right, 0 straight
// (under 8 degrees from its first leg to its last). The hole's frame: x
// down the hole, z to the right.
export function bendOf(path) {
  if (!Array.isArray(path) || path.length < 3) return 0;
  const a = Math.atan2(path[1][1] - path[0][1], path[1][0] - path[0][0]);
  const n = path.length;
  const b = Math.atan2(path[n - 1][1] - path[n - 2][1], path[n - 1][0] - path[n - 2][0]);
  const turn = ((b - a + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
  if (Math.abs(turn) < (8 * Math.PI) / 180) return 0;
  return Math.sign(turn);
}
