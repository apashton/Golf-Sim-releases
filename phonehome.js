// Home on the phone app and the web version (docs/MENU-PLAN.md A; the owner,
// 29 November 2026: Home is every version's first screen) - drawn over the
// game page itself, the whole screen, as the game loads behind it. Its front
// page is the four doors, stacked (rough cut 3, docs/roughcuts/menus.html):
// Carry on above them, the small row below (Course designer, Link my PC,
// What's new; on the web My stats first, read from Google Drive) and
// Settings at the top - drawn from the same sim/home.mjs
// homeView as the PC's Home (home.js). A door opens its page of activities
// (sim/home.mjs doorTiles), each a tile saying what it is. The app opens in
// phone play (the owner, 3 November 2026: "always default to mobile
// gameplay"), on Home - straight into the game only when the address asks
// for a mode, a course or an online game (phoneroutes.mjs startsInGame). A
// range session with a launch monitor is the menu's (Range session), its
// home At the range's own short list under the same four doors, and ended
// there or on its Session card, back to phone play. Home (first in the
// menu; the A² mark where the bar shows it) brings it back over the game as it is - a round in
// progress kept - and nothing loads again to go back into it: Carry on, or
// Back to the game, at the top. Where you are is the address's #
// (sim/phoneroutes.mjs homeAt: #play, #play/practise, #play/courses,
// #play/game), so the phone's back button steps back through them, from a
// door's page to Home, to the game and out of the app. Each step's kept
// with the way there (nav), and Home and the ‹ arrows go back to a step
// already on it (backTo) rather than adding one, so back never goes round
// in circles between the game and a home.
//
// Only in the app and the web version (public/pocket/start.js marks the
// page before anything else); on a PC nothing here shows. Its look:
// phonehome.css.

import { routeById, routeSettings, OPENS_IN, PHONE_LEVELS, withLevel, homeAt, homeHash, startsInGame, gameWhere } from "./sim/phoneroutes.mjs";
import { DOORS } from "./sim/activities.mjs";
import { homeView, doorTiles } from "./sim/home.mjs";
import { doorPageView } from "./sim/doorpages.mjs";
import { distanceWords, levelDistances } from "./sim/madeshot.mjs";
import { TRADE, levelFacts } from "./sim/levelchoice.mjs";
import { esc, loadSetting, saveSetting } from "./util.js";
import { versionWords } from "./sim/webapp.mjs";
import { homeScreenHtml, homeScreenKind, homeScreenClick } from "./homescreencard.js";

// The level's own words start a sentence here.
const sentence = (s) => (s ? s[0].toUpperCase() + s.slice(1) : s);

export class PhoneHome {
  // on: the app's page (start.js set window.pocket).
  constructor({ doc = typeof document !== "undefined" ? document : null, on = typeof window !== "undefined" && !!window.pocket } = {}) {
    this.doc = doc;
    this.el = doc?.getElementById("phone-home") ?? null;
    this.on = !!on && !!this.el;
    // Which version it is, for what Home has on it (the web has no stats link
    // to the Bluetooth, the phone app has).
    this.kind = typeof window !== "undefined" && window.a2web ? "web" : "phone";
    // The game's own, once it's there (connect): until then a choice waits.
    this.hooks = null;
    this.waiting = null;
    this.courses = null;
    // The tiles drawn now, by id (what a tap on one does).
    this.tiles = new Map();
    // The game's place once it's been in it (its #: back to it from a home).
    this.played = null;
    if (!this.on) return;
    // Opened: on Home, in phone play - however it was left (a range
    // session's the menu's each time) - or straight into the game when the
    // address asks for somewhere. Come back to (from the app's other pages,
    // or reloaded): where it was.
    if (!history.state?.home) {
      for (const [key, value] of Object.entries(routeSettings(OPENS_IN, { mouseSwing: loadSetting("mouseSwing", {}) }))) saveSetting(key, value);
      const at = startsInGame(location.search) ? homeHash(OPENS_IN, "game") : homeHash(OPENS_IN);
      history.replaceState({ home: { depth: 0, trail: [at] } }, "", url(at));
    } else if (startsInGame(location.search) && homeAt(location.hash).sub !== "game") this.nav(homeHash(loadSetting("route", OPENS_IN), "game"));
    this.el.addEventListener("click", (e) => this.click(e));
    addEventListener("popstate", () => this.show());
    addEventListener("hashchange", () => this.show());
    this.show();
    // The web's Add to Home Screen card (homescreencard.js): Home again when
    // the browser's offer comes (or goes).
    if (this.kind === "web") {
      this.cardKind = homeScreenKind();
      window.a2offline?.on(() => {
        const kind = homeScreenKind();
        if (kind !== this.cardKind) this.refresh();
      });
    }
    fetch("/pocket/app.json")
      .then((r) => (r.ok ? r.json() : null))
      .then((a) => a && (this.version = versionWords(a, !!window.a2web)) && this.foot())
      .catch(() => {});
  }

  // Whether it's over the game now.
  get up() {
    return this.on && !this.el.hidden;
  }

  // The game's own (app.js), as it gets to them: route(route) - how the
  // phone plays, chosen; go(go) - into the game there (app/playfrom.js
  // playFromHome); level() and setLevel(id) - the swing's level;
  // progress() - how far whoever's playing is towards the next level;
  // power() - the player's Power ranks (skill points); shown(up) - it came
  // or went; where() - { mode, round } where the game is, for Back to the
  // game; ladderWaiting() - what waits on the online ladders, for the
  // Online tile; facts() - what Home's doors say (app/playfrom.js homeFacts);
  // pageFacts() - what a door's page says (pageFacts).
  connect(hooks) {
    this.hooks = hooks;
    if (this.up) this.show();
    const go = this.waiting;
    this.waiting = null;
    if (go) hooks.go(go);
  }

  // Home, from the game: the route's home.
  open() {
    if (!this.on) return;
    // (The way the phone's playing now: a range session's started from the
    // menu, not from here.)
    const route = loadSetting("route", OPENS_IN);
    this.backTo(homeHash(routeById(route) ? route : OPENS_IN));
  }

  // Into the game as it is, the home put away (a friend's join link opening
  // the app: netinvite.js).
  toGame() {
    if (!this.on) return;
    const route = homeAt(location.hash).route ?? loadSetting("route", "play");
    if (homeAt(location.hash).sub !== "game") this.nav(homeHash(route, "game"));
  }

  // A step on: kept with the way here.
  nav(hash) {
    const s = history.state?.home ?? { depth: 0, trail: [here()] };
    history.pushState({ home: { depth: s.depth + 1, trail: [...s.trail.slice(0, s.depth + 1), hash] } }, "", url(hash));
    this.show();
  }
  // Back to `hash` if it's on the way here (as the phone's back button
  // would go), else on to it.
  backTo(hash) {
    const s = history.state?.home;
    const at = s ? s.trail.slice(0, s.depth).lastIndexOf(hash) : -1;
    if (at >= 0) history.go(at - s.depth);
    else this.nav(hash);
  }

  show() {
    const { route, sub } = homeAt(location.hash);
    // (An address without a route is phone play's home.)
    const r = routeById(route) ?? routeById(OPENS_IN);
    if (sub === "game") this.played = homeHash(route, "game");
    this.el.hidden = sub === "game";
    this.doc.documentElement.classList.toggle("home-up", !this.el.hidden);
    if (!this.el.hidden) {
      this.tiles = new Map();
      if (sub === "courses") this.courseList(r);
      else if (DOORS.some((d) => d.id === sub)) this.doorPage(r, sub);
      else this.routeHome(r);
      this.el.scrollTop = 0;
    }
    this.hooks?.shown?.(!this.el.hidden);
  }

  // What Home draws now (sim/home.mjs homeView), from what the game knows.
  view() {
    let facts = {};
    try {
      facts = this.hooks?.facts?.() ?? {};
    } catch {
      facts = {};
    }
    return homeView({ version: this.kind, ...facts, date: new Date() });
  }

  // Back to the game, as it is - once it's been played: the round under
  // way to carry on with, or wherever it was.
  resumeHtml(v) {
    if (!this.played) return "";
    if (v?.carry) return `<button class="resume" data-resume><b>Carry on: ${esc(v.carry.course)}</b><span>${esc(v.carry.line || v.carry.button)}</span><i aria-hidden="true">›</i></button>`;
    let where = null;
    try {
      where = this.hooks?.where?.() ?? null;
    } catch {
      // (Said without where, then.)
    }
    return `<button class="resume" data-resume><b>Back to the game</b><span>${esc(gameWhere(where ?? {}))}</span><i aria-hidden="true">›</i></button>`;
  }

  // Home: the four doors, each with its line and what's on behind it; At
  // the range's own short list under them in a range session.
  routeHome(route) {
    const v = this.view();
    const live = (l) => (l ? `<span class="live">${l.k ? `<i>${esc(l.k)}</i> ` : ""}${esc(l.text)}${l.em ? `${l.text ? " · " : ""}<em>${esc(l.em)}</em>` : ""}</span>` : "");
    const range = route.id === OPENS_IN ? "" : this.rangeHtml(route);
    this.draw(`
      <div class="home-top"><span class="home-brand"><b class="brand">A²</b>Golf</span>${v.settings ? `<button class="home-settings" data-settings>${esc(v.settings.label)}</button>` : ""}</div>
      ${this.resumeHtml(v)}
      ${this.kind === "web" ? this.homeScreenCard() : ""}
      <div class="doors">${v.doors
        .map((d) => `<button class="door${d.call ? " call" : ""}" data-door="${esc(d.id)}"><b>${esc(d.name)}</b><span class="line">${esc(d.line)}</span>${live(d.live)}<i aria-hidden="true">›</i></button>`)
        .join("")}</div>
      ${range}
      <nav class="home-row">${v.row.map((r) => `<button data-row="${esc(r.id)}">${esc(r.label)}</button>`).join("")}</nav>`);
    this.rowNow = v.row;
    this.settingsNow = v.settings;
  }

  // The web's Add to Home Screen card, where the browser offers it.
  homeScreenCard() {
    this.cardKind = homeScreenKind();
    return homeScreenHtml();
  }

  // A range session's own things (sim/phoneroutes.mjs ROUTES: the session,
  // a round, the link to the PC, the Bluetooth check) - with the way back to
  // phone play.
  rangeHtml(route) {
    for (const i of route.items) this.tiles.set(i.id, i);
    return `<div class="bar range-bar"><button class="back" data-back="${homeHash(OPENS_IN)}" aria-label="Phone play">‹</button><h2>${esc(route.name)}</h2></div>
      <p class="muted small">${esc(route.line)}</p>
      <div class="tiles">${route.items.map((i) => this.itemHtml(i)).join("")}</div>`;
  }

  // A door's page: its activities, each a tile with its line - Play's bay
  // season and ladder saying where you stand, and Practice's plan saying
  // why it isn't here yet (sim/doorpages.mjs: the PC's page is the same).
  doorPage(route, id) {
    const door = DOORS.find((d) => d.id === id);
    const v = this.view();
    const tiles = doorTiles(id, { version: this.kind, carry: !!v.carry });
    for (const t of tiles) this.tiles.set(t.id, t);
    const page = this.pageView(id);
    const stands = new Map((page?.cards ?? []).flatMap((c) => c.rows).filter((r) => r.stand).map((r) => [r.id, r.stand]));
    const notes = (page?.cards ?? []).filter((c) => c.note);
    this.draw(`
      <div class="bar"><button class="back" data-back="${homeHash(route.id)}" aria-label="Home">‹</button><h1>${esc(door.name)}</h1></div>
      <p class="muted small">${esc(door.line)}</p>
      <div class="tiles">${tiles.map((t) => this.itemHtml(t, stands.get(t.id))).join("")}</div>
      ${notes.map((c) => `<section class="page-why"><h2>${esc(c.title)}</h2><p>${esc(c.note)}</p></section>`).join("")}`);
  }

  // A door's page as the PC draws it (sim/doorpages.mjs), from what the
  // game knows (app/playfrom.js pageFacts) - for what's said beside the tiles.
  pageView(id) {
    let facts = {};
    try {
      facts = this.hooks?.pageFacts?.() ?? this.hooks?.facts?.() ?? {};
    } catch {
      facts = {};
    }
    try {
      return doorPageView(id, { version: this.kind, ...facts });
    } catch {
      return null;
    }
  }

  // A thing to do; Your level, the levels to pick from - each with its
  // drives, from no Power points to Power maxed - and the one picked's
  // distances in words.
  // stand: where you stand there (the bay season, the bay ladder).
  itemHtml(item, stand = null) {
    const soon = item.soon ? `<em class="soon">${esc(item.soon)}</em>` : "";
    const at = stand ? `<em class="stand">${esc(stand)}</em>` : "";
    if (!item.level) return `<button class="tile" data-item="${esc(item.id)}"${item.soon ? " disabled" : ""}><b>${esc(item.label)}</b><span>${esc(item.help)}</span>${soon}${at}${item.id === "online" ? this.ladderWaitingHtml() : ""}</button>`;
    const now = this.level();
    const power = this.hooks?.power?.() ?? 0;
    // How far they are towards the next level ("Anna: 1 of 2 good rounds
    // towards Amateur": app.js levelProgressLine).
    const progress = this.hooks?.progress?.() ?? "";
    return `<div class="tile tile-level">
      <b>${esc(item.label)}</b>
      <div class="levels">${PHONE_LEVELS.map((l) => {
        const d = levelDistances(l.id).drive;
        // (How forgiving it is too: sim/levelchoice.mjs.)
        return `<button data-level="${esc(l.id)}" class="${l.id === now ? "chosen" : ""}" aria-pressed="${l.id === now}" title="${esc(l.help)}"><b>${esc(l.name)}</b><small>${esc(levelFacts(l.id).forgiveWords.toLowerCase())}</small><small>drives ${d.from}-${d.most}</small></button>`;
      }).join("")}</div>
      <span class="small">${esc(TRADE)}</span>
      <span class="small muted">${esc(sentence(PHONE_LEVELS.find((l) => l.id === now)?.help) ?? item.help)}.</span>
      <span class="small distances">${esc(distanceWords(now, { power }))}</span>
      ${progress ? `<span class="small climb">${esc(progress)}</span>` : ""}
    </div>`;
  }

  // The Online tile's waiting lines: what's waiting on the online ladders
  // (app.js ladderWaiting: a challenge to answer, a match to play, a round
  // in).
  ladderWaitingHtml() {
    let waiting = [];
    try {
      waiting = this.hooks?.ladderWaiting?.() ?? [];
    } catch {
      waiting = [];
    }
    return waiting
      .slice(0, 3)
      .map((w) => `<em class="waiting">${esc(w.name)}: ${esc(w.line)}${w.more ? ` (and ${w.more} more)` : ""}</em>`)
      .join("");
  }

  // Drawn again as it is (what's waiting on the ladders came in, the
  // Tour's week fetched).
  refresh() {
    if (this.up) this.show();
  }

  async courseList(route) {
    const want = homeHash(route.id, "courses");
    this.draw(`
      <div class="bar"><button class="back" data-back="${homeHash(route.id, "play")}" aria-label="Back">‹</button><h1>Play a round</h1></div>
      <p class="muted small">Loading the courses...</p>`);
    const list = await (this.courses ??= fetch("/pocket/courses/index.json")
      .then((r) => (r.ok ? r.json() : []))
      .catch(() => []));
    const wait = this.el.querySelector("main p");
    if (location.hash !== want || !wait) return;
    wait.outerHTML = list.length
      ? `<div class="tiles courses">${list
          .map((c) => `<button class="tile" data-course="${esc(c.id)}"><b>${esc(c.name)}</b><span>${c.holes} holes · par ${c.par}${c.yards ? ` · ${c.yards.toLocaleString("en-GB")} yds` : ""}</span></button>`)
          .join("")}</div>`
      : '<p class="muted">No courses came with this app.</p>';
  }

  draw(html) {
    this.el.innerHTML = `<main>${html}</main><footer class="home-foot small muted"><span class="version"></span><a href="/pocket/phone.html">Phone check</a></footer>`;
    this.foot();
  }
  foot() {
    const v = this.el.querySelector(".version");
    if (v) v.textContent = this.version ?? "";
  }

  level() {
    return this.hooks?.level?.() ?? loadSetting("mouseSwing", {}).level ?? "beginner";
  }

  click(e) {
    const b = e.target.closest("button");
    if (!b || b.disabled) return;
    const route = routeById(homeAt(location.hash).route) ?? routeById(OPENS_IN);
    if (homeScreenClick(b, () => this.refresh())) return;
    if (b.dataset.back) return this.backTo(b.dataset.back);
    if (b.dataset.resume != null && this.played) return this.backTo(this.played);
    if (b.dataset.door) return this.nav(homeHash(route.id, b.dataset.door));
    if (b.dataset.course) return this.go(route, { mode: "course", course: b.dataset.course });
    if (b.dataset.settings != null && this.settingsNow) return this.go(route, this.settingsNow.go);
    if (b.dataset.level) {
      if (this.hooks) this.hooks.setLevel(b.dataset.level);
      else saveSetting("mouseSwing", withLevel(loadSetting("mouseSwing", {}), b.dataset.level));
      return this.show();
    }
    const item = b.dataset.row ? this.rowNow?.find((r) => r.id === b.dataset.row) : this.tiles.get(b.dataset.item);
    if (!item) return;
    if (item.page) return location.assign(item.page);
    // (Carry on with the round: back to the game as it is.)
    if (item.go?.carry && this.played) return this.backTo(this.played);
    if (item.go?.course === "pick") return this.nav(homeHash(route.id, "courses"));
    if (item.go) this.go(route, item.go);
  }

  // Into the game, there: the route's way of playing chosen (in force at
  // once once the game's there; kept for it to start with before), the
  // home put away - and what was picked played once the game's loaded.
  go(route, go) {
    if (this.hooks) this.hooks.route(route);
    else for (const [key, value] of Object.entries(routeSettings(route, { mouseSwing: loadSetting("mouseSwing", {}) }))) saveSetting(key, value);
    this.nav(homeHash(route.id, "game"));
    if (this.hooks) this.hooks.go(go);
    else this.waiting = go;
  }
}

// Where the page is now, as homeHash has it ("#" the start screen), and
// the page's address there.
const here = () => {
  const { route, sub } = homeAt(location.hash);
  return homeHash(route, sub);
};
const url = (hash) => `${location.pathname}${location.search}${hash}`;

// The one: made as the page's code first runs, before the game starts
// loading, so Home's up at once.
export const phoneHome = new PhoneHome();
