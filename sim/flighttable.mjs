// The flight test's table, and what moved between two runs of it
// (tools/flighttest.mjs, docs/STEADY-FRAMES-PLAN.md 1.0): a set round played
// through the game's own counters (sim/flightlog.mjs, sim/memledger.mjs,
// sim/idlework.mjs), a row a shot. On a laptop the milliseconds swing by
// half from run to run, so what's compared is the counts - what was made in
// a flight, the shadow maps drawn, the trees switched, the steps over
// 50 ms - not the times. Pure: text from a run's result.
//
// A result (the tool's result.json):
//   { at, gpu, setting, size, software, course,
//     shots: [{ label, hole, flight (a FlightLog entry), setup (the set-up
//               after it: { ms, parts }, or null) }],
//     switches (course.js switchLog), parts (the bands by part), flights
//     (FlightLog.report), flightFrames, ledger, quietSteps, errors }

import { PART_WORDS, FLIGHT_PARTS } from "./playphase.mjs";
import { BAND_NAMES, framesOver } from "./framerate.mjs";
import { SLOW_STEP_MS, SHORT } from "./idlework.mjs";
import { standWords } from "./standprep.mjs";
import { stillWords } from "./quietparts.mjs";
import { recLayoutWords, encoderWords, flightOwnWords } from "./reclayout.mjs";

const n0 = (v) => Number(v) || 0;
const r0 = (v) => String(Math.round(n0(v)));
const list = (v) => (Array.isArray(v) ? v : []);

// The counts of a shot that two runs are compared by, with their words.
export const SHOT_COUNTS = [
  ["newShaders", "new shaders"],
  ["shapes", "shapes sent"],
  ["pictures", "pictures sent"],
  ["backShapes", "shapes given back at the strike"],
  ["backPictures", "pictures given back at the strike"],
  ["trees", "trees switched"],
  ["wide", "the whole hole's shadow map drawn again"],
  ["wideForTrees", "of those for trees"],
  ["near", "the near shadow map drawn again"],
  ["idleSteps", "steps of the quiet moments' work"],
];

// A shot's counts, flat: { newShaders, shapes, ... } (SHOT_COUNTS).
export function shotCounts(shot) {
  const f = shot?.flight ?? {};
  return { newShaders: n0(f.newShaders), shapes: n0(f.shapes), pictures: n0(f.pictures), backShapes: n0(f.back?.shapes), backPictures: n0(f.back?.pictures), trees: n0(f.trees), wide: n0(f.wide), wideForTrees: n0(f.wideForTrees), near: n0(f.near), idleSteps: n0(f.idleSteps) };
}

// The flight test's switches for a recorded run (tools/flighttest.mjs
// --rec-off, compositor.js testHooks): what each goes without, in words.
export const REC_OFF_WORDS = {
  quick: "the game's picture shrunk the browser's quick way",
  gameOnly: "the game's layer alone laid out",
  noHandOver: "the picture laid out but not handed to the encoder",
  noStill: "the still boxes laid out afresh every picture, as before they were kept",
};

// The flights' frames as a rate: every frame from the strike to the stop
// (the parts' rows: sim/framerate.mjs) - { frames, ms (each, on average),
// fps } - or null with none.
export function flightRate(result) {
  const rows = list(result?.parts).filter((r) => FLIGHT_PARTS.includes(r?.part) && n0(r.frames) > 0);
  const frames = rows.reduce((a, r) => a + n0(r.frames), 0);
  const total = rows.reduce((a, r) => a + n0(r.frames) * n0(r.ms), 0);
  if (!frames || !(total > 0)) return null;
  return { frames, ms: total / frames, fps: (frames * 1000) / total };
}

// The run's counts as a whole: every shot's added up, the frames of the
// flights over each mark, the waits over theirs, the quiet moments' steps
// over 50 ms and the longest, and the holes built ahead.
export function runCounts(result) {
  const total = Object.fromEntries(SHOT_COUNTS.map(([k]) => [k, 0]));
  for (const s of list(result?.shots)) for (const [k, v] of Object.entries(shotCounts(s))) total[k] += v;
  const fr = result?.flights?.frames ?? {};
  const w = result?.flights?.waits ?? {};
  const sw = list(result?.switches);
  return {
    shots: list(result?.shots).length,
    ...total,
    frames: n0(fr.n),
    over25: n0(fr.over25),
    over33: n0(fr.over33),
    over50: n0(fr.over50),
    waitsOver50: n0(w.over),
    waitsOver100: n0(w.most),
    slowSteps: n0(result?.quietSteps?.total),
    longestStep: n0(result?.quietSteps?.longest),
    switches: sw.length,
    builtAhead: sw.filter((s) => s?.ahead === "built" || s?.ahead === "shown").length,
    // (1.0a: shots with one of their first frames over 50 ms - null from a
    // run before it was counted.)
    strikeFramesOver50: result?.flights?.strikes ? n0(result.flights.strikes.all?.framesOver50) : null,
  };
}

// One of a flight's first frames, short (sim/flightlog.mjs strikeFacts):
// "88 (own 9): 4 shapes, the whole map, a sound".
export function strikeFrameText(e) {
  if (!e || typeof e !== "object") return "-";
  const w = [];
  if (n0(e.shapes)) w.push(`${e.shapes} shapes`);
  if (n0(e.pictures)) w.push(`${e.pictures} pictures`);
  if (n0(e.shaders)) w.push(`${e.shaders} shaders`);
  if (n0(e.trees)) w.push(`${e.trees} trees`);
  if (n0(e.wide)) w.push("the whole map");
  if (n0(e.near)) w.push("the near map");
  if (n0(e.sounds)) w.push(`${e.sounds} sound${e.sounds > 1 ? "s" : ""}`);
  if (e.mirror) w.push("the recording's picture");
  if (n0(e.idleSteps)) w.push(`${e.idleSteps} quiet steps`);
  if (e.cut) w.push("a cut");
  if (Number.isFinite(e.card)) w.push(`card ${r0(e.card)}`);
  return `${e.ms == null ? "?" : r0(e.ms)} (own ${r0(e.work)})${w.length ? `: ${w.join(", ")}` : ""}`;
}

// The strike, a row a shot (1.0a): the wait in three - in the arriving
// (working it out), to the first frame beginning, that frame - whether the
// picture was resting as it came, and its first five frames.
export function strikeTable(result) {
  const head = ["#", "Hole", "Shot", "Resting", "Wait = arriving (working it out) + to the frame + the frame", "Frame 1", "Frame 2", "Frame 3", "Frame 4", "Frame 5"];
  const rows = list(result?.shots)
    .map((s, i) => [s, i])
    .filter(([s]) => Array.isArray(s.flight?.strike))
    .map(([s, i]) => {
      const f = s.flight;
      const known = (v) => (v == null ? "?" : r0(v));
      const wait = f.wait == null || n0(f.wait) < 0 ? "-" : `${r0(f.wait)} = ${known(f.inShot)} (${known(f.play)}) + ${known(f.toFrame)} + ${known(f.firstFrame)}`;
      return [i + 1, s.hole ?? f.hole ?? "-", s.label ?? "shot", f.rested == null ? "-" : f.rested ? "yes" : "no", wait, ...Array.from({ length: 5 }, (_, k) => strikeFrameText(f.strike[k]))].map(cell);
    });
  if (!rows.length) return "";
  return [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
}

const cell = (v) => String(v ?? "-").replace(/\|/g, "/").replace(/\s+/g, " ");

// The table, as Markdown: a row a shot.
export function shotTable(result) {
  const head = ["#", "Hole", "Shot", "Wait ms (working it out)", "Frames", "Over 25 / 33 / 50 ms", "Longest ms", "New shaders", "Shapes / pictures sent", "Given back at the strike", "Trees switched", "Shadow maps: whole hole (for trees) / near", "Quiet steps", "Page MB", "Set-up after, ms"];
  const rows = list(result?.shots).map((s, i) => {
    const f = s.flight ?? {};
    const c = shotCounts(s);
    const names = [...new Set(list(f.shaders))].slice(0, 3).join(", ");
    const mb = f.from?.heapMB != null && f.to?.heapMB != null ? `${r0(f.from.heapMB)} → ${r0(f.to.heapMB)}` : "-";
    return [
      i + 1,
      s.hole ?? f.hole ?? "-",
      s.label ?? (f.putt ? "putt" : "shot"),
      f.wait == null || n0(f.wait) < 0 ? "-" : `${r0(f.wait)} (${r0(f.play)})${f.held ? " held" : ""}`,
      r0(f.frames),
      `${r0(f.over25)} / ${r0(f.over33)} / ${r0(f.over50)}`,
      r0(f.worst),
      c.newShaders ? `${c.newShaders} (${names})` : "0",
      `${c.shapes} / ${c.pictures}`,
      `${c.backShapes} / ${c.backPictures}`,
      `${c.trees}${n0(f.decide) >= 1 ? ` (${r0(f.decide)} ms deciding)` : ""}`,
      `${c.wide} (${c.wideForTrees}) / ${c.near}`,
      c.idleSteps,
      mb,
      s.setup ? r0(s.setup.ms) : "-",
    ].map(cell);
  });
  return [`| ${head.join(" | ")} |`, `|${head.map(() => "---").join("|")}|`, ...rows.map((r) => `| ${r.join(" | ")} |`)].join("\n");
}

// The rest of a run, in lines: the frames of the flights by part, the hole
// changes, the quiet moments' steps, memory by hole.
export function runLines(result) {
  const out = [];
  const c = runCounts(result);
  out.push(`Flights: ${c.frames} frames - ${c.over25} over 25 ms, ${c.over33} over 33, ${c.over50} over 50. Waits over 50 ms: ${c.waitsOver50} of ${n0(result?.flights?.waits?.n)}; over 100 ms: ${c.waitsOver100}; the longest ${r0(result?.flights?.waits?.worst)} ms.`);
  const parts = list(result?.parts).filter((p) => FLIGHT_PARTS.includes(p?.part) || p?.part === "setup" || p?.part === "after");
  for (const p of parts) out.push(`${PART_WORDS[p.part] ?? p.part}: ${p.frames} frames - ${BAND_NAMES.map((name, i) => `${name}: ${n0(p.bands?.[i])}`).join(", ")}; over 50 ms: ${framesOver(p, 50)}; the slowest ${r0(p.worst)} ms.`);
  // (1.0a: the strike's wait in three, and by whether the picture rested;
  // a flight's missed frames with the recording's picture and without.)
  const st = result?.flights?.strikes;
  if (n0(st?.all?.n)) {
    const a = st.all;
    const by = (b, words) => (n0(b?.n) ? `${words} ${b.n}: the wait ${n0(b.wait).toFixed(1)} ms, a first frame over 50 ms in ${n0(b.framesOver50)}, over 100 in ${n0(b.framesOver100)}` : "");
    const rested = [by(st.rested, "after a rest"), by(st.awake, "drawing")].filter(Boolean).join("; ");
    out.push(`The strike's wait: ${n0(a.wait).toFixed(1)} ms on average - ${n0(a.inShot).toFixed(1)} in the arriving (working it out ${n0(a.play).toFixed(1)}), ${n0(a.toFrame).toFixed(1)} to the first frame beginning, ${n0(a.frame).toFixed(1)} in that frame. Shots with a first frame over 50 ms: ${n0(a.framesOver50)} of ${a.n}, over 100: ${n0(a.framesOver100)}, the longest ${r0(a.worstFrame)} ms${rested ? ` (${rested})` : ""}.`);
  }
  const rp = result?.flights?.recPicture;
  if (n0(rp?.with?.n) || n0(rp?.without?.n)) out.push(`Missed frames with the recording's picture drawn in the frame before: ${n0(rp.with?.over25)} of ${n0(rp.with?.n)} over 25 ms; without: ${n0(rp.without?.over25)} of ${n0(rp.without?.n)}.`);
  // (1.9b: a flight's frames a second - recorded or not, and with which of
  // the flight test's switches - where the recording's picture's time went
  // by part, and whether the card encodes the recording.)
  const rate = flightRate(result);
  if (rate) out.push(`A flight's frames: ${rate.fps.toFixed(1)} a second (${rate.ms.toFixed(1)} ms each, ${rate.frames} of them)${result?.record ? ", recorded" : ""}${result?.recOff ? ` - with ${REC_OFF_WORDS[result.recOff] ?? result.recOff}` : ""}${result?.pictureShare != null && result.pictureShare < 1 ? `; the picture eased to ${Math.round(result.pictureShare * 100)}% by the end` : ""}.`);
  if (flightOwnWords(result?.flightOwn)) out.push(`The game's own work in a flight's frame, by part (ms a frame): ${flightOwnWords(result.flightOwn)}.`);
  if (recLayoutWords(result?.recLayout)) out.push(`The recording's picture in the flights (the page's own time for it): ${recLayoutWords(result.recLayout)}.`);
  if (encoderWords(result?.encoder)) out.push(`The recording: ${encoderWords(result.encoder)}${result.encoder.asked ? ` (asked of ${result.encoder.asked}, ${n0(result.encoder.width)} x ${n0(result.encoder.height)} at ${n0(result.encoder.fps)})` : ""}.`);
  else if (result?.encoder?.error) out.push(`The recording: the browser wouldn't say who encodes it (${result.encoder.error}).`);
  const su = result?.flights?.setups;
  if (n0(su?.n)) out.push(`Shots set up: ${su.n}, ${n0(su.ms).toFixed(1)} ms on average, ${r0(su.worst)} at most, ${n0(su.over33)} over 33 ms - ${list(su.parts).slice(0, 5).map(([k, ms, worst, ran]) => `${k} ${n0(ms).toFixed(1)}${ran != null ? ` in ${ran}` : ""} (${r0(worst)})`).join(", ")}.`);
  // (1.2b: what they found of their grass made ready while the ball flew.)
  if (standWords(su?.stand)) out.push(standWords(su.stand));
  // (1.8a: the picture's rests, and the next hole built ahead at address -
  // the recording's picture asked for all the way with --box.)
  const still = result?.still;
  if (still && Number.isFinite(still.restingShare)) {
    const kept = list(still.awake).slice(0, 3).map(([what, share]) => `${what} ${Math.round(n0(share) * 100)}%`).join(", ");
    out.push(`The picture resting: ${Math.round(still.restingShare * 100)}% of the time, ${n0(still.spells)} times${kept ? `; kept drawing by ${kept}` : ""}${result.box ? " (the recording's picture asked for all the way, as a Game screen box showing it asks)" : ""}.`);
  }
  if (result && "builtAheadMs" in result) out.push(result.builtAheadMs == null ? "The next hole: not built ahead at address in the time given." : `The next hole: built ahead at address in ${r0(result.builtAheadMs / 1000)} s.`);
  for (const s of list(result?.switches)) out.push(`To hole ${s.hole}: ${s.ahead === "built" ? "built ahead" : s.ahead === "shown" ? "drawn before the round" : s.ahead === "part" ? "part built, finished then" : "not built ahead, built then"}, ${r0(s.ms)} ms${Number.isFinite(s.longest) ? `, the page held ${r0(s.longest)} ms at most` : ""}${s.recording ? ", while recording" : ""}.`);
  // (The card's own time by part, where the browser gives it; whether the
  // page's memory was read exactly.)
  const ct = result?.cardTime;
  if (ct?.given === false) out.push("The card's own time: not given by this browser.");
  else if (list(ct?.parts).length) out.push(`The card's own time, by part: ${list(ct.parts).map((p) => `${PART_WORDS[p.part] ?? p.part} ${n0(p.ms).toFixed(1)} ms on average, ${n0(p.over)} of ${n0(p.frames)} over 16.7, the longest ${n0(p.worst).toFixed(1)}`).join("; ")}.`);
  if (result?.memoryExact != null) out.push(`The page's memory ${result.memoryExact ? "read exactly" : "rounded by the browser"}.`);
  const q = result?.quietSteps;
  out.push(`The quiet moments' steps of ${SLOW_STEP_MS} ms or more: ${c.slowSteps}${c.slowSteps ? `, the longest ${c.longestStep} ms - ${list(q?.steps).slice(0, 8).map((s) => `${s.id}${s.what ? ` (${s.what})` : ""} ${s.count} x, ${s.longest} ms`).join("; ")}` : ""}.`);
  // (A hole built in short steps gone back to waiting for a rest: sim/
  // idlework.mjs SHORT - which step tipped it.)
  if (list(q?.wentLong).length) out.push(`Built in short steps, then long again (a step over ${SHORT.over} ms ${SHORT.times} times): ${list(q.wentLong).map((s) => `${s.id}${s.what ? ` (${s.what})` : ""} ${s.count} x, ${s.longest} ms${s.still ? ` in a still frame (over ${SHORT.still} ms there)` : ""}`).join("; ")}.`);
  // (1.9a: the steps run in still frames - a recording, rain or the green's
  // grid keeping the picture drawing, nothing moving - and how many of
  // those frames ran over 33 ms: sim/quietparts.mjs.)
  if (stillWords(result?.quietStill)) out.push(`The quiet moments' steps in still frames: ${stillWords(result.quietStill)}.`);
  for (const r of list(result?.ledger?.rows)) {
    const card = r.card ? `${r0(r.card.bytes / 1e6)} MB held for the card (${Object.entries(r.card.owners ?? {}).filter(([, b]) => b >= 5e5).map(([k, b]) => `${k} ${r0(b / 1e6)}`).join(", ")}; ${Object.entries(r.card.holders ?? {}).filter(([, b]) => b >= 5e5).map(([k, b]) => `${k} ${r0(b / 1e6)}`).join(", ")})` : "the card's bytes not counted";
    out.push(`Tee ${r.hole}: the page ${r.heapMB == null ? "?" : r0(r.heapMB)} MB, ${r0(r.shapes)} shapes, ${r0(r.pictures)} pictures, ${r0(r.programs)} shaders; ${card}.`);
  }
  return out;
}

// What moved between two runs, in lines - the counts, shot by shot and for
// the run; [] when nothing did. `before` and `after`: results.
export function compareRuns(before, after) {
  const out = [];
  const a = list(before?.shots);
  const b = list(after?.shots);
  if (a.length !== b.length) out.push(`The round played differently: ${a.length} shots before, ${b.length} now - shots are compared in order as far as both go.`);
  for (let i = 0; i < Math.min(a.length, b.length); i++) {
    const was = shotCounts(a[i]);
    const now = shotCounts(b[i]);
    const moved = SHOT_COUNTS.filter(([k]) => was[k] !== now[k]).map(([k, words]) => `${words} ${was[k]} → ${now[k]}`);
    const what = `shot ${i + 1} (hole ${b[i].hole ?? "?"}, ${b[i].label ?? "shot"}${a[i].label && a[i].label !== b[i].label ? `; before: ${a[i].label}` : ""})`;
    if (moved.length) out.push(`${what}: ${moved.join("; ")}`);
  }
  const was = runCounts(before);
  const now = runCounts(after);
  const RUN = [
    ["over50", "frames over 50 ms in the flights"],
    ["waitsOver100", "waits over 100 ms"],
    ["slowSteps", `quiet steps of ${SLOW_STEP_MS} ms or more`],
    ["builtAhead", "holes built ahead"],
    ["strikeFramesOver50", "shots with one of their first frames over 50 ms"],
  ];
  // (A count one of the runs didn't keep isn't compared.)
  const moved = RUN.filter(([k]) => was[k] !== now[k] && was[k] != null && now[k] != null).map(([k, words]) => `${words} ${was[k]} → ${now[k]}`);
  if (moved.length) out.push(`the run: ${moved.join("; ")}`);
  return out;
}

// Whether a run breaks the rule on the quiet moments' work (the plan's
// 1.4): the steps over `limit` ms, longest first - [] when none. The tool
// fails a run that has any. All but a shader drawn for the first time
// (UNCUT_STEPS: the card's own work in one call, look/gpuprep.js) - those
// keep their own rule (sim/idlework.mjs HEAVY: behind a card, or one each
// IDLE.heavyStarve) and are said apart (heavySteps).
export const UNCUT_STEPS = ["drawing a new shader for the first time"];
export function stepsOver(result, limit = SLOW_STEP_MS) {
  return list(result?.quietSteps?.steps).filter((s) => n0(s?.longest) >= limit && !UNCUT_STEPS.includes(s?.what));
}
export function heavySteps(result, limit = SLOW_STEP_MS) {
  return list(result?.quietSteps?.steps).filter((s) => n0(s?.longest) >= limit && UNCUT_STEPS.includes(s?.what));
}
