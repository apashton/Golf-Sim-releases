// The web version kept on the phone, and played with no connection
// (docs/WEB-PLAN.md step 2; docs/WEEK-PLAN.md S3 step 2): a service worker
// for the website's folder alone - never the Windows app's or the phone
// app's, which have their files. tools/webbuild.mjs writes it (sw.js) into
// the web folder, this module's installWorker inlined with the build's
// version and its list of files (a classic script, not a module worker:
// Safari took module service workers only from iOS 16.4, and nothing here
// needs one). The page side is public/pocket/offline.js, which the web
// build's pages load and which registers it only where the page is the
// web's (window.a2web) and the browser has service workers.
//
// What it does:
//   - the game's own files kept by version: one cache, named for the build
//     (its version and what's in it), filled as it installs with the pages,
//     the game's code - every module a kept page or module imports, so a
//     page never runs with another version's - its styles, textures,
//     loading pictures and the courses that come small (precacheList); and
//     what isn't code the page asks for, kept as it's first fetched (a big
//     real course, the sounds: CARRY) and taken on by the next version
//     where it's the same file (the build's stamp of each), so a new
//     version opened offline still has them. A file that can't be fetched
//     as it installs doesn't stop it (it's kept when it's first asked for),
//     unless it's the first page or its code (essentials): then the version
//     before stays.
//   - nothing else touched: other sites (Google's sign-in, Drive, fonts),
//     anything but a GET, a part of a file (a film's Range), the relay's own
//     addresses (relay/wrangler.toml run_worker_first, the websockets among
//     them), and what the page's own server answers (/api/..., /events:
//     the pocket server answers those in the page, so they never reach the
//     worker - but a background worker's own fetch would, so they're passed
//     on as ever).
//   - a new version fetched in the background and taken up between visits,
//     never mid-round: it waits (no skipWaiting of its own, no taking over
//     an open page) until every tab of the game is closed, and then the
//     next opening is the new one - or, at a page's opening, before the
//     game's started anything, if it's the only page of the game open
//     (takeAtOpening, decided again in the worker: TAKE). Its old caches go
//     as it takes over. Only the very first version takes over the page
//     that installed it (there's nothing older under it), so what that
//     first visit fetches is kept too.

// The worker's file, at the top of the site (its scope is the whole site).
export const SW_FILE = "sw.js";
export const CACHE_PREFIX = "a2golf-";
export const cacheName = (version, stamp = "") => `${CACHE_PREFIX}${String(version ?? "dev").replace(/[^\w.-]/g, "_")}${stamp ? `-${stamp}` : ""}`;

// Where it's kept: the web version's page in a browser with service
// workers (they're only there in a secure page: https, or this PC's own).
export const canKeepOffline = (w = globalThis) => !!w?.a2web && !w?.Capacitor && !!w?.navigator?.serviceWorker && w?.isSecureContext !== false;

// ---- What's fetched as it installs ----------------------------------------

// The pages kept (the debug page isn't: it loads the game file by file) -
// the stats page among them (statsweb.html: sim/statsweb.mjs), so it opens
// with no connection too, to say it needs one: what it shows is read from
// Google Drive, which the worker never keeps (another site's).
export const PAGES = ["index.html", "game.html", "designer.html", "statsweb.html"];
// A course that comes with the game kept as it installs if it's this small
// (the game's own made courses, about 1.3 MB together); a real one from
// the map (5 - 10 MB each) is kept once it's played.
export const COURSE_KEPT_MAX = 1024 * 1024;
// What a page and the game need whoever's playing, by where it is in the
// folder - and, from these and the pages, every module they import
// (importsOf), so no page of a version runs with another version's module.
const KEEP = [
  /^game\.[^/]+\.js$/, // the game's code, every bundle and chunk (a lazily loaded one of another version would be gone)
  /^[^/]*worker\.js$/, // the background workers
  /^[^/]+\.css$/, // the styles
  /^textures\/[^/]+\.(png|jpg|webp)$/, // the ground's, bark's and walls' detail
  /^loadingshots\/[^/]+\.(jpg|png|webp)$/, // the loading screen's pictures
  /^scenes\/[^/]+\.json$/,
  /^pocket\/[^/]+\.(json|css|html)$/, // the page's own server's data and its pages (their scripts named by them)
  /^pocket\/courses\/index\.json$/,
  /^pocket\/flyovers\/index\.json$/,
  /^manifest\.webmanifest$/,
  /^(icon-\d+|apple-touch-icon)\.png$/,
  /^changelog\.json$/, // What's new
  /^statsweb\/[^/]+\.(m?js|css)$/, // the stats page's own (its start.js imports page.mjs as it opens, which isn't followed)
];
// (Bundled already - what they import is the game's own chunks, kept above:
// not read for imports.)
const BUNDLED = (p) => /^game\./.test(p) || /worker\.js$/.test(p);

// A file's address from another's (its folder's), "/" between, from the top
// of the folder: null for another site's, or out of the folder.
export function resolvePath(from, spec) {
  const s = String(spec ?? "").replace(/[?#].*$/, "");
  if (!s || /^(?:[a-z]+:|\/\/|#)/i.test(s)) return null;
  const parts = s.startsWith("/") ? [] : String(from ?? "").split("/").slice(0, -1);
  for (const seg of s.replace(/^\//, "").split("/")) {
    if (seg === "" || seg === ".") continue;
    if (seg === "..") {
      if (!parts.length) return null;
      parts.pop();
    } else parts.push(seg);
  }
  return parts.length ? parts.join("/") : null;
}

// The files a page names itself (scripts, styles, icons): its own folder's,
// as addresses from the top of the folder (from: the page's own).
export function pageFiles(html, from = "") {
  const out = [];
  for (const [, url] of String(html ?? "").matchAll(/\b(?:src|href)="([^"]+)"/g)) {
    const p = resolvePath(from, url);
    if (p) out.push(p);
  }
  return out;
}

// The modules a module imports as it loads (import ... from "x", import "x",
// export ... from "x") - not one it may import later (import("x")).
export function importsOf(code) {
  const out = new Set();
  for (const re of [/\bfrom\s*["']([^"'\n]+)["']/g, /\bimport\s*["']([^"'\n]+)["']/g]) for (const [, spec] of String(code ?? "").matchAll(re)) out.add(spec);
  return [...out];
}

// What's fetched as it installs: files [{ path (in the folder, "/" between),
// bytes }], pages { name: html }, read(path) -> a file's text (for what the
// kept pages and modules name and import, followed through) - each as the
// site's address ("/x").
export function precacheList(files, pages = {}, read = null) {
  const have = new Map(files.map((f) => [f.path, f.bytes]));
  const keep = new Set();
  for (const p of PAGES) if (have.has(p)) keep.add(p);
  for (const [name, html] of Object.entries(pages)) for (const p of pageFiles(html, name)) if (have.has(p)) keep.add(p);
  for (const [p, bytes] of have) {
    if (p === SW_FILE) continue;
    if (KEEP.some((re) => re.test(p))) keep.add(p);
    else if (/^pocket\/courses\/[^/]+\.json$/.test(p) && bytes <= COURSE_KEPT_MAX) keep.add(p);
  }
  // Everything a kept page names, and a kept module imports, kept too.
  const todo = [...keep];
  while (todo.length) {
    const p = todo.pop();
    let named = [];
    if (/\.html$/.test(p)) named = pageFiles(pages[p] ?? read?.(p), p);
    else if (/\.m?js$/.test(p) && !BUNDLED(p) && read) named = importsOf(read(p)).map((spec) => resolvePath(p, spec));
    for (const n of named) {
      if (!n || keep.has(n) || !have.has(n) || n === SW_FILE) continue;
      keep.add(n);
      todo.push(n);
    }
  }
  keep.delete(SW_FILE);
  return [...keep].sort().map((p) => `/${p}`);
}

// Kept as they're first used (not as it installs: big, or many), and taken
// on into the next version's cache if they're the same there (the build's
// stamp of each, carryStamps): the sounds, and the real courses from the
// map - so a new version still plays offline what the one before had kept.
export const CARRY = [/^soundpack\/.+\.(ogg|mp3|m4a|wav|json)$/, /^pocket\/courses\/[^/]+\.json$/];
export const carries = (p) => CARRY.some((re) => re.test(p));
// A file's stamp: its SHA-256's first 16 hex (the build's, and the worker's
// of what it has).
export const STAMP_HEX = 16;
// The game's code and pages: version by version, never kept unless they're
// the version's own (in its list) - one fetched as it's first asked for
// would be whatever version the site has then.
export const codeFile = (pathname) => /\.(m?js|html|css)$/.test(pathname);
// Whether the worker keeps a file it fetched as it's asked for: one of the
// version's own, or anything that isn't code (a sound, a course, a picture).
export const keptAsUsed = (pathname, precache = []) => precache.includes(pathname) || !codeFile(pathname);

// What has to be there for the version to be had at all: the first page and
// what it names. Any other file missing is kept when it's first asked for.
export const essentials = (indexHtml, list) => {
  const listed = new Set(list);
  return ["/index.html", ...pageFiles(indexHtml).map((p) => `/${p}`)].filter((p, i, a) => listed.has(p) && a.indexOf(p) === i);
};

// ---- Which requests are the game's own files --------------------------------

// The relay's own addresses (relay/wrangler.toml [assets] run_worker_first:
// "/ws", "/join/*" ...), read from it by the build.
export function relayPaths(toml) {
  const m = /^run_worker_first\s*=\s*\[([^\]]*)\]/m.exec(String(toml ?? ""));
  return m ? [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]) : [];
}
// Whether one of those patterns covers a path: "/x" that path, "/x/*"
// anything under it.
export const relayCovers = (patterns, pathname) => patterns.some((p) => (p.endsWith("/*") ? pathname.startsWith(p.slice(0, -1)) : pathname === p));

// What the page's own server answers (pocket/start.js forPocket).
export const pocketPath = (pathname) => pathname.startsWith("/api/") || pathname === "/events";

// The page a navigation opens: "/" (and "/?mode=course...") the game's
// first page, as the relay hands it back; a page of the folder itself;
// anything else (a ladder's page, a link) not the worker's.
export function pageFor(pathname) {
  if (pathname === "/" || pathname === "") return "/index.html";
  if (/^\/[\w/.-]+\.html$/.test(pathname) && !pathname.includes("..")) return pathname;
  return null;
}

// How the worker answers a request: null - it doesn't (the browser fetches
// it as if there were no worker); { page } - a page, from the version's
// cache, or the network; { file: true } - a file of the game's, from the
// version's cache, or fetched and kept.
// req: { method, url, mode, range (a Range header there) }; origin: the
// site's; relay: relayPaths.
export function answerFor(req, { origin, relay = [] } = {}) {
  if (!req || String(req.method ?? "GET").toUpperCase() !== "GET") return null;
  if (req.range) return null;
  let u;
  try {
    u = new URL(req.url);
  } catch {
    return null;
  }
  if (u.origin !== origin) return null;
  const p = u.pathname;
  if (p === `/${SW_FILE}`) return null;
  if (pocketPath(p)) return null;
  if (relayCovers(relay, p)) return null;
  if (req.mode === "navigate") {
    const page = pageFor(p);
    return page ? { page } : null;
  }
  // (The page's own address with a question, fetched rather than opened.)
  if (p === "/") return null;
  return { file: true };
}

// A response worth keeping: the site's own, whole, ok.
// (Not one the server redirected: a browser won't open a page from that.)
export const keepable = (res) => !!res && res.status === 200 && !res.redirected && (res.type === "basic" || res.type === "default" || res.type == null);

// ---- Taking a new version up ------------------------------------------------

// The moment a page may take a new version waiting since an earlier visit:
// as it opens (within OPENING_MS - before anything's played), no round of
// the game's under way, and (decided in the worker, which can count them)
// no other page of the game open. The page reloads itself once into it.
export const OPENING_MS = 8000;
export function takeAtOpening({ waiting = false, active = false, sinceOpenMs = Infinity, round = false, tookAlready = false } = {}) {
  if (!waiting || !active) return false;
  if (tookAlready) return false;
  if (round) return false;
  return Number.isFinite(sinceOpenMs) && sinceOpenMs >= 0 && sinceOpenMs < OPENING_MS;
}
// The worker's own half: only with this page the only one of the game's.
export const TAKE = (windows) => Number.isFinite(windows) && windows <= 1;

// Whether a round's under way in the game (window.golfsim: app.js) - a
// course round started and not finished.
export function roundUnderWay(golfsim) {
  const r = golfsim?.modes?.course?.round;
  return !!r && !r.finished;
}

// How often an open page asks whether there's a newer version (beside the
// browser's own asking at each opening): when it comes back in front, at
// most this often.
export const CHECK_EVERY_MS = 60 * 60 * 1000;
export const shouldCheck = ({ lastCheck = null, now = Date.now() } = {}) => !Number.isFinite(lastCheck) || now - lastCheck >= CHECK_EVERY_MS;

// What the page has loaded already (performance's resource entries), for
// the very first version to keep - it was fetched before the worker was
// there: the site's own, whole files only, each once.
export function loadedFiles(entries, { origin, relay = [] } = {}) {
  const out = new Set();
  for (const e of entries ?? []) {
    const url = e?.name;
    if (!url) continue;
    if (!answerFor({ method: "GET", url, mode: "no-cors" }, { origin, relay })?.file) continue;
    out.add(url);
  }
  return [...out];
}

// ---- What Settings says (Settings -> Players -> What's kept) -----------

// state: the page's (public/pocket/offline.js): supported (the browser has
// service workers here), failed (it couldn't be set up), ready (this page
// is served by a version that's kept), getting (the first one being
// fetched), newer ("fetching" - a newer one being fetched; "waiting" -
// fetched, waiting for the next opening), version (this page's, in words),
// newVersion, missing (files not kept yet).
export function offlineState({ supported = false, failed = false, controller = false, active = false, installing = false, waiting = false } = {}) {
  if (!supported) return "none";
  if (failed) return "failed";
  if (controller && active) return waiting ? "waiting" : installing ? "fetching" : "ready";
  if (installing || active || waiting) return "getting";
  return "starting";
}

export function offlineWords({ state = "none", version = null, newVersion = null, missing = 0 } = {}) {
  const v = version ? `${version}. ` : "";
  const later = missing > 0 ? ` (${missing} of its files are kept the first time they're used.)` : "";
  switch (state) {
    case "ready":
      return `${v}It works offline: kept in this browser, it opens and plays a round with no connection (online play and the ladders aside).${later}`;
    case "fetching":
      return `${v}It works offline. A newer version is being fetched in the background - it's used the next time A² Golf is opened.`;
    case "waiting":
      return `${v}It works offline. A newer version${newVersion ? ` (${newVersion})` : ""} is ready: it's used the next time A² Golf is opened, after every tab of it has been closed - never in the middle of a round.`;
    case "getting":
      return `${v}Getting ready to work offline: the game's files are being kept in this browser.`;
    case "failed":
      return `${v}It couldn't be kept in this browser for offline play this time - it'll try again the next time it's opened.`;
    case "starting":
      return `${v}Checking whether it works offline...`;
    default:
      return `${v}Offline play isn't available in this browser (a private window, or one without it): it needs a connection to open.`;
  }
}

// ---- Add to Home Screen -------------------------------------------------

// An iPhone or iPad, whatever its browser (an iPad says it's a Mac, with a
// touch screen).
export const iosDevice = ({ userAgent = "", maxTouchPoints = 0 } = {}) => /iPhone|iPad|iPod/.test(userAgent) || (/Macintosh/.test(userAgent) && maxTouchPoints > 1);
// An iPhone's or iPad's Safari; not Chrome, Firefox or Edge on one (as
// they say they are - on an iPad asking for desktop pages, Chrome says it's
// Safari: the card's words are every iPhone browser's, Share -> Add to Home
// Screen).
export function iosSafari({ userAgent = "", maxTouchPoints = 0 } = {}) {
  return iosDevice({ userAgent, maxTouchPoints }) && /Safari\//.test(userAgent) && !/CriOS|FxiOS|EdgiOS|OPiOS|GSA\//.test(userAgent);
}
// A phone or a tablet (the card's for them: a PC's browser that offers to
// install it has its own button for that, in its address bar).
export const phoneOrTablet = ({ userAgent = "", maxTouchPoints = 0 } = {}) => iosDevice({ userAgent, maxTouchPoints }) || /Android|Mobile/.test(userAgent);

// Already opened from the Home Screen (or installed as an app).
export const standalone = ({ displayStandalone = false, navigatorStandalone = false } = {}) => !!displayStandalone || !!navigatorStandalone;
// The same, asked of a page's window.
export const openedStandalone = (w = globalThis) =>
  standalone({ displayStandalone: !!w?.matchMedia?.("(display-mode: standalone)")?.matches || !!w?.matchMedia?.("(display-mode: fullscreen)")?.matches, navigatorStandalone: w?.navigator?.standalone === true });

// The card, and which: "prompt" - the browser offers to add it (Chromium's
// beforeinstallprompt: a button that asks it); "ios" - an iPhone or iPad,
// whose browsers have no button of their own (Share -> Add to Home Screen,
// said); or null. web: the web version's page (never in the apps); mobile:
// a phone or tablet (phoneOrTablet - never a PC's browser); saved: {
// shownAt, dismissed } as kept; pageOpenedAt: this page's opening (the
// card's for the page that first shows it, until it's put away).
export function homeScreenCard({ web = false, app = false, mobile = false, standalone: isStandalone = false, canPrompt = false, ios = false, saved = null, pageOpenedAt = null } = {}) {
  if (!web || app || isStandalone || !mobile) return null;
  if (saved?.dismissed) return null;
  if (saved?.shownAt != null && saved.shownAt !== pageOpenedAt) return null;
  if (canPrompt) return "prompt";
  if (ios) return "ios";
  return null;
}
// Whether the browser's own offer (beforeinstallprompt) is held back for the
// card: only where the card can show it (a phone or tablet, the card not put
// away, and not shown on an earlier visit - it shows once: pageOpenedAt,
// this page's opening, when it's known) - elsewhere the browser offers it
// as it would.
export const holdInstallOffer = ({ mobile = false, saved = null, pageOpenedAt = null } = {}) =>
  !!mobile && !saved?.dismissed && !(Number.isFinite(saved?.shownAt) && Number.isFinite(pageOpenedAt) && saved.shownAt < pageOpenedAt);

export const HOME_SCREEN_WORDS = {
  prompt: {
    title: "Add A² Golf to your Home Screen",
    line: "It opens from its own icon on the whole screen, like an app, and plays with no connection - and what you've played stays kept.",
    yes: "Add it",
    no: "Not now",
  },
  ios: {
    title: "Add A² Golf to your Home Screen",
    line: "Tap Share, then Add to Home Screen. It opens from its own icon on the whole screen, like an app - and it keeps your rounds and courses there, where in a browser's tab they can be cleared after a week without a visit.",
    yes: null,
    no: "Got it",
  },
};
