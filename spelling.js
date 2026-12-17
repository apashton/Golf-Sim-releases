// The game's spelling on a page: UK English as it's written, or US English
// (Settings, Screens, Menus and buttons: Spelling; the words and why are in
// sim/spelling.mjs).
//
// UK does nothing at all: the page is as it was written, and nothing
// watches it. US goes over the page's words once and then watches for new
// ones - a menu drawn, a message, a tip - changing each as it arrives, so
// no part of the game has to ask which spelling is on. Back to UK, each
// word changed is put back as it was.

import { loadSetting, saveSetting } from "./util.js";
import { cleanSpelling, hasUkWord, Speller, SPELT_ATTRIBUTES, NOT_SPELT } from "./sim/spelling.mjs";

export const spelling = () => cleanSpelling(loadSetting("spelling", "uk"));

const speller = new Speller();
// The pages watched: this one, and the controls window while it's open.
const docs = new Set();
let watcher = null;

const WATCH = { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: SPELT_ATTRIBUTES };
const TEXT = 3;
const ELEMENT = 1;

// Someone's own words (a box being typed in) and the page's code are left.
const left = (node) => !!(node.nodeType === ELEMENT ? node : node.parentElement)?.closest?.(NOT_SPELT);

function text(node, us) {
  if (!us) return speller.textBack(node);
  return hasUkWord(node.data) && !left(node) && speller.text(node);
}

function attributes(el, us) {
  for (const name of SPELT_ATTRIBUTES) {
    if (us) hasUkWord(el.getAttribute(name)) && speller.attr(el, name);
    else speller.attrBack(el, name);
  }
}

// Everything under a node: its text and its elements' attributes.
function sweep(root, us) {
  if (!root) return;
  if (root.nodeType === TEXT) return void text(root, us);
  if (root.nodeType !== ELEMENT) return;
  if (us && left(root)) return;
  attributes(root, us);
  const walk = root.ownerDocument.createTreeWalker(root, 5); // elements and text
  for (let node = walk.nextNode(); node; node = walk.nextNode()) {
    if (node.nodeType === TEXT) text(node, us);
    else attributes(node, us);
  }
}

// New words on a watched page. (Its own changes come back round here once,
// find nothing left to change, and stop.)
function seen(records) {
  for (const r of records) {
    if (r.type === "characterData") text(r.target, true);
    else if (r.type === "attributes") hasUkWord(r.target.getAttribute(r.attributeName)) && !left(r.target) && speller.attr(r.target, r.attributeName);
    else for (const node of r.addedNodes) sweep(node, true);
  }
}

// On this page, and any others showing the game's controls.
export function applySpelling(which, more = []) {
  for (const doc of [document, ...more]) if (doc?.documentElement) docs.add(doc);
  // (A controls window since closed.)
  for (const doc of docs) if (!doc.defaultView) docs.delete(doc);
  const us = cleanSpelling(which) === "us";
  if (us) {
    watcher ??= new MutationObserver(seen);
    for (const doc of docs) {
      watcher.observe(doc.documentElement, WATCH);
      sweep(doc.documentElement, true);
    }
  } else if (watcher) {
    watcher.disconnect();
    watcher = null;
    for (const doc of docs) sweep(doc.documentElement, false);
  }
  return us ? "us" : "uk";
}

export function setSpelling(which, more) {
  const s = cleanSpelling(which);
  saveSetting("spelling", s);
  return applySpelling(s, more);
}
