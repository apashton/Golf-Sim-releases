// The strip along the top of the control centre (the bay's screens plan,
// docs/BAY-SCREENS-PLAN.md, B2): how the session stands, in one place - the
// A² mark (Home), where you are, the hole, who's hitting, the club, what
// the shots count as, the launch monitor, and at the right the recording,
// the Tour and Online, voice, sound, Settings and ⋯ (Arrange, power). Only in the controls
// window; the one window's top bar stays as it is.
//
// Pure: what each piece says (stripWords, recordPill, monitorPill) and
// where each goes (placeStrip) - one row at ONE_ROW px and wider, two lines
// below, round a blank area that reaches the top. Drawn by public/strip.js.

// The pieces, in order. side: "left" from the mark, "right" to the window's
// right edge. sel: the element in index.html's top bar. action: the action
// it stands for in sim/actions.mjs (what pressing it does, and its key);
// opens: what a press opens when it isn't an action's (the launch monitor
// page, an online game's lobby); shows: a piece only read, never pressed.
// line2: below ONE_ROW px the second line starts here. spare: shown only on
// one row with room to spare (the clock).
export const STRIP = [
  { id: "lobby", sel: "#lobby-open", side: "left", opens: "the online game's lobby" },
  { id: "mark", sel: "#brand-home", box: "header.topbar h1", side: "left", action: "home" },
  { id: "where", sel: "#strip-where", side: "left", action: "places" },
  { id: "hole", sel: "#strip-hole", side: "left", shows: "the hole, its par and length" },
  { id: "hitting", sel: "#hitter", box: "#hitter-wrap", side: "left", action: "next-player", line2: true },
  { id: "club", sel: "#club", box: "#club-wrap", side: "left", action: "club" },
  { id: "counts", sel: "#recording", box: "#rec-wrap", side: "left", action: "counts-as" },
  { id: "monitor", sel: "#status", side: "left", opens: "Settings' Launch monitor page" },
  // The Tour and Online by name, not only behind Home (the owner, 19
  // December 2026: "I couldn't find online and your options etc very
  // easily"): on the second line below ONE_ROW.
  { id: "tour", sel: "#tour-tab", side: "left", action: "tour" },
  { id: "online", sel: "#online-tab", side: "left", action: "online" },
  { id: "clock", sel: "#bar-clock", side: "right", shows: "the time", spare: true },
  { id: "record", sel: "#video-rec", side: "right", action: "record" },
  { id: "voice", sel: "#voice-toggle", side: "right", action: "voice" },
  { id: "sound", sel: "#sound-toggle", side: "right", action: "sound-settings" },
  { id: "settings", sel: "#menu-open", side: "right", action: "settings" },
  { id: "more", sel: "#strip-more", side: "right", action: "arrange" },
];

// What ⋯ opens: Arrange and the power button (the Windows app's only).
export const MORE = [
  { id: "arrange", name: "Boxes, drawers and blank area", action: "arrange" },
  { id: "power", name: "Power: shut down, restart or quit", opens: "the power question" },
];

// One row from this wide; two lines below it (1720 since the Tour, Online
// and Settings' word joined it).
export const ONE_ROW = 1720;
// Sizes (px): a row's height, the gap between pieces, and the strip's
// padding - the plan's 4 px steps.
export const ROW_H = 48;
export const GAP = 8;
export const PAD = 12;
// A gap narrower than this beside a blank area isn't used.
const MIN_SEG = 48;
// Under this many minutes of room, the recording's pill goes amber.
export const LOW_ROOM_MIN = 30;

// ---- What each piece says -----------------------------------------------------------

// "2 h 10 min", "45 min", "3 h".
export function roomText(min) {
  if (!Number.isFinite(min) || min < 0) return "";
  const m = Math.floor(min);
  if (m < 60) return `${m} min`;
  const h = Math.floor(m / 60);
  const r = m % 60;
  return r ? `${h} h ${r} min` : `${h} h`;
}

// Minutes of recording the drive has room for: its free bytes (as the
// server read them), less what's been written since, at perHour bytes an
// hour. Null when either isn't known.
export function roomMinutes({ free = null, written = 0, perHour = null } = {}) {
  if (!Number.isFinite(free) || !(perHour > 0)) return null;
  const left = Math.max(0, free - Math.max(0, written || 0));
  return Math.floor((left / perHour) * 60);
}

// The recording's pill: { main, sub, tone } - tone "idle", "on" (red,
// recording) or "low" (amber: under LOW_ROOM_MIN minutes of room).
//   recording  whether it's recording
//   elapsed    the time recorded ("00:12:31")
//   scene      the scene recording now
//   minutes    room left (roomMinutes), or null
export function recordPill({ recording = false, elapsed = "", scene = "", minutes = null } = {}) {
  const low = Number.isFinite(minutes) && minutes < LOW_ROOM_MIN;
  const room = Number.isFinite(minutes) ? roomText(minutes) : "";
  if (!recording) return { main: "Record", sub: room ? `Room for ${room}` : "Shift + V", tone: low ? "low" : "idle" };
  const sub = [scene, room ? `${room} left` : ""].filter(Boolean).join(" · ");
  return { main: elapsed || "Recording", sub, tone: low ? "low" : "on" };
}

// The launch monitor's pill: amber unless it's connected (status classes:
// "ok", "warn", "off" - app.js showStatus).
export function monitorTone(cls) {
  return cls === "ok" ? "ok" : "warn";
}

// What the where and hole pills say.
//   where   bartabs.mjs whereNow: { door, tab, at } or null
//   hole    { number, par, yards } on the course with a round going, or null
// -> { door, place, hole: { line, length } | null }
export function stripWords({ where = null, hole = null } = {}) {
  return {
    door: where?.tab ?? "Home",
    place: where?.at || where?.tab || "Home",
    hole: hole && Number.isFinite(hole.number) ? { line: `Hole ${hole.number}${hole.par ? ` · Par ${hole.par}` : ""}`, length: Number.isFinite(hole.yards) ? `${Math.round(hole.yards)} yds` : "" } : null,
  };
}

// The number on the mark: what's waiting on you behind Home (the Tour's
// week not played yet, Online's ladders and seasons). "" for none.
export function markCount(n) {
  const k = Math.max(0, Math.floor(Number(n) || 0));
  return k ? (k > 9 ? "9+" : String(k)) : "";
}

// ---- Where each piece goes --------------------------------------------------------------

// A row's stretches clear of a blank area: [{ x0, x1 }].
function segments(W, y, blank) {
  const all = { x0: PAD, x1: W - PAD };
  if (!blank || blank.y >= y + ROW_H || blank.y + blank.h <= y || blank.x >= all.x1 || blank.x + blank.w <= all.x0) return [all];
  return [
    { x0: all.x0, x1: blank.x - GAP },
    { x0: blank.x + blank.w + GAP, x1: all.x1 },
  ].filter((s) => s.x1 - s.x0 >= MIN_SEG);
}

// Every piece placed: one row at ONE_ROW and wider (wrapping only if the
// pieces don't fit), two lines below it - the first from the mark to the
// hole with the tools at its right, the second from who's hitting on.
// Round a blank area that reaches the strip, the pieces go either side of
// it. A piece wider than a whole stretch is narrowed to it (its words cut
// short), so nothing ever overlaps or leaves the window.
//   W      the window's width
//   items  [{ id, w }] in STRIP's order, only those showing; w its width
//   blank  the blank area in pixels { x, y, w, h }, or null
// -> { h, rows, at: { id: { x, y, w, h } }, dropped: [ids] }
export function placeStrip({ W, items, blank = null }) {
  const spec = (id) => STRIP.find((s) => s.id === id) ?? { side: "left" };
  const one = W >= ONE_ROW;
  const at = {};
  const dropped = [];
  const rows = [];
  const rowAt = (r) => (rows[r] ??= { y: PAD + r * (ROW_H + GAP), segs: segments(W, PAD + r * (ROW_H + GAP), blank).map((s) => ({ ...s, cur: s.x0, end: s.x1 })) });
  const fits = (seg, w) => seg.cur + w <= seg.end + 0.5;
  const put = (id, r, seg, w) => {
    at[id] = { x: Math.round(seg.cur), y: rowAt(r).y, w: Math.round(w), h: ROW_H };
    seg.cur += w + GAP;
  };

  // The tools at the right, right aligned: on the first row when they all
  // fit there (the clock only with room to spare), else on a row of their
  // own below the rest. From the last stretch leftwards, each into the
  // next stretch along when it doesn't fit.
  const right = items.filter((i) => spec(i.id).side === "right");
  const left = items.filter((i) => spec(i.id).side !== "right");
  const width = (list) => list.reduce((s, i) => s + i.w, 0) + Math.max(0, list.length - 1) * GAP;
  // (The second line starts at who's hitting - or, with that hidden, the
  // first piece after it: the strip's height never changes with the mode.)
  const line2 = STRIP.findIndex((x) => x.line2);
  const second = (i) => STRIP.findIndex((x) => x.id === i.id) >= line2;
  const breakAt = left.findIndex(second);
  const leftOn1 = one || breakAt < 0 ? left : left.slice(0, breakAt);
  const spare = right.filter((i) => spec(i.id).spare);
  let tools = right.filter((i) => !spec(i.id).spare);
  // Whether the tools go right aligned into a row's stretches (trying it
  // on copies first): leaves the stretches' ends moved in when they do.
  const rightInto = (r, list, { dry = false } = {}) => {
    const segs = rowAt(r).segs.map((g) => ({ ...g }));
    const placed = {};
    let k = segs.length - 1;
    for (const i of [...list].reverse()) {
      while (k >= 0 && segs[k].end - i.w < segs[k].cur - 0.5) k -= 1;
      if (k < 0) return false;
      segs[k].end -= i.w;
      placed[i.id] = { x: Math.round(segs[k].end), y: rowAt(r).y, w: Math.round(i.w), h: ROW_H };
      segs[k].end -= GAP;
    }
    if (dry) return true;
    Object.assign(at, placed);
    rowAt(r).segs.forEach((g, n) => (g.end = segs[n].end));
    return true;
  };
  // (Room on the first row for the tools and what goes before them.)
  const firstFits = (list) => {
    const one1 = rowAt(0).segs.length === 1 ? rowAt(0).segs[0] : null;
    if (one1) return width(leftOn1) + GAP + width(list) <= one1.x1 - one1.x0;
    return rightInto(0, list, { dry: true });
  };
  if (spare.length && firstFits([...spare, ...tools])) tools = right;
  else dropped.push(...spare.map((i) => i.id));
  const toolsFirst = rightInto(0, tools, { dry: true });
  if (toolsFirst) rightInto(0, tools);

  // The rest from the left, in order, onto the next stretch or row when
  // one doesn't fit.
  let r = 0;
  let s = 0;
  for (const i of left) {
    if (!one && second(i) && r === 0) (r = 1), (s = 0);
    for (;;) {
      const seg = rowAt(r).segs[s];
      if (!seg) {
        r += 1;
        s = 0;
        if (r > 12) break;
        continue;
      }
      if (fits(seg, i.w)) {
        put(i.id, r, seg, i.w);
        break;
      }
      // Too wide for any whole stretch: narrowed to the one it starts.
      const widest = Math.max(...rowAt(r).segs.map((g) => g.end - g.x0));
      if (seg.cur === seg.x0 && i.w > widest && seg.end - seg.x0 >= MIN_SEG) {
        put(i.id, r, seg, seg.end - seg.x0);
        break;
      }
      s += 1;
    }
  }
  if (!toolsFirst) {
    let row = Math.max(-1, ...Object.values(at).map((a) => Math.round((a.y - PAD) / (ROW_H + GAP)))) + 1;
    while (!rightInto(row, tools) && row < 12) row += 1;
  }
  const used = Math.max(0, ...Object.values(at).map((a) => a.y + a.h));
  const n = Math.max(1, Math.round((used - PAD + GAP) / (ROW_H + GAP)));
  return { h: used + PAD, rows: n, at, dropped };
}
