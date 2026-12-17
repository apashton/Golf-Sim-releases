// The stats page on the web: its Google account bar, reading the player's
// stats from their own Google Drive, and the page's requests answered from
// them (statsweb/start.js hands them here). What it does is in
// sim/statsweb.mjs and sim/statsdrive.mjs; My stats draws it as ever.
//
// Google's own pop-up gives the page a token for the files A² Golf makes
// (drive.file, drivepermit.js) - kept in this page's memory only, sent to
// Google alone. The page only reads.

import { keepPermitInMemory, drivePermit, readyPermit, forgetPermit, endPermit } from "../drivepermit.js";
import { DriveFiles } from "../sim/drivefiles.mjs";
import { readPlayers, driveSource, folderSource } from "../sim/statsdrive.mjs";
import { webAnswer, askedAs, waitsForStats, standIn, readingWords, foundWords, troubleWords, connectionWords, watchConnection, webHand, afterSignOut, PAGE_TROUBLE, SHOWN_ONLY } from "../sim/statsweb.mjs";
import { readProfiles } from "../sim/profiles.mjs";
import { loadSetting, saveSetting } from "../util.js";

const $ = (id) => document.getElementById(id);
const json = ({ status, body }) => new Response(body == null ? null : JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });

export function start() {
  keepPermitInMemory();
  // (Read as the page opens: My stats changes the address once it's drawn.)
  const folder = standIn(location.href);
  let entries = new Map();
  // The page's stats requests wait until there are some to answer from.
  let haveThem;
  const read = new Promise((resolve) => (haveThem = resolve));
  const say = (words) => ($("web-state").textContent = words);
  const show = (el, on) => ($(el).hidden = !on);

  // Read (and read again: My stats takes in everyone afresh - stats.js).
  let readOnce = false;
  async function readFrom(source, where) {
    say(readingWords());
    const got = await readPlayers(source, { onProgress: (p) => say(readingWords(p)) });
    say(foundWords([...got.keys()], where));
    if (!got.size) return false;
    entries = new Map([...got].map(([name, { entry }]) => [name, entry]));
    show("web-hand", true);
    if (readOnce) dispatchEvent(new Event("statsweb:read"));
    readOnce = true;
    haveThem();
    return true;
  }

  // The player's hand (sim/statsweb.mjs webHand): their tick here, kept in
  // this browser, else this browser's own saved player's.
  let showing = null;
  const hand = (name) => {
    showing = name;
    const h = webHand(name, { chosen: loadSetting("statsWebHand", {}), saved: readProfiles(loadSetting("profiles", null), loadSetting("course", {}).players) });
    $("web-left").checked = h === "left";
    return h;
  };
  if (window.statsWeb) window.statsWeb.trouble = PAGE_TROUBLE;

  // Google: the press opens its window (a browser blocks one that isn't
  // from a press), then the Drive's read.
  const drive = new DriveFiles({ token: async () => (await drivePermit({ ask: false }))?.token ?? null, stale: forgetPermit });
  async function fromGoogle() {
    try {
      await drivePermit();
      const whose = await drive.whose().catch(() => null);
      await readFrom(driveSource(drive), { whose });
      show("web-in", false);
      show("web-out", true);
      show("web-again", true);
    } catch (err) {
      say(connectionWords(troubleWords(err), navigator.onLine));
    }
  }

  // (The page's own parts once it's all there: this starts in its head.)
  const whenDrawn = (fn) => (document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", fn, { once: true }) : fn());
  whenDrawn(bar);
  function bar() {
    $("web-left").addEventListener("change", (e) => {
      if (!showing) return;
      saveSetting("statsWebHand", { ...loadSetting("statsWebHand", {}), [showing]: e.target.checked ? "left" : "right" });
      redraw();
    });
    if (folder) {
      // Checking the page: a folder of month files on this computer.
      const fromFolder = () => readFrom(folderSource(folder), { place: `a folder on this computer (${new URL(folder).pathname})` }).then(() => show("web-again", true), (err) => say(troubleWords(err)));
      fromFolder();
      $("web-again").addEventListener("click", fromFolder);
    } else {
      show("web-in", true);
      // Opened with no connection (the web version keeps the page): it says
      // it needs one, and what it said before once it's back.
      watchConnection(window, { words: $("web-state").textContent, online: () => navigator.onLine, quiet: () => !$("web-out").hidden, say });
      readyPermit().catch((err) => say(connectionWords(err.message, navigator.onLine)));
      $("web-in").addEventListener("click", fromGoogle);
      $("web-again").addEventListener("click", fromGoogle);
      $("web-out").addEventListener("click", () => {
        endPermit();
        entries = new Map();
        // (Not a reload: the address could still say who - it goes to the site.)
        location.replace(afterSignOut(location.href));
      });
    }
    // A shot's strike shows what it is, but isn't picked here.
    const still = () => {
      for (const sel of document.querySelectorAll(SHOWN_ONLY.join(","))) sel.disabled = true;
    };
    new MutationObserver(still).observe(document.body, { childList: true, subtree: true });
  }

  // Checking the page (a folder standing in): what each request was
  // answered, for tools/statscheck.mjs to hold to the game's own.
  const answered = folder ? [] : null;
  if (answered && window.statsWeb) window.statsWeb.answered = answered;

  return {
    async answer(method, url) {
      if (waitsForStats(method, url.href)) await read;
      // (A player's with the page's hand for them: webHand.)
      const as = askedAs(url.href, hand);
      const a = webAnswer(method, as.href, { entries });
      answered?.push({ method, url: as.pathname + as.search, status: a.status, text: JSON.stringify(a.body) });
      return json(a);
    },
  };
}

// The player showing drawn afresh (My stats redraws on a press of their
// name): their hand changed.
function redraw() {
  document.querySelector("#players button.active")?.click();
}
