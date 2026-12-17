// A player's stats log read into what the report is made from (part of
// sim/statsreport.mjs): their shots, games and skill points, each line
// that changes a shot laid on it, the days and sessions left out or made
// Experimental. The lines are as the stats file keeps them (described at
// the top of server/stats.mjs, which reads and writes the file); a browser
// reads the same lines from the player's Google Drive.
//
// An entry: { name, shots (in time order), byId, games, skills, days,
// dayVersion, merge (what the log has, for taking another device's lines:
// drivesync.mjs), counted (what's normal for the player: historyOf) }.

import { judgeOld, applySay } from "../shotstats.mjs";
import { applyPower, afterSay } from "../modswing.mjs";
import { applyNote } from "../shotnotes.mjs";
import { applyDayMark, applySessionMark, countedShots } from "../statdays.mjs";
import { newIndex, noteLine } from "../drivesync.mjs";
import { upToDate } from "./carry.mjs";

// A player with nothing yet.
export function newEntry(name) {
  return { name, shots: [], byId: new Map(), games: [], skills: [], broken: false, days: new Map(), dayVersion: 0, merge: newIndex() };
}

// A player's entry from their log's text (one JSON line each).
export function readLog(name, raw = "") {
  const entry = newEntry(name);
  // Shots first, then the lines that change them, each in the file's
  // order: a line from another device can come before the shot it's about
  // arrives (drivesync.mjs) - a device's own lines are always after.
  const later = [];
  for (const line of raw.split("\n")) {
    if (!line.trim()) continue;
    let o;
    try {
      o = JSON.parse(line);
    } catch {
      continue; // a line cut short by a power cut; the rest still count
    }
    // (A line that isn't a { ... } - null, a number - isn't one of ours.)
    if (!o || typeof o !== "object" || Array.isArray(o)) continue;
    if (o.id && o.r) applyLine(entry, o);
    else later.push(o);
  }
  for (const o of later) applyLine(entry, o);
  // In time order (a phone's shots are filed after the PC's own, at the
  // times they were made: phonestats.mjs).
  inTimeOrder(entry);
  // Shots from before strikes were judged are judged now, in memory -
  // against the shots that count (not experimental ones - mouse swings, a
  // day marked so - nor a day left out), as every other normal is.
  judgeOld(countedShots(entry.shots, entry.days));
  return entry;
}

// One line laid on the entry, as the log is read or a line is added.
export function applyLine(entry, o) {
  if (entry.merge) noteLine(entry.merge, o);
  if (applyDayLine(entry, o)) return;
  if (o.fix) {
    const s = entry.byId.get(o.fix);
    if (s) {
      // (The club it was hit with selected, kept as the club changes.)
      if (typeof o.c === "string" && o.c !== s.c) s.sel ??= s.c;
      if (typeof o.c === "string") s.c = o.c;
      if (o.by === "auto") s.auto = 1;
      else delete s.auto;
      if (o.ans === "undo") {
        // An answer taken back: waiting for one again.
        s.ok = false;
        delete s.ans;
      } else {
        s.ok = true;
        s.ans = o.ans;
      }
      if (typeof o.st === "string") s.st = o.st;
    }
  } else if (o.mark) {
    const s = entry.byId.get(o.mark);
    if (s && typeof o.q === "string") afterSay(applySay(s, o.q), o.q);
  } else if (o.pow) {
    const s = entry.byId.get(o.pow);
    if (s) applyPower(s, o.pw);
  } else if (o.note) {
    const s = entry.byId.get(o.note);
    if (s) applyNote(s, o);
  } else if (o.unp) {
    const s = entry.byId.get(o.unp);
    if (s && (o.n === 1 || o.n === 2)) s.up = (s.up ?? 0) + o.n;
  } else if (o.kd) {
    const s = entry.byId.get(o.kd);
    if (s) {
      if (o.k) s.k = o.k;
      if (typeof o.st === "string") s.st = o.st;
      if (o.odd) s.odd = o.odd;
      else delete s.odd;
    }
  } else if (o.game) {
    entry.games.push({ ...o.game, t: o.t });
  } else if (o.sk) {
    // The player's skill points as spent (sim/skills.mjs): the latest
    // counts.
    entry.skills.push({ ranks: o.sk, t: o.t, re: o.re === 1 });
  } else if (o.id && o.r) {
    const shot = upToDate(o);
    entry.shots.push(shot);
    entry.byId.set(shot.id, shot);
  }
}

// A day line, as the file is read or one is added. True when it was one.
export function applyDayLine(entry, o) {
  if (typeof o?.ses === "string") {
    if (applySessionMark(entry.days, o)) entry.dayVersion++;
    return true;
  }
  if (typeof o?.day !== "string") return false;
  if (applyDayMark(entry.days, o)) entry.dayVersion++;
  return true;
}

// A player's shots and games in time order, as everything that reads them
// expects - they're filed in it, but for a phone's, filed later at the
// times they were made (phonestats.mjs). (A stable sort: shots made at the
// same moment keep their order.)
export function inTimeOrder(entry) {
  for (const list of [entry.shots, entry.games, entry.skills ?? []]) {
    if (list.some((x, i) => i > 0 && (x.t ?? 0) < (list[i - 1].t ?? 0))) list.sort((a, b) => (a.t ?? 0) - (b.t ?? 0));
  }
  // (What's normal for the player is made again from them: history.)
  entry.counted = null;
}

// The shots what's normal for a player is made from (statdays.mjs
// countedShots: not experimental, not on a day left out). Kept up to date
// as shots come in rather than sorted out afresh for every one; made
// again when a day is left out, put back or marked Experimental.
export function historyOf(entry) {
  const c = entry.counted;
  if (c && c.version === entry.dayVersion && c.n <= entry.shots.length) {
    if (c.n < entry.shots.length) {
      for (const s of countedShots(entry.shots.slice(c.n), entry.days)) c.list.push(s);
      c.n = entry.shots.length;
    }
    return c.list;
  }
  entry.counted = { version: entry.dayVersion, n: entry.shots.length, list: countedShots(entry.shots, entry.days) };
  return entry.counted.list;
}
