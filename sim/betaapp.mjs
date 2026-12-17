// Two apps on Windows (docs/BETA-INSTALL.md; the owner, 10 December 2026:
// "beta not on the tour ... beta should be able to play online, but only
// with other betas"): A² Golf, the stable releases, and A² Golf Beta,
// every build as soon as it's made, installed side by side. Which one this
// is comes from the app (electron/betadata.mjs isBetaApp) through the
// server's status (`beta`); the web version and the phone app are A² Golf.
// Here: their names, and the words each side is told. Pure.

export const APP_NAMES = { stable: "A² Golf", beta: "A² Golf Beta" };
export const appName = (beta) => (beta === true ? APP_NAMES.beta : APP_NAMES.stable);

// Where the Beta's installer is: a private page, for the testers the owner
// adds on GitHub (the owner, 10 December 2026: "move the beta to a
// different link, one that's not public so I can share to individuals") -
// A-Squared-Golf-Beta-Setup-<version>.exe on each release there. Private,
// so the Beta can't read it to update itself: each new beta's installed
// from there, over the one before.
export const BETA_DOWNLOADS = "https://github.com/apashton/Golf-Sim-beta/releases";
// What the Beta's Updates says, instead of checking.
export const BETA_UPDATES = "New betas are on the testers' page - download the newest and run it over this one (your Beta's settings and stats stay)";

// Told once, on a copy of A² Golf that had Beta versions ticked: the tick's
// gone, and where the betas are now.
export const BETA_MOVED = `Beta versions are now an app of their own, ${APP_NAMES.beta}, for invited testers, installed beside this one - this copy takes only the stable releases from now on. To keep trying betas, ask to be added to the testers' page, ${BETA_DOWNLOADS.replace(/^https:\/\//, "")}.`;

// What Updates says in each app, under the version.
export const updatesLine = (beta) =>
  beta === true
    ? `This is ${APP_NAMES.beta}: each new version as soon as it's built, from the testers' page (newer, and may have bugs). Its settings, stats and courses are its own - copied from ${APP_NAMES.stable} the first time it started. It isn't on the Tour, and plays online only with other betas.`
    : `${APP_NAMES.stable} takes the stable releases. Testers the owner invites try each new version first in ${APP_NAMES.beta}, installed beside it.`;

// A bay joining an online game: whether the two are the same app, and if
// not, why not in words for the bay being told. mine: this bay's (true for
// the beta); theirs: the other's, as it said (anything but true - a copy
// from before the two apps, the web version, the phone - is A² Golf).
// host: true when this bay is the one hosting. -> null, or the words.
export function onlineRefusal(mine, theirs, { host = false } = {}) {
  const a = mine === true;
  const b = theirs === true;
  if (a === b) return null;
  if (host) return a ? `This game is on ${APP_NAMES.beta}: betas play online only with other betas - join from ${APP_NAMES.beta}` : `This game is on ${APP_NAMES.stable}: betas play online only with other betas - join from ${APP_NAMES.stable}`;
  return a ? `That game is on ${APP_NAMES.stable}: betas play online only with other betas - join it from ${APP_NAMES.stable}` : `That game is on ${APP_NAMES.beta}: betas play online only with other betas - join it from ${APP_NAMES.beta}`;
}
// The host's own note when it turned a bay away (the other side's told
// in the refusal).
export const turnedAway = (mine) => `A bay on ${mine === true ? APP_NAMES.stable : APP_NAMES.beta} tried to join - betas play online only with other betas, so it was told to join from ${appName(mine)}`;
// Whether an online game is A² Golf Beta's: its host's bay said so as it
// joined (sim/netgame.mjs "bay" beta). A host from before the two apps
// says nothing: A² Golf.
export const gameIsBeta = (g) => g?.bays?.[g?.host]?.beta === true;
// Said on the Online panel in A² Golf Beta.
export const BETA_ONLINE = `This is ${APP_NAMES.beta}: its games are for other betas only - a bay on ${APP_NAMES.stable}, the web version or the phone app can't join them, nor can it join theirs.`;

// Switching between the two apps (electron/main.mjs app:switch), offered
// only when the other is installed (electron/betadata.mjs findOtherApp).
// The two can't run at once - both want the Omni and the page's port - so
// this one closes first, then the other opens. Each keeps its own settings,
// players and stats.
export function switchWords(beta) {
  const mine = appName(beta);
  const other = appName(beta !== true);
  return {
    button: `Switch to ${other}`,
    title: `Closes ${mine} and opens ${other}, installed on this PC - each keeps its own settings, players and stats`,
    ask: `Close ${mine} and open ${other}?\n\nThe two can't run at once (both use the launch monitor). Each keeps its own settings, players and stats - shots played in one aren't in the other's.`,
  };
}
