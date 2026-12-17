// Keeping what's kept on a phone or in a browser (the web version and the
// phone app: the pocket server's store, its courses and its kept holes,
// all in the page's IndexedDB - pocket/pocketstore.mjs). A browser may
// clear a site's storage when it's short of room - and Safari after seven
// days without a visit, unless the game's on the Home Screen - unless it's
// been asked to keep it for good (navigator.storage.persist). The game asks
// when there's something worth keeping (a round finished, a course saved),
// not at the start - Firefox puts the question in front of the player -
// and Settings -> Players -> Kept on this device says what the browser
// answered, with a button to ask.

// Not asked again this long after a "no" (unless the button's pressed).
export const ASK_AGAIN_DAYS = 7;
const DAY = 24 * 60 * 60 * 1000;

// Whether to ask the browser now. app: the phone app (its storage is its
// own: never asked); persisted: what the browser says now (true, false,
// null if it can't say); askedThisPage: asked once already since the page
// opened; lastNo: when it last said no (ms) or null; pressed: the
// settings' button; what: why ("round" - one finished, "course" - one
// saved).
export function shouldAsk({ app = false, persisted = null, askedThisPage = false, lastNo = null, now = Date.now(), pressed = false, what = null } = {}) {
  if (app) return false;
  if (persisted === true) return false;
  if (pressed) return true;
  if (what !== "round" && what !== "course") return false;
  if (askedThisPage) return false;
  if (Number.isFinite(lastNo) && now - lastNo < ASK_AGAIN_DAYS * DAY) return false;
  return true;
}

export function sizeWords(bytes) {
  if (!Number.isFinite(bytes) || bytes < 0) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(bytes < 10 * 1024 * 1024 ? 1 : 0)} MB`;
  return `${(bytes / (1024 * 1024 * 1024)).toFixed(1)} GB`;
}

// The settings' line, from GET /api/kept (pocket.mjs): { where: "db" |
// "page", stuck (the browser's store couldn't be opened after the move),
// persisted, usage, quota, failed, lastError, app }.
export function keepWords({ where = "db", stuck = false, persisted = null, usage = null, quota = null, failed = false, app = false } = {}) {
  const inUse = Number.isFinite(usage) && usage > 0 ? ` (${sizeWords(usage)} in use${Number.isFinite(quota) && quota > 0 ? ` of ${sizeWords(quota)}` : ""})` : "";
  if (stuck) return "This browser's store for A² Golf couldn't be opened this time, so what you play now is kept in its small store and won't be in the larger one - close A² Golf's other tabs and open it again.";
  if (where === "page") return `This browser has no larger store for A² Golf (a private window?), so your rounds and stats are kept in its small one, which holds about 5 MB${inUse}.`;
  const full = failed ? " The newest changes couldn't be saved - the storage is full: they're held while A² Golf is open, and saved once there's room." : "";
  if (app) return `Kept on this phone until the app is removed or its data is cleared${inUse}.${full}`;
  if (persisted === true) return `Kept for good: the browser won't clear it to make room${inUse}.${full}`;
  if (persisted === false) return `The browser may clear it when it's short of room, or after a week unvisited on an iPhone - add A² Golf to your Home Screen to keep it${inUse}.${full}`;
  return `The browser doesn't say whether it keeps it${inUse}.${full}`;
}

// The settings' button to ask the browser: the web version, not kept for
// good yet (a browser that can't say can't be asked either).
export const keepButton = ({ app = false, persisted = null, where = "db" } = {}) => !app && where === "db" && persisted === false;
