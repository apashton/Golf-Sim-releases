// What My stats asks for, read from its address (part of
// sim/statsreport.mjs): the player and the view the page wants, as the
// server reads them (server/stats.mjs handle) and as the stats page on the
// web reads them (statsweb/page.mjs answers the same addresses in the
// page itself) - one reading, so the two can't take a view differently.
//
//   /api/stats/players                       everyone's row (playerRow)
//   /api/stats/player?name&period&days&formats&source&sg&hand&fortnight&since
//   /api/stats/fortnight?name&at&formats&source&sg

import { statsReport, fortnightOnly, playerRow } from "./report.mjs";

// A player's name as it's kept: trimmed, at most 20 letters.
const MAX_NAME = 20;
export function cleanName(name) {
  return typeof name === "string" ? name.trim().slice(0, MAX_NAME) : "";
}

// A player's file name (without .jsonl): their name lower case, letters
// and numbers - so "ava test" is Ava Test's, on the server and here.
export function playerFile(name) {
  const slug = name
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (slug) return slug.slice(0, 40);
  let h = 0;
  for (const ch of name) h = (h * 31 + ch.codePointAt(0)) >>> 0;
  return `player-${h.toString(36)}`;
}

// /api/stats/player's question: { name, opts } (statsReport's options, but
// for the time), name "" when there's none.
export function playerAsk(params) {
  const name = cleanName(params.get("name"));
  const since = params.has("since") ? Number(params.get("since")) : null;
  const q = (k) => params.get(k) ?? undefined;
  const filter = { period: q("period"), days: q("days"), formats: q("formats"), source: q("source") };
  return { name, opts: { since: Number.isFinite(since) ? since : null, filter, sg: q("sg"), hand: q("hand") === "left" ? "left" : "right", fortnight: q("fortnight") ?? null } };
}

// /api/stats/fortnight's: { name, opts } (fortnightOnly's).
export function fortnightAsk(params) {
  const name = cleanName(params.get("name"));
  const q = (k) => params.get(k) ?? undefined;
  return { name, opts: { at: q("at") ?? null, formats: q("formats"), source: q("source"), sg: q("sg") } };
}

// The answer to one of the three, from the players' entries (readLog's)
// with nothing on disk: { status, body } - or null for any other address.
// entries: Map name -> entry; empty(name): the entry for someone with
// nothing yet (sim/statsreport/log.mjs newEntry). now: the time.
export function answerStats(pathname, params, { entries, empty, now = Date.now() }) {
  // (As the server finds a player's file: by its name, whatever its case.)
  const entryOf = (name) => entries.get(name) ?? [...entries.values()].find((e) => playerFile(e.name) === playerFile(name)) ?? empty(name);
  if (pathname === "/api/stats/players") return { status: 200, body: [...entries.values()].map(playerRow).sort((a, b) => (b.last ?? 0) - (a.last ?? 0)) };
  if (pathname === "/api/stats/player") {
    const { name, opts } = playerAsk(params);
    if (!name) return { status: 400, body: { error: "Whose stats?" } };
    return { status: 200, body: statsReport(entryOf(name), { ...opts, now }) };
  }
  if (pathname === "/api/stats/fortnight") {
    const { name, opts } = fortnightAsk(params);
    if (!name) return { status: 400, body: { error: "Whose stats?" } };
    return { status: 200, body: fortnightOnly(entryOf(name), { ...opts, now }) };
  }
  return null;
}
