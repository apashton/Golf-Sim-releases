// The stats page on the web (docs/WEEK-PLAN.md S6; docs/STATS-CLOUD-PLAN.md,
// "The stats website and phone view"): My stats as the game draws it
// (stats.html, stats.js, statsview.js - not a copy), its numbers made in
// the browser from the player's own Google Drive, read only. Nothing of a
// player's passes through anything of ours: the page asks Google, and its
// own requests for the stats (/api/stats/...) are answered in the page
// (statsweb/start.js, statsweb/page.mjs) from what it read.
//
// Pure, here:
//   statsWebPage(html)   the page, made from My stats' own (tools/statsweb.mjs
//                        writes public/statsweb.html with it)
//   webAnswer(...)       what the page's requests are answered with
//   standIn(href)        a folder of month files instead of Google - only on
//                        this computer's own server, for checking the page
//   the bar's words

import { answerStats, readLog } from "./statsreport.mjs";
import { handOf } from "./profiles.mjs";

// What only the PC's own My stats has (its Google sign-in, the phone link,
// starting again): not on the web page.
export const PC_ONLY = ["#google-wrap", "#phone-wrap", "#restart-wrap"];
// What changes a player's stats - a day or session left out, a club put
// right, a shot taken out or marked, the tidy-up: not on the web page yet
// (read only first). Hidden.
export const EDITS = [
  "#days td.actions",
  "#days-msg button",
  "#sessions td.actions",
  "#sessions-msg button",
  "#wrong .wrong-acts",
  "#wrong-msg button",
  "#odd button",
  "#tidy input[data-tidy]",
  "#tidy-go",
  "#tidy-msg button",
  "#recent button[data-id]",
];
// Shown but not changed: a shot's strike says what it is, and can't be
// picked on the web page (statsweb/page.mjs disables each as it's drawn).
export const SHOWN_ONLY = ["#recent select[data-id]"];

// My stats' own page (public/stats.html) as the web's: the page's
// requests answered in it first (statsweb/start.js, before anything else -
// the error reporter too), the web's stylesheet, the Google account bar
// under the heading, the PC's own parts and the changes hidden.
export function statsWebPage(html) {
  const swap = (s, from, to) => {
    if (!s.includes(from)) throw new Error(`My stats' page has changed: no ${from}`);
    return s.replace(from, to);
  };
  const hidden = [...PC_ONLY, ...EDITS].map((sel) => `html.stats-web ${sel}`).join(",\n      ");
  let s = html;
  s = swap(s, `<html lang="en">`, `<html lang="en" class="stats-web">\n  <!-- Made from stats.html by tools/statsweb.mjs (sim/statsweb.mjs statsWebPage): change that, then run it. -->`);
  s = swap(s, `<title>My Stats</title>`, `<title>My stats - A² Golf</title>`);
  s = swap(s, `<script src="errorreport.js"></script>`, `<!-- The page's requests for the stats answered in the page, from the player's own Google Drive: first. -->\n    <script src="statsweb/start.js"></script>\n    <script src="errorreport.js"></script>`);
  s = swap(s, `<link rel="stylesheet" href="theme.css" />`, `<link rel="stylesheet" href="theme.css" />\n    <link rel="stylesheet" href="statsweb/statsweb.css" />\n    <style>\n      ${hidden} {\n        display: none !important;\n      }\n    </style>`);
  s = swap(
    s,
    `    </header>\n`,
    `    </header>
    <section id="web-account" class="web-account" aria-label="Your Google account">
      <p id="web-state" class="small" role="status" aria-live="polite">Your stats, read from your own Google Drive - the A² Golf files the game keeps there. Sign in with the Google account your stats are kept in.</p>
      <div class="buttons"><button id="web-in" class="primary" hidden>Sign in with Google</button><button id="web-again" hidden>Read again</button><button id="web-out" hidden>Sign out</button></div>
      <label id="web-hand" class="check small" hidden title="${HAND_LINE}"><input type="checkbox" id="web-left" /> Left-handed</label>
      <p class="muted small">Read only: nothing's changed here, nor in your Drive. Nothing of yours goes anywhere but between this page and Google, and the sign-in's forgotten when the page is closed.</p>
    </section>\n`,
  );
  s = swap(s, `>Back to the sim</a>`, `>Back to the game</a>`);
  return s;
}

// The page's own requests, answered in it: My stats' three addresses from
// the players read (sim/statsreport.mjs answerStats); a change refused
// (read only); an error report kept in the page (no server to send it to);
// anything else not here. entries: Map name -> readLog's entry. hand(name):
// the player's hand, for a left-hander's tips (webHand) - the page's, over
// whatever the address says.
export function webAnswer(method, url, { entries = new Map(), now = Date.now(), hand = null } = {}) {
  const u = askedAs(url, hand);
  if (method === "POST" && u.pathname === "/api/client-error") return { status: 204, body: null };
  if (method !== "GET") return { status: 403, body: { error: "Read only here - change it on the PC's My stats" } };
  return answerStats(u.pathname, u.searchParams, { entries, empty: (name) => readLog(name, ""), now }) ?? { status: 404, body: { error: "Not on the web page" } };
}

// A request's address as the page answers it: a player's with the page's
// hand for them (hand(name), or as it was).
export function askedAs(url, hand = null) {
  const u = new URL(url, "http://page");
  if (hand && u.pathname === "/api/stats/player" && u.searchParams.get("name")) u.searchParams.set("hand", hand(u.searchParams.get("name")));
  return u;
}

// A player's hand on the web page: the PC keeps it with the player on that
// computer (sim/profiles.mjs), never in the Drive - so it's said here, and
// kept in this browser (chosen: name -> "left"/"right", the statsWebHand
// setting); not said, this browser's own saved player's (saved: its
// profiles), else right-handed.
export const HAND_LINE = "A left-hander's tips the right way round (a draw, a slice...): kept for this player in this browser";
export function webHand(name, { chosen = {}, saved = null } = {}) {
  const c = chosen?.[name];
  if (c === "left" || c === "right") return c;
  return saved ? handOf(saved, name) : "right";
}

// When the page can't make an answer from what it read (stats.js says it in
// place of the PC's "is it still running?").
export const PAGE_TROUBLE = "Couldn't show these stats on this page - press Read again, or look on the PC's My stats";

// Where Sign out goes: the page afresh, with nothing in its address (My
// stats keeps the view there on the PC: a reload would send it to the
// site).
export function afterSignOut(href) {
  const u = new URL(href);
  return u.origin + u.pathname;
}

// The page's words kept to the connection (opened with none, the web
// version's worker keeps the page): no connection said as it opens and as
// it goes, what it said before once it's back - unless quiet() (signed in:
// what was read is still there). target: the window's events.
export function watchConnection(target, { words, online, quiet = () => false, say }) {
  const connection = () => quiet() || say(connectionWords(words, online()));
  connection();
  target.addEventListener("offline", connection);
  target.addEventListener("online", connection);
  return connection;
}
// Whether a request waits for the players to be read first.
export const waitsForStats = (method, url) => method === "GET" && new URL(url, "http://page").pathname.startsWith("/api/stats/");

// The page given a folder of month files instead of Google (?standin=/path/,
// with index.json in it: sim/statsdrive.mjs folderSource) - only when it's
// served by this computer itself, from a folder on that same server: the
// folder's address, or null.
const THIS_COMPUTER = new Set(["localhost", "127.0.0.1", "[::1]"]);
export function standIn(href) {
  let u;
  try {
    u = new URL(href);
  } catch {
    return null;
  }
  const p = u.searchParams.get("standin");
  if (!p || !THIS_COMPUTER.has(u.hostname)) return null;
  if (!p.startsWith("/") || p.startsWith("//") || p.includes("\\")) return null;
  const base = new URL(p.endsWith("/") ? p : `${p}/`, u.origin);
  return base.origin === u.origin ? base.href : null;
}

// ---- The bar's words ------------------------------------------------------------

export function readingWords({ done = 0, total = 0 } = {}) {
  return total ? `Reading your stats from Google Drive: ${done} of ${total} files...` : "Looking for your A² Golf stats in Google Drive...";
}
// What was found: names in a list, and where (whose Drive: email or null;
// place: somewhere else, said as it is).
export function foundWords(names, { whose = null, place = null } = {}) {
  const where = place ?? (whose ? `${whose}'s Google Drive` : "Google Drive");
  if (!names.length) return `No A² Golf stats in ${where} yet. On the PC, sign in on My stats (Your Google account) and they're kept there.`;
  const list = names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names.at(-1)}`;
  return `${list} - from ${where}.`;
}
// With no connection (the page opened offline: the web version's worker
// keeps it, sim/weboffline.mjs - but never what Google sends), what it
// says in place of anything else; online, the words as they are.
export const NO_CONNECTION = "No connection: your stats are read from your own Google Drive, so this page needs the internet. Connect, then Sign in with Google.";
export const connectionWords = (words, online = true) => (online === false ? NO_CONNECTION : words);
// Why it couldn't (sim/drivefiles.mjs throws { error }).
export function troubleWords(err) {
  const e = String(err?.error ?? err?.message ?? err ?? "");
  if (e === "offline") return "Couldn't reach Google - check the internet and try again";
  if (e === "signin") return "Google needs you to sign in again";
  if (e === "http 403") return "Google wouldn't let the page read A² Golf's files - sign in again and leave Drive ticked";
  return e || "Something went wrong - try again";
}
