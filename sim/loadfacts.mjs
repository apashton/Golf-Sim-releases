// What a start of the game spent its time on, said in a report
// (docs/STEADY-FRAMES-PLAN.md 1.10a - measured, nothing changed): the
// owner's #729 was 37.5 s to playable on the first start of 3.0.771, the
// range 15.1 s of it in one call and the shaders 11.6, and nothing said
// whether that was every start or the first after an update - whose store
// of tree shapes and first holes is keyed by the whole game's code (look/
// bake.js: the server's stamp), so any update throws all of it away.
//
// So a start says:
// - whether it's the first start after an update: the code's stamp unlike
//   the last start's (startKind);
// - whether the tree shapes came from the store or were made (a file kept
//   for this code came back, or none), and how long it was waited for;
// - the range's stage in its parts (Laps: the ground and what stands on it,
//   the woods' shapes, the woods placed, the far woods, the rest);
// - every stage by name (loadStages), not only the three slowest;
// - and the last STARTS_KEPT starts' totals (keptStarts), so one report
//   shows a first start beside an ordinary one.
// Pure: app.js and range.js tell it; electron/report.mjs says it.

export const STARTS_KEPT = 5;

// Where the starts are kept between runs of the game (localStorage).
export const STARTS_KEY = "golfsim.starts";

// A stopwatch of named parts: lap(name) ends the part since the last lap
// (or the start) and calls it name. parts(): [[name, ms]], to the tenth.
export class Laps {
  constructor(now = () => performance.now()) {
    this.now = now;
    this.at = now();
    this.list = [];
  }
  lap(name) {
    const t = this.now();
    this.list.push([name, Math.round((t - this.at) * 10) / 10]);
    this.at = t;
  }
  parts() {
    return this.list.map(([name, ms]) => [name, ms]);
  }
}

// The range's parts, in words (range.js build's laps).
export const RANGE_PARTS = {
  ground: "the ground and what stands on it",
  shapes: "the woods' shapes",
  woods: "the woods placed",
  far: "the far woods",
  rest: "the rest",
};

// What kind of start this is: "first" (nothing kept from before: the game's
// first start here), "update" (the code's stamp unlike the last start's:
// the store thrown away), "same" (as the last), or null with no stamp to go
// by (the server keeps no holes).
export function startKind(stamp, lastStamp) {
  if (typeof stamp !== "string" || !stamp) return null;
  if (typeof lastStamp !== "string" || !lastStamp) return "first";
  return stamp === lastStamp ? "same" : "update";
}

// Every stage of a load and how long it took, in order (marks: [[id, ms
// from the page starting]], "done" last, as loading.js keeps them).
export function loadStages(marks) {
  const list = (Array.isArray(marks) ? marks : []).filter((t) => Array.isArray(t) && Number.isFinite(t[1]));
  const out = [];
  for (let i = 0; i < list.length - 1; i++) {
    if (list[i][0] === "done") break;
    out.push([list[i][0], Math.max(0, Math.round(list[i + 1][1] - list[i][1]))]);
  }
  return out;
}

// The starts kept, with this one: { at, stamp, kind, ms } each, oldest
// first, the last STARTS_KEPT. A reload while the game runs isn't a start
// (fresh false): left as it was.
export function keptStarts(list, start, { fresh = true } = {}) {
  const old = (Array.isArray(list) ? list : []).filter((s) => s && Number.isFinite(s.ms) && Number.isFinite(s.at));
  if (!fresh || !start || !Number.isFinite(start.ms)) return old.slice(-STARTS_KEPT);
  const one = { at: start.at, stamp: typeof start.stamp === "string" ? start.stamp : null, kind: start.kind ?? null, ms: Math.round(start.ms) };
  return [...old, one].slice(-STARTS_KEPT);
}

// The kind of a start in words, for a report.
export const START_WORDS = { first: "the first here", update: "the first after an update", same: "an ordinary start" };

// Starts side by side (tools/loadtest.mjs): runs [{ name, load }] (load as
// app.js loadFacts gives it) -> a markdown table, a row a stage (the
// range's parts under it), the totals and the longest freeze last.
export function loadTable(runs) {
  const list = (Array.isArray(runs) ? runs : []).filter((r) => r?.load);
  if (!list.length) return "";
  const s = (ms) => (Number.isFinite(Number(ms)) ? `${(Number(ms) / 1000).toFixed(1)} s` : "-");
  const of = (pairs, id) => (Array.isArray(pairs) ? pairs.find((p) => Array.isArray(p) && p[0] === id)?.[1] : undefined);
  const ids = [];
  for (const r of list) for (const [id] of Array.isArray(r.load.stages) ? r.load.stages : []) if (!ids.includes(id)) ids.push(id);
  const parts = [];
  for (const r of list) for (const [id] of Array.isArray(r.load.range) ? r.load.range : []) if (!parts.includes(id)) parts.push(id);
  const rows = [`| Stage | ${list.map((r) => r.name).join(" | ")} |`, `|---|${list.map(() => "---").join("|")}|`];
  for (const id of ids) {
    rows.push(`| ${id} | ${list.map((r) => s(of(r.load.stages, id))).join(" | ")} |`);
    if (id === "range") for (const p of parts) rows.push(`| - ${RANGE_PARTS[p] ?? p} | ${list.map((r) => s(of(r.load.range, p))).join(" | ")} |`);
  }
  rows.push(`| **Until playable** | ${list.map((r) => `**${s(r.load.ms)}**`).join(" | ")} |`);
  rows.push(`| The longest freeze | ${list.map((r) => s(r.load.longest)).join(" | ")} |`);
  // (And in each stage where it was a quarter of a second or more in any:
  // where the bar stood still - 1.10d.)
  const froze = [];
  for (const r of list) for (const [id, ms] of Array.isArray(r.load.freezes) ? r.load.freezes : []) if (Number(ms) >= 250 && !froze.includes(id)) froze.push(id);
  for (const id of ids.filter((x) => froze.includes(x))) rows.push(`| - in ${id} | ${list.map((r) => s(of(r.load.freezes, id))).join(" | ")} |`);
  rows.push(`| The store | ${list.map((r) => storeWords(r.load.store) || "-").join(" | ")} |`);
  return rows.join("\n");
}

// The store's part in a start, in words: the tree shapes kept or made, and
// the wait for them.
export function storeWords(store) {
  if (!store || typeof store !== "object") return "";
  const shapes = store.shapes === "kept" ? "the tree shapes from the store" : store.shapes === "made" ? "the tree shapes made (none kept for this code)" : "";
  const wait = Number.isFinite(store.shapesWaitMs) ? ` (waited for ${Math.round(store.shapesWaitMs)} ms)` : "";
  return shapes ? `${shapes}${wait}` : "";
}
