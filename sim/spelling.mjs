// The game's spelling: UK English as it's written, or US English (Settings,
// Screens, Menus and buttons: Spelling - the owner, 6 December 2026: "Set
// to UK, but allow for region change to US").
//
// The game is written in UK English, where the word is two: you practise
// (the verb) on the practice green (the noun). In US English it's practice
// for both. So UK is the words as they are, and US changes only the verb -
// practise, practises, practised, practising - wherever the game shows it:
// spelling.js does that to the page's words as they're drawn, so nothing
// that writes a word needs to know, and a word written tomorrow follows
// too. Keep writing the game's words in UK English.
//
// A name is the noun: the Practice door and tab, Practice's page, the
// practice plan. Only what you do is the verb: Practise this, Practise
// next, Practise this week's green, Where to practise. (The door was once
// written "Practise"; the owner, 9 December 2026: "We've still got practice
// spelt P-R-A-C-T-I-S-E in the menu".)
//
// Only this word: a name can hold others (Auld Grey Links, a club called
// the Golf Centre), and a name is never respelt.

export const SPELLINGS = [
  { value: "uk", label: "UK English" },
  { value: "us", label: "US English" },
];
export const cleanSpelling = (spelling) => (spelling === "us" ? "us" : "uk");

// Quick: is there anything in these words US English spells differently?
// (Asked of every word drawn while US is on, so it's the cheap one.)
const ANY = /practis/i;
export const hasUkWord = (text) => typeof text === "string" && ANY.test(text);

// The verb in each of its forms, as a word of its own, in any case.
const VERB = /\b(practi)(s)(e[sd]?|ing)\b/gi;

// Words as US English spells them: Practise -> Practice, practising ->
// practicing, PRACTISED -> PRACTICED. The noun's the same in both.
export function usWords(text) {
  if (!hasUkWord(text)) return text;
  return text.replace(VERB, (_all, stem, s, end) => stem + (s === "S" ? "C" : "c") + end);
}

// Words in a spelling.
export const spelt = (text, spelling) => (cleanSpelling(spelling) === "us" ? usWords(text) : text);

// What on a page is words for a person: its text, and these attributes.
export const SPELT_ATTRIBUTES = ["title", "aria-label", "placeholder", "alt"];

// Where words are someone's own or the page's code, left alone.
export const NOT_SPELT = "script, style, textarea, [contenteditable]";

// Keeps what it changed, so UK comes back exactly as it was written -
// "practice" alone can't say whether it was the verb. It works on anything
// shaped like a page's nodes: text with .data, elements with getAttribute
// and setAttribute.
export class Speller {
  constructor() {
    this.texts = new WeakMap();
    this.attrs = new WeakMap();
  }

  // A piece of text into US English. True if it changed.
  text(node) {
    const uk = node?.data;
    if (!hasUkWord(uk)) return false;
    const us = usWords(uk);
    if (us === uk) return false;
    this.texts.set(node, { uk, us });
    node.data = us;
    return true;
  }

  // And back - only while it still says what was put there.
  textBack(node) {
    const kept = this.texts.get(node);
    if (!kept) return false;
    this.texts.delete(node);
    if (node.data !== kept.us) return false;
    node.data = kept.uk;
    return true;
  }

  // One of an element's attributes into US English.
  attr(el, name) {
    const uk = el?.getAttribute?.(name);
    if (!hasUkWord(uk)) return false;
    const us = usWords(uk);
    if (us === uk) return false;
    this.attrs.set(el, { ...this.attrs.get(el), [name]: { uk, us } });
    el.setAttribute(name, us);
    return true;
  }

  attrBack(el, name) {
    const all = this.attrs.get(el);
    const kept = all?.[name];
    if (!kept) return false;
    delete all[name];
    if (el.getAttribute(name) !== kept.us) return false;
    el.setAttribute(name, kept.uk);
    return true;
  }
}
