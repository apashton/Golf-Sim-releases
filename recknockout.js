// Last One Holing's panel in a recording, down the right of the game's
// picture (sim/recknockout.mjs says where and which rows): drawn in the
// scenes' look when there is one - its plate, frame, typeface and colours,
// as every other box - or as the recording's own words are (a dark panel,
// the gold edge). Drawn into a canvas of its own and kept while nothing in
// it changes, copied each picture.

import { recKnockoutBox, recKnockoutIn, recKnockoutLines } from "./sim/recknockout.mjs";
import { drawPlate, drawFrame } from "./framedraw.js";
import { lookFont } from "./sim/scenelook.mjs";

const FONT = `"Segoe UI", "Helvetica Neue", Arial, sans-serif`;
const OWN = { text: "#f2f5ef", muted: "rgba(231, 239, 232, 0.72)", accent: "#ffd23f", out: "#ff8a7a", panel: "rgba(8, 14, 10, 0.72)" };

let kept = null;

// feed: course/knockout.js knockoutRecFeed. r: the game's picture in the
// recording. look: the scenes' look (sim/scenelook.mjs lookSpec) or null.
// placed: r is the panel's own place (a scene's Last One Holing layer, moved
// and sized in the Recording panel), not the game's picture it goes down
// the right of.
export function drawRecKnockout(g, feed, r, H, look = null, { placed = false } = {}) {
  if (!feed) return;
  const box = placed ? recKnockoutIn(r, H) : recKnockoutBox(r, H);
  const lines = recKnockoutLines(feed, box.rows);
  const w = Math.round(box.w);
  const h = Math.round(Math.min(box.h, box.rowH * lines.length + box.rowH * 0.8));
  const key = `${w}x${h}|${look?.key ?? "own"}|${JSON.stringify(lines)}`;
  if (kept?.key !== key) kept = { key, canvas: panelCanvas(lines, w, h, box.rowH, H, look) };
  g.drawImage(kept.canvas, Math.round(box.x), Math.round(box.y));
}

function panelCanvas(lines, w, h, rowH, H, look) {
  const c = typeof OffscreenCanvas !== "undefined" ? new OffscreenCanvas(w, h) : Object.assign(document.createElement("canvas"), { width: w, height: h });
  const g = c.getContext("2d");
  const T = look?.type;
  const ink = { text: T?.text ?? OWN.text, muted: T?.muted ?? OWN.muted, accent: T?.accent ?? OWN.accent, out: OWN.out };
  const font = (weight, size) => (look ? lookFont(look, weight, size) : `${weight} ${Math.round(size)}px ${FONT}`);
  const rect = { x: 0, y: 0, w, h };
  const radius = Math.round((10 * H) / 1080);
  if (look) {
    const width = Math.max(1, Math.round(((look.frame.thin ?? 2) * H) / 1080));
    drawPlate(g, rect, look, { width, radius, H, kind: "panel" });
    drawFrame(g, rect, look, { width, radius, H, kind: "panel" });
  } else {
    g.fillStyle = OWN.panel;
    round(g, 0, 0, w, h, radius);
    g.fill();
    g.fillStyle = OWN.accent;
    round(g, 0, 0, Math.max(4, (5 * H) / 1080), h, radius);
    g.fill();
  }
  const padX = rowH * 0.55;
  const right = w - padX;
  g.textBaseline = "middle";
  let y = rowH * 0.4;
  for (const line of lines) {
    const mid = y + rowH / 2;
    g.textAlign = "left";
    if (line.kind === "head") {
      g.font = font(800, rowH * 0.62);
      const clockW = line.clock ? g.measureText(line.clock).width + rowH * 0.5 : 0;
      g.fillStyle = ink.accent;
      g.fillText(fitText(g, line.text, right - padX - clockW), padX, mid);
      if (line.clock) {
        g.textAlign = "right";
        g.fillStyle = ink.text;
        g.fillText(line.clock, right, mid);
      }
    } else if (line.kind === "title" || line.kind === "zoneTitle") {
      g.font = font(700, rowH * 0.5);
      g.fillStyle = line.kind === "zoneTitle" ? ink.out : ink.muted;
      g.fillText(fitText(g, line.text.toUpperCase(), right - padX), padX, mid);
    } else {
      const { name, colour, score, me, watched } = line.row;
      const zone = line.kind === "zone";
      const dot = rowH * 0.16;
      if (colour) {
        g.fillStyle = colour;
        g.beginPath();
        g.arc(padX + dot, mid, dot, 0, Math.PI * 2);
        g.fill();
      }
      g.font = font(me ? 800 : 600, rowH * 0.56);
      const scoreText = String(score ?? "");
      const scoreW = scoreText ? g.measureText(scoreText).width + rowH * 0.4 : 0;
      g.fillStyle = zone ? ink.out : me ? ink.accent : ink.text;
      g.fillText(fitText(g, `${name}${watched ? " 👁" : ""}`, right - padX - dot * 3 - scoreW), padX + dot * 3, mid);
      g.textAlign = "right";
      g.fillText(scoreText, right, mid);
    }
    y += rowH;
  }
  return c;
}

// The text cut to a width, with an ellipsis.
function fitText(g, text, width) {
  if (g.measureText(text).width <= width) return text;
  let t = text;
  while (t.length > 1 && g.measureText(`${t}…`).width > width) t = t.slice(0, -1);
  return `${t}…`;
}

function round(g, x, y, w, h, r) {
  g.beginPath();
  g.roundRect ? g.roundRect(x, y, w, h, r) : g.rect(x, y, w, h);
}
