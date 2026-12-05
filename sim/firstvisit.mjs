// The first time the Tour's panel or the Online panel is opened, a card
// above what's in it says what it is, in three lines (docs/MENU-PLAN.md C;
// the owner, 29 November 2026: "Guiding people towards tour and online") -
// once each: put away with Got it, or by shutting the panel. Kept as the
// "firstVisit" setting, { tour, online } - which have been seen.
//
// Pure: tourpanel.js and netplay.js show it; test/firstvisit.test.mjs.

import { SHOTS } from "./tour.mjs";

export const CARDS = {
  tour: {
    title: "New to the Tour?",
    lines: [
      "Every week, the same for every player in the world: a green to putt on, up and down and a nine-hole round, each with its leaderboards.",
      "A go takes a couple of minutes: stop when you like, and the rest are there next time, until the week closes on Monday.",
      `What counts: ${SHOTS} shots a week on the green and on up and down, each as it's played, and one go at the round. Mouse, finger and controller swings have a card of their own.`,
    ],
  },
  online: {
    title: "New to playing online?",
    lines: [
      "Host a game: you get a code to give your friends. (Or type a friend's code and press Join.)",
      "Send them the code: they can join from a golf simulator, a phone or a browser.",
      "When everyone's in, press Start and play: everyone the same game, each on their own screen.",
    ],
  },
};
export const GOT_IT = "Got it";
export const PRACTISE = "Practise this week's green";

// What's been seen, as kept, made sound.
export const cleanSeen = (kept) => ({ tour: kept?.tour === true, online: kept?.online === true });

// Which cards have been seen, kept where load and save keep them.
export class FirstVisit {
  constructor({ load = () => null, save = () => {} } = {}) {
    Object.assign(this, { load, save });
  }
  // Whether a panel's card is still to be shown.
  wanted(which) {
    return Object.hasOwn(CARDS, which) && !cleanSeen(this.load())[which];
  }
  // Seen: not shown again.
  done(which) {
    if (Object.hasOwn(CARDS, which)) this.save({ ...cleanSeen(this.load()), [which]: true });
  }
}

const escape = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// The card. act: the attribute value of its buttons' data-act (got it, and
// on the Tour's, practise). practise: { ready } for the Tour's button -
// dimmed till this week's green is here.
export function cardHtml(which, { practise = null } = {}) {
  const c = CARDS[which];
  if (!c) return "";
  const button = practise
    ? `<button class="primary" data-act="practise"${practise.ready ? "" : ` disabled title="This week's green isn't here yet"`}>${escape(PRACTISE)}</button>`
    : "";
  return `<section class="online-card first-visit" data-first="${which}"><h3>${escape(c.title)}</h3><ul>${c.lines.map((l) => `<li>${escape(l)}</li>`).join("")}</ul><div class="online-field">${button}<button data-act="got-it">${escape(GOT_IT)}</button></div></section>`;
}
