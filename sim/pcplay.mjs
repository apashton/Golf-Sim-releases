// How you'll play, on the PC's welcome (docs/NEXT-PLAN.md, O2: a first
// shot without a launch monitor). Most people who try A² Golf from a post
// won't have a launch monitor to hand, so the welcome asks first, as the
// phone's does (sim/playmode.mjs): a launch monitor (then the list, as
// before), the mouse, or a game controller.
//
// Nothing new is kept: each choice is a setting the menu already has, in
// its one home (docs/STRUCTURE.md) - the mouse is Mouse swing (Settings,
// Swing pad & controller), the controller is Game controller there. So
// the welcome reads which it is back from those.
//
// Pure: public/welcome.js asks, app.js does it; test/pcplay.test.mjs.

export const PC_PLAY_WAYS = [
  { id: "monitor", name: "Launch monitor", help: "Shots from your launch monitor - pick which below, switch it on and A² Golf connects to it." },
  { id: "mouse", name: "Mouse", help: "Swing with the mouse on the swing pad - no launch monitor needed." },
  { id: "controller", name: "Game controller", help: "Swing with the right stick of an Xbox or PlayStation controller - no launch monitor needed." },
];

const ids = new Set(PC_PLAY_WAYS.map((w) => w.id));
export const cleanPcPlay = (v) => (ids.has(v) ? v : "monitor");

// Which way it is now, from the settings: the mouse swing on is the mouse;
// a controller chosen this time (picked) stays chosen while the welcome's
// open; anything else is a launch monitor.
export function pcPlayNow({ mouseOn = false, picked = null } = {}) {
  if (picked) return cleanPcPlay(picked);
  return mouseOn ? "mouse" : "monitor";
}

// What a choice turns on or off: mouseSwing (the swing pad) and controller
// (Game controller). Picking a launch monitor turns the mouse swing off -
// they chose to hit balls - and never on; the controller is left as it is
// (it's on as the game comes and only swings when one's plugged in).
//   -> { mouseSwing: true | false, controller: true | null (left as it is) }
export function pcPlayEffects(way) {
  const w = cleanPcPlay(way);
  return { mouseSwing: w === "mouse", controller: w === "controller" ? true : null };
}

// How to swing, in a line, for the two made-up ways (null: a launch
// monitor, where you hit a ball).
export function howToSwing(way) {
  const w = cleanPcPlay(way);
  if (w === "mouse") return "The swing pad is at the side: press the ball, pull down (the gold line is a full swing), then push back up through it - straight up for a straight shot.";
  if (w === "controller") return "Press any button once so the game sees it, then pull the right stick back towards you (just short of the edge is a full swing) and push it up through the middle.";
  return null;
}

// The top bar's words when a made-up swing is what plays and no launch
// monitor is talking: not "waiting for the launch monitor". Null
// otherwise (a launch monitor connected always says so).
//   mouseOn: Mouse swing on; pad: a game controller seen (its id) with
//   Game controller on.
export function madeUpStatus({ mouseOn = false, pad = null } = {}, s) {
  if (s?.omni?.state === "connected" || s?.connectors > 0) return null;
  if (mouseOn) return { cls: "ok", text: "Mouse swing - swing on the pad", short: "Mouse swing" };
  if (pad) return { cls: "ok", text: "Game controller - swing with the right stick", short: "Game controller" };
  return null;
}
