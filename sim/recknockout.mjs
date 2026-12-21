// Last One Holing in a recording (the owner, 20 December 2026: the lists
// shouldn't be copied from the game's picture into the middle of the
// recording - "it needs to be like an added feature that you add on to the
// recording screens, or only shows when you're doing last one holing.
// Probably just down one side ... it just needs to fit in with the rest of
// the themes and the scenes setouts"). The recording draws a panel of its
// own down the right of the game's picture (recknockout.js), only while a
// knockout's on; this works out where, and which rows fit.
//
// feed (course/knockout.js knockoutRecFeed): { head, clock, sudden,
// playing: [row], finished: [row], zone: [row] }, a row { id, name, colour,
// score, me, watched }.

// The panel's place in the game's picture r, as shares of it: down the
// right, clear of the title plates along the top and the shot's numbers
// along the bottom that the scenes put there.
export const REC_KO = { right: 0.015, width: 0.2, top: 0.13, bottom: 0.8, minWidth: 230, rowH: 0.034, most: 26 };

// Where the panel goes in r ({ x, y, w, h }, the recording's pixels), H
// the picture's height: { x, y, w, h }, its rows' height and how many fit.
export function recKnockoutBox(r, H, K = REC_KO) {
  const w = Math.min(r.w * 0.45, Math.max((K.minWidth * H) / 1080, r.w * K.width));
  const x = r.x + r.w - w - r.w * K.right;
  const y = r.y + r.h * K.top;
  const h = r.h * (K.bottom - K.top);
  const rowH = Math.max(10, H * K.rowH * Math.min(1, r.h / H + 0.25));
  return { x, y, w, h, rowH, rows: Math.max(4, Math.min(K.most, Math.floor(h / rowH))) };
}

// The panel in a place of its own: a scene's Last One Holing layer
// (sim/videolayout.mjs, kind "knockout" - the owner, 21 December 2026: "you
// need to be able to move it in the scene selector"), rect in the
// recording's pixels. The same rows' height as down the game's picture.
export function recKnockoutIn(rect, H, K = REC_KO) {
  const rowH = Math.max(10, H * K.rowH);
  return { x: rect.x, y: rect.y, w: rect.w, h: rect.h, rowH, rows: Math.max(4, Math.min(K.most, Math.floor(rect.h / rowH))) };
}

// Where the layer goes in a scene that has none yet: where the panel's
// drawn now, down the right of the scene's game picture (its biggest
// game layer), as shares of the picture - so a scene looks as it did
// until the layer's moved. layout: { layers }; W x H: the picture it's
// worked out at.
export function recKnockoutShares(layout, W = 1920, H = 1080) {
  const games = (layout?.layers ?? []).filter((l) => l.kind === "game");
  const g = games.sort((a, b) => b.w * b.h - a.w * a.h)[0] ?? { x: 0, y: 0, w: 1, h: 1 };
  const b = recKnockoutBox({ x: g.x * W, y: g.y * H, w: g.w * W, h: g.h * H }, H);
  const r4 = (v) => Math.round(v * 10000) / 10000;
  return { x: r4(b.x / W), y: r4(b.y / H), w: r4(b.w / W), h: r4(b.h / H) };
}

// What the designer's preview shows in the layer with no knockout on: a
// made-up field, so it can be seen, placed and sized.
export const SAMPLE_KO_FEED = {
  head: "24 left · about 5 go",
  clock: "1:42",
  playing: [
    { id: "me", name: "You", colour: "", score: "2", me: true },
    { id: "s1", name: "Sam", colour: "#8fd3ff", score: "3" },
    { id: "s2", name: "Priya", colour: "#ffa94d", score: "2" },
    { id: "s3", name: "Jo", colour: "#7ed957", score: "1" },
  ],
  finished: [
    { id: "s4", name: "Alex", colour: "#ffd23f", score: "Birdie" },
    { id: "s5", name: "Chris", colour: "#c79bff", score: "Par" },
    { id: "s6", name: "Morgan", colour: "#ff9ec7", score: "Par" },
  ],
  zone: [
    { id: "s7", name: "Taylor", colour: "#9be3d4", score: "Double" },
    { id: "s8", name: "Robin", colour: "#e0c38c", score: "Bogey" },
  ],
  zoneN: 2,
};

// What's drawn, in order, in `rows` lines: the head (and your clock with
// it), "Playing · n" and as many playing as fit (you always among them),
// "Finished · n" and the best of them, and those going out as it stands -
// all of them, or the first few (nearest the line), you among them. Each line { kind: "head" | "title" | "row" | "zoneTitle" |
// "zone", text?, row? }.
export function recKnockoutLines(feed, rows) {
  if (!feed) return [];
  const out = [{ kind: "head", text: feed.head, clock: feed.clock ?? "" }];
  const left = rows - 1;
  const playing = feed.playing ?? [];
  const finished = feed.finished ?? [];
  const zone = feed.zone ?? [];
  // Room shared out: the zone first (up to 4 of it), then the playing and
  // the finished in proportion, each list's title taking a line.
  const zoneN = zone.length ? Math.min(zone.length, 4, Math.max(1, left - 6)) : 0;
  const room = left - (zoneN ? zoneN + 1 : 0) - (playing.length ? 1 : 0) - (finished.length ? 1 : 0);
  const want = playing.length + finished.length;
  let p = want ? Math.min(playing.length, Math.round((room * playing.length) / want)) : 0;
  let f = Math.min(finished.length, room - p);
  p = Math.min(playing.length, room - f);
  const pick = (list, n) => {
    const shown = list.slice(0, Math.max(0, n));
    const me = list.find((q) => q.me);
    if (me && !shown.includes(me) && shown.length) shown[shown.length - 1] = me;
    return shown;
  };
  if (playing.length) out.push({ kind: "title", text: `Playing · ${playing.length}` }, ...pick(playing, p).map((row) => ({ kind: "row", row })));
  if (finished.length) out.push({ kind: "title", text: `Finished · ${finished.length}` }, ...pick(finished, f).map((row) => ({ kind: "row", row })));
  if (zoneN) {
    const z = zone.slice(0, zoneN);
    const me = zone.find((q) => q.me);
    if (me && !z.includes(me)) z[z.length - 1] = me;
    out.push({ kind: "zoneTitle", text: `Out as it stands · ${feed.zoneN ?? zone.length}${feed.onPace ? " · slowest go" : feed.countedBack ? " · on the round so far" : ""}` }, ...z.map((row) => ({ kind: "zone", row })));
  }
  return out;
}
