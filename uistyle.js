// Menus and buttons: New or Legacy (Menu, Screens; sim/menu.mjs UI_STYLES).
// The page wears it as html[data-ui] - the controls window's too, when the
// screens are separate (screens.js) - and the stylesheets do the rest: every
// rule of the new style is under [data-ui="new"] (uistyle.css), so Legacy
// is the look as it was. The menu's own pages follow it (menu.js setStyle).
//
// And the phone's folded button: in the new style the top bar's tabs fold
// into one button saying where you are, which opens the phone's Home.

import { loadSetting, saveSetting } from "./util.js";
import { cleanUiStyle } from "./sim/menu.mjs";

export const uiStyle = () => cleanUiStyle(loadSetting("uiStyle", "new"));

// On a page (and any other window showing the game's controls).
export function applyUiStyle(style, docs = [document]) {
  for (const doc of docs) if (doc?.documentElement) doc.documentElement.dataset.ui = cleanUiStyle(style);
}

export function setUiStyle(style, docs) {
  const s = cleanUiStyle(style);
  saveSetting("uiStyle", s);
  applyUiStyle(s, docs);
  return s;
}

// Bigger top bar and side panel on a big screen (Menu, Screens): worn as
// html[data-big-bars="on"], where theme.css draws them larger by --big, as
// it does the menu. Off as it starts: they're laid out and measured by more
// of the game than the menu is, and that's only been seen in pictures (the
// owner, 12 November 2026: "make it an option").
export const BIG_SCREEN = "(min-width: 2400px) and (min-height: 1300px)";
export const bigBars = () => loadSetting("bigBars", false) === true;
export function applyBigBars(on, docs = [document]) {
  for (const doc of docs) if (doc?.documentElement) doc.documentElement.dataset.bigBars = on ? "on" : "off";
}
export function setBigBars(on, docs) {
  saveSetting("bigBars", !!on);
  applyBigBars(!!on, docs);
  return !!on;
}

// The phone's folded button (index.html #mode-pick): it says where you are
// ("Practise · Range" - sim/bartabs.mjs whereNow) and opens Home, the
// phone's hub (the owner's top bar of 29 November 2026: docs/MENU-BUILD.md
// session 3 - not the list of eight it opened before). show(where): the
// words now; open(): what a tap does.
export function modePicker(button, open = () => {}) {
  if (!button) return { show() {} };
  button.addEventListener("click", () => open());
  return {
    show(where) {
      const door = button.querySelector(".pick-door");
      const at = button.querySelector(".pick-at");
      if (door) door.textContent = where?.tab ?? "Home";
      if (at) {
        at.textContent = where?.at ?? "";
        at.hidden = !where?.at;
      }
    },
  };
}
