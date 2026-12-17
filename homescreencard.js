// The web version's Add to Home Screen card, on Home (phonehome.js) - where
// the browser offers it: Chromium's own question behind a button (its
// beforeinstallprompt, caught by pocket/offline.js), or on an iPhone or
// iPad, whose browsers have no button, Share -> Add to Home Screen said.
// Shown on the first visit the browser offers it, until it's put away;
// never in the apps (it's the web's pages' alone), never once it's on the
// Home Screen. When and what it says: sim/weboffline.mjs homeScreenCard,
// HOME_SCREEN_WORDS.

import { homeScreenCard, iosSafari, phoneOrTablet, openedStandalone, HOME_SCREEN_WORDS } from "./sim/weboffline.mjs";
import { esc, loadSetting, saveSetting } from "./util.js";

const KEY = "homeScreenCard";
// This page's opening (the card stays for the page that first shows it).
const OPENED = Date.now();

// Which card now: "prompt", "ios" or null.
export function homeScreenKind(w = globalThis) {
  const off = w.a2offline;
  const device = { userAgent: w.navigator?.userAgent ?? "", maxTouchPoints: w.navigator?.maxTouchPoints ?? 0 };
  return homeScreenCard({
    web: !!w.a2web,
    app: !!w.Capacitor?.isNativePlatform?.(),
    mobile: phoneOrTablet(device),
    standalone: openedStandalone(w) || !!off?.installed,
    canPrompt: !!off?.install,
    ios: iosSafari(device),
    saved: loadSetting(KEY, null),
    pageOpenedAt: OPENED,
  });
}

// The card's HTML ("" for none) - and, as it's first shown, kept that it was.
export function homeScreenHtml(w = globalThis) {
  const kind = homeScreenKind(w);
  if (!kind) return "";
  const saved = loadSetting(KEY, null);
  if (saved?.shownAt == null) saveSetting(KEY, { ...(saved ?? {}), shownAt: OPENED });
  const words = HOME_SCREEN_WORDS[kind];
  return `<section class="home-screen-card" data-home-screen="${kind}"><b>${esc(words.title)}</b><span>${esc(words.line)}</span><div class="ch-buttons">${words.yes ? `<button data-home-screen-yes>${esc(words.yes)}</button>` : ""}<button data-home-screen-no>${esc(words.no)}</button></div></section>`;
}

// A press on it (true if it was the card's): its button asks the browser;
// put away, it's gone for good. redraw: Home drawn again.
export function homeScreenClick(b, redraw, w = globalThis) {
  if (b.dataset?.homeScreenYes != null) {
    saveSetting(KEY, { ...(loadSetting(KEY, null) ?? {}), dismissed: true });
    w.a2offline
      ?.offerInstall()
      .catch(() => null)
      .then(redraw);
    return true;
  }
  if (b.dataset?.homeScreenNo != null) {
    saveSetting(KEY, { ...(loadSetting(KEY, null) ?? {}), dismissed: true });
    redraw();
    return true;
  }
  return false;
}
