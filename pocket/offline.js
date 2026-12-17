// The web version's own script (the web build puts it in its pages' head:
// sim/webapp.mjs OFFLINE_SCRIPT - the phone app's and the PC's pages never
// have it): the service worker registered, so the game opens and plays
// with no connection once it's been visited (sim/weboffline.mjs says how,
// sim/offlineworker.mjs is the worker), and the browser's offer to add it
// to the Home Screen caught as it comes, for Home's card (phonehome.js).
// What it knows is window.a2offline: view() for Settings -> Players ->
// What's kept -> This version (offlineWords), on(fn) when it changes,
// install / offerInstall() for the card. startOffline(win) does it all
// for a window (the page's own as it loads; the tests' in test/weboffline).

import { canKeepOffline, offlineState, takeAtOpening, roundUnderWay, shouldCheck, loadedFiles, phoneOrTablet, holdInstallOffer, SW_FILE } from "../sim/weboffline.mjs";
import { versionWords } from "../sim/webapp.mjs";

const TOOK = "a2golf.tookNewVersion";
// (Home's card's own setting: homescreencard.js.)
const CARD = "golfsim.homeScreenCard";

export function startOffline(win) {
  const nav = win.navigator;
  const listeners = new Set();
  const tell = () => {
    for (const fn of listeners) {
      try {
        fn(a2);
      } catch {
        // (One listener's trouble is its own.)
      }
    }
  };
  const a2 = (win.a2offline = {
    supported: canKeepOffline(win),
    failed: false,
    version: null,
    newVersion: null,
    missing: 0,
    reg: null,
    // The browser's offer to add it to the Home Screen (Chromium's
    // beforeinstallprompt), while it's there.
    install: null,
    installed: false,
    on(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    view() {
      const reg = a2.reg;
      const state = offlineState({ supported: a2.supported, failed: a2.failed, controller: !!nav.serviceWorker?.controller, active: !!reg?.active, installing: !!reg?.installing, waiting: !!reg?.waiting });
      return { state, version: a2.version, newVersion: a2.newVersion, missing: a2.missing };
    },
    // The browser's own question, from the card's button: "accepted" or
    // "dismissed" (or null with nothing to ask).
    async offerInstall() {
      const offer = a2.install;
      if (!offer) return null;
      a2.install = null;
      await offer.prompt();
      const choice = await offer.userChoice.catch(() => null);
      tell();
      return choice?.outcome ?? null;
    },
  });

  const saved = () => {
    try {
      return JSON.parse(win.localStorage.getItem(CARD) ?? "null");
    } catch {
      return null;
    }
  };
  win.addEventListener("beforeinstallprompt", (e) => {
    // The card on Home asks instead of the browser's own bar - on a phone
    // or tablet, until it's put away (or was shown on an earlier visit); a
    // PC's browser offers it as ever.
    if (!holdInstallOffer({ mobile: phoneOrTablet(nav ?? {}), saved: saved(), pageOpenedAt: win.performance?.timeOrigin ?? null })) return;
    e.preventDefault();
    a2.install = e;
    tell();
  });
  win.addEventListener("appinstalled", () => {
    a2.install = null;
    a2.installed = true;
    tell();
  });

  Promise.resolve()
    .then(() => win.fetch("/pocket/app.json"))
    .then((r) => (r.ok ? r.json() : null))
    .then((app) => app && ((a2.version = versionWords(app, true)), tell()))
    .catch(() => {});

  // A message to a worker, and its answer.
  const ask = (worker, data) =>
    new Promise((resolve) => {
      if (!worker) return resolve(null);
      const ch = new win.MessageChannel();
      const t = setTimeout(() => resolve(null), 10000);
      ch.port1.onmessage = (e) => (clearTimeout(t), resolve(e.data));
      worker.postMessage(data, [ch.port2]);
    });

  // How much of this version is kept, and the newer one's number.
  async function refresh() {
    const reg = a2.reg;
    const now = nav.serviceWorker.controller;
    const state = now ? await ask(now, { a2golf: "state" }) : null;
    if (state) a2.missing = state.missing ?? 0;
    const next = reg?.waiting ?? null;
    const newer = next ? await ask(next, { a2golf: "state" }) : null;
    a2.newVersion = newer?.version ?? null;
    tell();
  }

  // The very first version takes the page that installed it: what the page
  // loaded before then is handed to it to keep too.
  async function keepLoaded() {
    // (The worker leaves out the relay's own addresses itself.)
    const urls = loadedFiles(win.performance.getEntriesByType("resource"), { origin: win.location.origin });
    const res = await ask(nav.serviceWorker.controller, { a2golf: "keep", urls });
    await refresh();
    return res;
  }

  async function start() {
    // (Every file the page loads remembered, for keepLoaded: more than the
    // browser's 250 by default.)
    win.performance.setResourceTimingBufferSize?.(5000);
    const sw = nav.serviceWorker;
    // Taken up as this page opened already (it reloaded into it): not again.
    let tookAlready = false;
    try {
      tookAlready = win.sessionStorage.getItem(TOOK) != null;
      win.sessionStorage.removeItem(TOOK);
    } catch {
      // (No session storage: it isn't taken at opening.)
      tookAlready = true;
    }
    let asked = false;
    sw.addEventListener("controllerchange", () => {
      // The new version, asked for as the page opened: into it, once.
      if (asked) return win.location.reload();
      // The very first version taking the page that installed it.
      keepLoaded().catch(() => {});
    });
    let reg;
    try {
      reg = await sw.register(`/${SW_FILE}`, { scope: "/", updateViaCache: "none" });
    } catch (err) {
      a2.failed = true;
      tell();
      console.warn("A² Golf couldn't be kept for offline play:", err?.message ?? err);
      return;
    }
    a2.reg = reg;
    // A version that couldn't be had (a file it can't do without missing,
    // or no room) with none before it: said, not "checking" for ever.
    const watch = (w) =>
      w?.addEventListener("statechange", () => {
        if (w.state === "redundant" && !reg.active && !reg.installing && !reg.waiting) a2.failed = true;
        refresh().catch(() => {});
      });
    watch(reg.installing);
    watch(reg.waiting);
    reg.addEventListener("updatefound", () => (watch(reg.installing), tell()));
    // A newer version fetched on an earlier visit, waiting: taken now, as the
    // page opens, if nothing's under way and this is the game's only page
    // (the worker counts them) - the page reloads into it before anything's
    // played. Otherwise it's taken the next time A² Golf is opened.
    // (The page a reload replaced may still be counted for a moment: asked
    // again a few times while this one's still opening.)
    const opening = () => takeAtOpening({ waiting: !!reg.waiting, active: !!reg.active, sinceOpenMs: win.performance.now(), round: roundUnderWay(win.golfsim), tookAlready });
    for (let tries = 0; tries < 5 && opening(); tries++) {
      if (tries) await new Promise((r) => setTimeout(r, 400));
      try {
        win.sessionStorage.setItem(TOOK, String(Date.now()));
      } catch {
        // (Checked above.)
      }
      asked = true;
      const r = await ask(reg.waiting, { a2golf: "take" });
      a2.opening = { at: Math.round(win.performance.now()), ...r };
      if (r?.took) break;
      asked = false;
      try {
        win.sessionStorage.removeItem(TOOK);
      } catch {
        // (As it was.)
      }
    }
    refresh().catch(() => {});
    // Asked again for a newer version when the page comes back in front (an
    // app on the Home Screen may stay open for days), at most hourly.
    let lastCheck = Date.now();
    win.document.addEventListener("visibilitychange", () => {
      if (win.document.hidden || !shouldCheck({ lastCheck })) return;
      lastCheck = Date.now();
      reg.update().catch(() => {});
    });
  }

  a2.started = a2.supported ? start() : Promise.resolve();
  return a2;
}

// The page's own, as it loads (never in Node, where there's no window).
if (typeof window !== "undefined") startOffline(window);
