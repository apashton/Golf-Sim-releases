// Settings -> Players -> What's kept: Save my game to a file, and Load it
// back (the web version's and the phone app's - the pocket server keeps
// their game in the page; sim/gamefile.mjs says what's in the file). The
// file's made and loaded by the pocket server (GET and POST /api/gamefile,
// pocket/gamefilestore.mjs); here, it's handed to the player and a file
// they choose is handed back, asked about in the page first.

import { fileName, saveWay, fileTooBig, SAVED_WORDS } from "./sim/gamefile.mjs";
import { iosDevice, openedStandalone } from "./sim/weboffline.mjs";
import { esc, holdSettings } from "./util.js";

export const nativeApp = () => !!window.Capacitor?.isNativePlatform?.();

// Saved: downloaded (or the share sheet, on an iPhone's Home Screen). ->
// what to say.
export async function saveGameFile() {
  const r = await fetch("/api/gamefile");
  if (!r.ok) throw new Error((await r.json().catch(() => null))?.error ?? "The game couldn't be gathered into a file");
  const text = await r.text();
  const name = fileName(new Date());
  const file = new File([text], name, { type: "application/json" });
  const ios = iosDevice({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints ?? 0 });
  const way = saveWay({ app: nativeApp(), ios, standalone: openedStandalone(window), canShareFiles: !!navigator.canShare?.({ files: [file] }) });
  if (way === "share") {
    try {
      await navigator.share({ files: [file], title: name });
      return SAVED_WORDS(name);
    } catch (err) {
      if (err?.name === "AbortError") return "Not saved";
      // (Not allowed - the tap too long ago: downloaded instead.)
    }
  }
  if (!way) throw new Error("This phone app can't save a file - save it from the web version");
  const url = URL.createObjectURL(file);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return SAVED_WORDS(name);
}

// Load it back: a file chosen, what it holds and replaces said, and loaded
// only once the player says so - then the game opens again with it.
// busy(): what's under way that loading would cut short (a round), or null.
export function mountGameLoad(el, { busy = () => null } = {}) {
  const start = () => {
    el.innerHTML = '<div class="ch-buttons"><button data-load-pick>Choose the file...</button></div><input type="file" accept=".json,application/json" data-load-file hidden>';
    const input = el.querySelector("[data-load-file]");
    el.querySelector("[data-load-pick]").addEventListener("click", () => {
      const now = busy();
      if (now) return say(`Finish or leave ${now} first - loading a game opens A² Golf again.`, true);
      input.click();
    });
    input.addEventListener("change", () => input.files?.[0] && chosen(input.files[0]));
  };
  const say = (words, back = false) => {
    el.innerHTML = `<p class="small">${esc(words)}</p>` + (back ? '<div class="ch-buttons"><button data-load-back>OK</button></div>' : "");
    el.querySelector("[data-load-back]")?.addEventListener("click", start);
  };
  const post = async (text, check) => {
    const r = await fetch(`/api/gamefile${check ? "?check=1" : ""}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: text });
    return r.json();
  };
  const chosen = async (file) => {
    // (Too big to be one: not read into the page at all.)
    const big = fileTooBig(file.size);
    if (big) return say(big, true);
    say("Reading it...");
    let text;
    try {
      text = await file.text();
    } catch {
      return say("That file couldn't be read.", true);
    }
    const r = await post(text, true).catch(() => ({ ok: false, error: "It couldn't be checked." }));
    if (!r.ok) return say(r.error, true);
    el.innerHTML = `<p class="small">${esc(r.words)}</p><div class="ch-buttons"><button data-load-yes>Load it</button><button data-load-no>Not now</button></div>`;
    el.querySelector("[data-load-no]").addEventListener("click", start);
    el.querySelector("[data-load-yes]").addEventListener("click", async () => {
      const now = busy();
      if (now) return say(`Finish or leave ${now} first - loading a game opens A² Golf again.`, true);
      say("Loading it...");
      const done = await post(text, false).catch(() => ({ ok: false, error: "It couldn't be loaded." }));
      if (!done.ok) return say(done.error, true);
      // (Nothing this page still has in hand saved over what's loaded:
      // its settings held from now until it opens again.)
      holdSettings();
      say(done.words);
      setTimeout(() => location.reload(), 1500);
    });
  };
  start();
}
