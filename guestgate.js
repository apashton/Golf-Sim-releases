// The web version's guest asked to sign in before anything online (sim/
// signincard.mjs guestOnly; app.js sets the gate): parts of the page that
// can't import app.js - the course panel's sharing - ask here.
//   guestHeld(why): true when the guest's been asked to sign in (the card
//   up, saying why), so what they pressed doesn't go ahead.
let gate = () => false;
export const setGuestGate = (fn) => (gate = typeof fn === "function" ? fn : () => false);
export const guestHeld = (why) => !!gate(why);
