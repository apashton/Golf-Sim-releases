// Every action between shots and between holes, in one list (the bay's
// screens plan, docs/BAY-SCREENS-PLAN.md, B1). Each was wired four or five
// times over - a key (app/keys.js), a voice phrase (sim/voicecmd.mjs), a
// button in some box, a line in Keys for now (sim/keyhints.mjs HINTS), the
// Keys page (bay.js SHORTCUTS) - each by itself. This is the one list the
// Now box, the Mat Menu, Keys for now and the Deck are drawn from.
//
// Pure. What pressing one does stays where it is: each action is bound to
// the game by its key (`presses`), and app.js runAction(id) presses it
// through the game's own key handler, as a line of the Keys box is pressed.
//
// An action: { id, name, key, more, voice, when, matters }
//   id       its name in code, never shown
//   name     what it is, in a player's words
//   key      its key as the Keys page and Keys for now write it: "N",
//            "Shift + M", "← →", "1 - 4"
//   more     other keys that do the same ("L" beside "N"; Page Up and Down
//            beside ↑ ↓)
//   voice    a phrase voice understands for it (sim/voicecmd.mjs hear), or
//            null where there's none
//   when     (ctx) => whether it's there now; ctx is app.js hintContext's
//            (the mode, a round, the ball's lie, a card up, a hole done,
//            a round done, recording ... sim/keyhints.mjs lists them)
//   matters  (ctx) => how much it matters now: 3 what the moment asks for
//            (answer the card, the next hole), 2 useful now, 1 always there
//
// presses(action): the key presses it stands for, [{ key, shift }] - e.key
// as the game's key handler reads it (letters lower case).

import { FLYOVER_WORDS, RECORDING_WORDS, REPLAY_WORDS, SAVE_WORDS, VIDEO_WORDS } from "./voicecmd.mjs";

// A shot with a club to come (not a putt): the club, the aim, a special
// shot. Not on a green (nor putting off one), after a hole, or at the
// Challenges' cards.
export const fullShot = (c) =>
  c.mode !== "putting" && !(c.mode === "course" && (c.onGreen || c.putting || c.holeDone)) && !(c.mode === "challenges" && c.challenge && c.challenge !== "playing");
// A club to choose: for a shot with one to come, and with the putter
// picked off a green (to take a club again).
export const clubChoice = (c) => fullShot(c) || (c.mode === "course" && !!c.putting && !c.onGreen && !c.holeDone);

const on = (...modes) => (c) => modes.includes(c.mode);
const always = () => true;
// On the course with a round going and the hole not finished.
const playing = (c) => c.mode === "course" && !!c.round && !c.holeDone;

export const ACTIONS = [
  // ---- Where you are: the places, Home, the Tour and Online.
  { id: "home", name: "Home", key: "Home", when: always },
  { id: "places", name: "Play and Practice: their lists", key: "Shift + P", when: always },
  { id: "range", name: "Driving range", key: "R", when: (c) => c.mode !== "range" },
  { id: "putting", name: "Putting green", key: "P", when: (c) => c.mode !== "putting" },
  { id: "chipping", name: "Chipping", key: "C", when: (c) => c.mode !== "chipping" },
  { id: "course", name: "Course", key: "O", when: (c) => c.mode !== "course" },
  { id: "challenges", name: "Challenges", key: "X", when: (c) => c.mode !== "challenges" },
  { id: "tour", name: "The Tour", key: "Shift + T", when: always },
  { id: "online", name: "Online", key: "Shift + O", when: always },
  { id: "settings", name: "Settings", key: "M", when: always },
  { id: "welcome", name: "Welcome", key: "W", when: always },
  { id: "keys", name: "These keys", key: "H", more: ["?"], when: always },

  // ---- The shot to come.
  { id: "club", name: "Change club", key: "↑ ↓", more: ["Page Up", "Page Down"], when: (c) => !c.cart && clubChoice(c), matters: (c) => (c.mode === "course" && (c.lie === "fringe" || c.lie === "bunker" || c.lie === "greenside") ? 2 : 1) },
  { id: "aim", name: "Turn the aim", key: "← →", when: (c) => !c.cart && (playing(c) || (c.mode === "challenges" && c.challenge === "playing") || (c.mode === "putting" && !!c.pong) || (c.mode === "putting" && !c.pong)) },
  { id: "special", name: "Next shot is a special one", key: "E", when: (c) => fullShot(c) },
  { id: "power", name: "Next swing's power", key: "Shift + E", when: (c) => c.mode === "range" || c.mode === "chipping" || (playing(c) && !c.onGreen && !c.putting) },
  { id: "camera", name: "Camera: follow / stay put", key: "V", when: (c) => c.mode !== "putting" },
  { id: "target", name: "Next target", key: "T", when: (c) => c.mode === "range" && !c.session },
  { id: "next-player", name: "Next player", key: "U", when: (c) => !!c.multi && (c.mode === "range" || c.mode === "chipping" || c.mode === "putting") },

  // ---- After a shot.
  { id: "replay", name: "Swing replay", key: "Q", voice: REPLAY_WORDS.show[0], when: (c) => !!c.afterShot && c.canReplay !== false, matters: () => 2 },
  { id: "save-replay", name: "Save the replay", key: "Shift + S", voice: SAVE_WORDS[0], when: (c) => !!c.afterShot && c.canSave !== false, matters: () => 2 },
  { id: "frame-back", name: "Replay: a frame back", key: ",", when: (c) => !!c.afterShot },
  { id: "frame-on", name: "Replay: a frame on", key: ".", when: (c) => !!c.afterShot },
  { id: "misread", name: "Misread: take the last shot out", key: "Delete", when: (c) => !!c.afterShot || !!c.card, matters: (c) => (c.card ? 3 : 1) },
  { id: "undo", name: "Undo that answer", key: "Z", when: (c) => !!c.afterShot },
  { id: "session-view", name: "This session's shots", key: "S", when: (c) => c.mode === "range" && (!!c.afterShot || !!c.session), matters: (c) => (c.session ? 3 : 1) },

  // ---- A card up about the last shot (recorder.js).
  { id: "card-yes", name: "Yes, that's right", key: "Y", when: (c) => !!c.card, matters: () => 3 },
  { id: "card-keep", name: "Keep it - a good strike", key: "K", when: (c) => !!c.card, matters: () => 3 },
  { id: "card-bad-hit", name: "Just a bad hit", key: "B", when: (c) => c.card === "strike" || c.card === "review", matters: () => 3 },
  { id: "card-other-club", name: "No - the club it flew like", key: "N", more: ["L"], when: (c) => c.card === "check" || c.card === "odd", matters: () => 3 },
  { id: "card-power", name: "The swing's power: 25%, 50%, 75%, full", key: "1 - 4", when: (c) => c.card === "power", matters: () => 3 },
  { id: "card-close", name: "Close the card", key: "Esc", when: (c) => !!c.card, matters: () => 2 },
  // Voice's "do this?" box.
  { id: "voice-yes", name: "Voice: do it", key: "Y", voice: "confirm", when: (c) => !!c.voiceAsk, matters: () => 3 },
  { id: "voice-cancel", name: "Voice: cancel", key: "Esc", voice: "cancel", when: (c) => !!c.voiceAsk, matters: () => 3 },

  // ---- On the course.
  { id: "course-start", name: "Start a round", key: "N", when: (c) => c.mode === "course" && !c.round && !c.roundDone, matters: () => 3 },
  { id: "next-hole", name: "Next hole", key: "N", when: (c) => c.mode === "course" && !!c.holeDone, matters: () => 3 },
  { id: "flyover", name: "Hole flyover", key: "J", voice: FLYOVER_WORDS.show[0], when: (c) => c.mode === "course" && (!!c.holeDone || !!c.lookDown), matters: (c) => (c.lookDown ? 3 : 2) },
  { id: "flyover-skip", name: "Skip the flyover", key: "Esc", voice: FLYOVER_WORDS.stop[0], when: (c) => c.mode === "course" && !!c.flyover, matters: () => 3 },
  { id: "turn-now", name: "Next player's turn now", key: "N", when: (c) => c.mode === "course" && !!c.pending, matters: () => 3 },
  { id: "scramble-pick", name: "Pick the team's ball", key: "1 - 4", when: (c) => c.mode === "course" && c.pick > 0, matters: () => 3 },
  { id: "mulligan", name: "Mulligan", key: "Shift + M", when: (c) => c.mode === "course" && !!c.mulligan && !!c.afterShot, matters: () => 2 },
  { id: "unplayable", name: "Unplayable", key: "U", when: (c) => playing(c) && !c.relief, matters: (c) => (c.trouble ? 2 : 1) },
  { id: "relief-pick", name: "Where it's played from", key: "1 - 4", when: (c) => c.mode === "course" && !!c.relief && !c.placing, matters: () => 3 },
  { id: "relief-keep", name: "No drop - play it as it lies", key: "Esc", when: (c) => c.mode === "course" && !!c.relief && !c.placing && !c.reliefWater, matters: () => 2 },
  { id: "relief-move", name: "Move the drop's spot", key: "↑ ↓ ← →", when: (c) => c.mode === "course" && !!c.placing, matters: () => 3 },
  { id: "relief-drop", name: "Drop it on the spot", key: "Enter", when: (c) => c.mode === "course" && !!c.placing, matters: () => 3 },
  { id: "relief-back", name: "Back to where from", key: "Esc", when: (c) => c.mode === "course" && !!c.placing, matters: () => 2 },
  { id: "ball-view", name: "Look from the ball", key: "S", when: (c) => playing(c) && !c.relief, matters: (c) => (c.trouble || c.fromBall ? 2 : 1) },
  { id: "high-view", name: "Look down on the ball", key: "D", when: (c) => playing(c) && !c.relief, matters: (c) => (c.highView ? 2 : 1) },
  { id: "green-look", name: "The green's grid and colours", key: "Shift + G", when: (c) => playing(c) && !c.relief },

  // ---- On a green: the course's, or the putting green.
  { id: "look-along", name: "Look along the putt", key: "I", when: (c) => (c.mode === "course" && (!!c.onGreen || !!c.putting)) || (c.mode === "putting" && !c.pong), matters: () => 2 },
  { id: "look-along-back", name: "Look along the putt: a stop back", key: "Shift + I", when: (c) => (c.mode === "course" && (!!c.onGreen || !!c.putting)) || (c.mode === "putting" && !c.pong) },
  { id: "read", name: "The read", key: "T", when: (c) => (c.mode === "course" && (!!c.onGreen || !!c.putting)) || (c.mode === "putting" && !c.pong) },

  // ---- The practice greens and the range.
  { id: "new-putt", name: "A new putt", key: "N", when: (c) => c.mode === "putting" && !c.pong, matters: () => 2 },
  { id: "new-pong", name: "Golf pong: a new game", key: "N", when: (c) => c.mode === "putting" && !!c.pong, matters: () => 2 },
  { id: "new-chip", name: "Another chipping distance", key: "N", when: on("chipping"), matters: () => 2 },
  { id: "gapping-skip", name: "Skip this club", key: "N", when: (c) => c.mode === "range" && !!c.gapping, matters: () => 2 },

  // ---- The Challenges.
  { id: "challenge-play", name: "Play a game from the cards", key: "1 2 3 4", when: (c) => c.mode === "challenges" && c.challenge !== "playing", matters: () => 3 },
  { id: "challenge-option", name: "That game's option", key: "Shift + 1 2 3 4", when: (c) => c.mode === "challenges" && c.challenge === "picker" },
  { id: "challenge-again", name: "Play that game again", key: "N", when: (c) => c.mode === "challenges" && c.challenge === "results", matters: () => 3 },
  { id: "challenge-skip", name: "Skip the wait", key: "N", when: (c) => c.mode === "challenges" && c.challenge === "playing" },
  { id: "challenge-cards", name: "Back to the cards", key: "X", when: (c) => c.mode === "challenges" && !!c.challenge && c.challenge !== "picker" },

  // ---- Recording and how shots are kept.
  { id: "record", name: "Record video: start / stop", key: "Shift + V", voice: VIDEO_WORDS.start[0], when: always, matters: (c) => (c.recording ? 2 : 1) },
  { id: "rec-view", name: "Recording / game", key: "Shift + Q", when: always },
  { id: "counts-as", name: "Counts as: how the shots are kept", key: "Shift + R", voice: RECORDING_WORDS.practice[0], when: always },
  { id: "voice", name: "Voice on / off", key: "L", when: always },

  // ---- The screen and the sound.
  { id: "bay-view", name: "Bay view on / off", key: "B", when: always },
  { id: "full-screen", name: "Full screen", key: "F", when: always },
  { id: "screens", name: "Screens: separate / one", key: "Shift + D", when: always },
  { id: "arrange", name: "Arrange this screen", key: "Shift + B", when: always },
  { id: "centre-left", name: "Picture centre a step left", key: "[", when: always },
  { id: "centre-right", name: "Picture centre a step right", key: "]", when: always },
  { id: "graphics", name: "Graphics", key: "G", when: always },
  { id: "frame-rate", name: "Frame rate", key: "Shift + F", when: always },
  { id: "sound", name: "Sound on / off", key: "A", when: always },
  { id: "sound-settings", name: "Sound settings", key: "Shift + A", when: always },
  { id: "tip-hide", name: "Don't show that tip again", key: "K", when: (c) => !!c.tip },
];

// ---- Keys, as written, to presses ----------------------------------------------

const ARROWS = { "←": "ArrowLeft", "→": "ArrowRight", "↑": "ArrowUp", "↓": "ArrowDown" };
const NAMED = { Esc: "Escape", Delete: "Delete", Enter: "Enter", Space: " ", Home: "Home", "Page Up": "PageUp", "Page Down": "PageDown" };

// A key as written ("N", "Shift + 1 2 3 4", "1 - 4", "↑ ↓ ← →", "Page Up")
// -> the presses it stands for, [{ key, shift }]; null for one that isn't a
// key the game's handler reads ("Controller", "Alt + F4").
export function pressesOf(label) {
  const text = String(label ?? "").trim().replace(/\s+/g, " ");
  if (!text) return null;
  const m = /^Shift \+ (.+)$/.exec(text);
  const shift = !!m;
  const rest = m ? m[1] : text;
  if (NAMED[rest]) return [{ key: NAMED[rest], shift }];
  const range = /^(\d) - (\d)$/.exec(rest);
  if (range) {
    const out = [];
    for (let n = Number(range[1]); n <= Number(range[2]); n++) out.push({ key: String(n), shift });
    return out.length ? out : null;
  }
  const out = [];
  for (const t of rest.split(" ")) {
    if (ARROWS[t]) out.push({ key: ARROWS[t], shift });
    else if (NAMED[t]) out.push({ key: NAMED[t], shift });
    else if ([...t].length === 1) out.push({ key: t.toLowerCase(), shift });
    else return null;
  }
  return out;
}

// Every press an action stands for: its key's, then its others'.
export const presses = (a) => [a.key, ...(a.more ?? [])].flatMap((k) => pressesOf(k) ?? []);

export const actionById = (id) => ACTIONS.find((a) => a.id === id) ?? null;

// How much an action matters in a moment (1 if it doesn't say).
export const mattersNow = (a, ctx) => (a.matters ? a.matters(ctx) : 1);

// The actions there now, the ones that matter most first (the list's order
// among equals) - what the Now box and the Mat Menu will draw from. None
// while a ball flies.
export function actionsNow(ctx) {
  if (!ctx || ctx.flying) return [];
  return ACTIONS.map((a, i) => ({ a, i, m: a.when(ctx) ? mattersNow(a, ctx) : 0 }))
    .filter((x) => x.m > 0)
    .sort((x, y) => y.m - x.m || x.i - y.i)
    .map((x) => x.a);
}
