// The top bar's power button, in the Windows app (the owner, 6 December
// 2026: "Allow the power button to shut down rather than starting Windows
// desktop... it gives the same options as like shutting down or quitting to
// Windows").
//
// It was Quit alone - and with A² Golf as the PC's only program (no Windows
// desktop behind it) the one thing it offered was to start the desktop. Now
// it asks which: shut down the PC, restart it, or quit A² Golf - the System
// page's three (Settings, System, Quit, restart or shut down), a press from
// the top bar. What it asks and offers is here; system.js power() shows it.

// What's offered, in order. platform: the app's (shut down and restart are
// Windows' - offered too while it isn't known, where the app refuses them
// itself); desktop: false when no Windows desktop is running behind the
// game, so quitting starts it first.
export function powerChoices({ platform = null, desktop = null, ready = false, next = "", lose = null } = {}) {
  const windows = platform == null || platform === "win32";
  const options = [];
  if (windows) {
    options.push({ value: "shutdown", label: "Shut down the PC" });
    options.push({ value: "restart", label: "Restart the PC" });
  }
  options.push({ value: "quit", label: desktop === false ? "Quit to the Windows desktop" : "Quit A² Golf" });
  const lines = [windows ? "Shut down, restart or quit?" : "Quit A² Golf?"];
  if (lose) lines.push(`${lose[0].toUpperCase()}${lose.slice(1)} will end.`);
  // A downloaded update is installed before the PC goes off (electron/main.mjs).
  if (windows && ready) lines.push(`Shutting down or restarting installs A² Golf ${next} first - about a minute.`);
  return { text: lines.join("\n\n"), options };
}

// What quitting does with the desktop: started first when there's none
// behind the game, or it would leave a black screen.
export const quitOptions = (desktop) => (desktop === false ? { startDesktop: true } : undefined);
