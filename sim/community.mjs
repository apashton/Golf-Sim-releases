// Where players meet: the A² Golf Discord server (the owner, 9 December
// 2026: "be able to add links and qr's for people to join from in game").
// The one place its invite is written: the game's Join our Discord (the
// card and its QR code: discordcard.js), and the website's links
// (site/index.html - the page is copied to the website as it is, so it
// can't read this; test/community.test.mjs holds every link there to this
// one). The permanent invite: it never expires, has no limit on uses and
// lands in #welcome. No tracking added to it, ever.
//
// Pure.

export const DISCORD_INVITE = "https://discord.gg/MdJNKsnBfT";
export const DISCORD_NAME = "A² Golf";
// What the invite says at a glance (the card, the round card).
export const DISCORD_SHORT = DISCORD_INVITE.replace(/^https:\/\//, "");

// How Join our Discord opens the invite on each version of the game: the
// PC and the web show its card (a QR code for a phone, and a button to open
// it here); the phone opens it at once (the phone is what scans a code).
export function discordWay(version) {
  return version === "phone" ? "open" : "card";
}
