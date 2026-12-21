// What the sign-in card says to someone arriving for the first time
// (docs/NEXT-PLAN.md, O1: the door). Pure: public/signin.js draws it.
//
// Google's side of the game ("A2 Golf" in Google's console) is in its
// Testing stage until the owner publishes it there: only the Google
// accounts the owner has added as testers can sign in, and anyone else
// gets Google's own "Access blocked" page. Until then the card leads with
// the email way, which works for anyone, and says under Google's button
// what to do if Google turns them away - so nobody meets a dead end.
//
// The one switch: once Google's console says the app is published (In
// production), set this true and Google leads again.
export const GOOGLE_PUBLISHED = false;

// The card's two ways in, in the order they're shown: "google" only where
// this copy can sign in with Google (googleWay: "desktop", "browser",
// "idToken"; null - inside the phone app's page - has email only).
export function signInOrder({ googleWay = null, published = GOOGLE_PUBLISHED } = {}) {
  if (!googleWay) return ["email"];
  return published ? ["google", "email"] : ["email", "google"];
}

// The line between the two ways.
export function orWords(first) {
  return first === "google" ? "Or with your email:" : "Or with Google:";
}

// The line under Google's button while it's still in Testing.
export function googleCaution({ published = GOOGLE_PUBLISHED } = {}) {
  return published ? null : "Google sign-in is still opening up. If Google says access is blocked, use your email above - it works for anyone, and you can add Google later.";
}

// While Google's page is open (the PC: in their browser; the phone: its
// browser), and the card waits for them back.
export function googleWaiting({ phone = false, published = GOOGLE_PUBLISHED } = {}) {
  const first = phone ? "Sign in with Google in your browser, then come back here..." : "Finish signing in on Google's page in your browser...";
  return published ? first : `${first} If Google says access is blocked, close it and sign in with your email here instead.`;
}

// No internet when signing in for the first time: what's wrong, and that
// it's needed only once (after that the game opens as them, offline too).
export const NEED_INTERNET = "A² Golf needs the internet once, to sign you in - after that it opens as you with or without it. Check the connection and try again.";

// What the card says when it opens: the internet line if the device says
// it's offline, else nothing.
export function openingWords({ online = true } = {}) {
  return online === false ? NEED_INTERNET : "";
}

// ---- Playing as a guest (O1, step 4; the owner's pick, 13 December 2026:
// "Web version only") -------------------------------------------------------
//
// The web version lets a visitor play before signing in - the range, the
// greens, a course - as Guest, with nothing kept to an account; the card
// asks again for what needs one: keeping their rounds, the Tour, online.
// The PC and the phone app still ask before play (the owner's 10 November
// ask), as they're installed on purpose.
export const guestAllowed = ({ web = false } = {}) => !!web;

// Where the card is up: required (no Close, Esc kept) only where a guest
// can't play and the tools haven't skipped it.
export const signInRequired = ({ web = false, skipped = false } = {}) => !skipped && !guestAllowed({ web });

// The guest's button and its line, at the top of the card.
export const GUEST_BUTTON = "Play as a guest";
export const GUEST_LINE = "Try it now - nothing's kept to an account. Sign in any time from the player name to keep your rounds, and for the Tour and playing online.";

// Why the card's come up again for a guest (need): its heading and line.
export const GUEST_NEEDS = {
  online: { title: "Sign in to play online", line: "Playing online is for players signed in, so the others know who they're playing." },
  tour: { title: "Sign in for the Tour", line: "The Tour keeps each player's card under their account." },
};
// Everything online is for players signed in (the owner, 19 December 2026:
// "Make sure the playing options are restricted to guests, anything online
// etc need sign up"): a guest plays the range, the greens, chipping,
// challenges and courses on their own; online play, the Tour, ladders and
// seasons by post, and sharing or fetching a course by its code each ask
// them to sign in first.
//   web: the web version; ready: signing in's here; signedIn: an account
//   in use.
export function guestOnly({ web = false, ready = false, signedIn = false } = {}) {
  return guestAllowed({ web }) && !!ready && !signedIn;
}
GUEST_NEEDS.share = { title: "Sign in to share courses", line: "Sharing a course by its code, and adding a friend's, are for players signed in." };
GUEST_NEEDS.ladders = { title: "Sign in for ladders and seasons", line: "Ladders and seasons played online are for players signed in, so the others know who they're playing." };

// A guest's round finished: what the toast says.
export const GUEST_ROUND = "Played as a guest - sign in from the player name to keep your rounds with you.";
