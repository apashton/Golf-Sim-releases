// The one list of what there is to do (docs/MENU-PLAN.md, "What it should
// be"; the owner, 29 November 2026: "cleaner, more obvious ... knowing where
// and what features there are"): four doors - Play, Practice, the Tour,
// Online, in the same words everywhere - and every activity behind them,
// each with its name, a line saying what it is and the one thing it does.
// The phone's tiles come from it (sim/phoneroutes.mjs), and Home, the top
// bar and the doors' pages are to (docs/MENU-BUILD.md), so a name or a line
// is written once and test/activities.test.mjs holds it to that.
//
// Pure: it imports nothing from the page.

export const DOORS = [
  { id: "play", name: "Play", line: "A round on any course: with friends here, or on your own against the made-up golfers." },
  { id: "practise", name: "Practice", line: "The range, both greens, the challenges and golf pong." },
  { id: "tour", name: "The Tour", short: "Tour", line: "Every week, the same for every player in the world, with a leaderboard each." },
  { id: "online", name: "Online", line: "Play friends on their phones and PC bays: host a game or join by a code." },
];

// The versions of the game.
export const VERSIONS = ["pc", "phone", "web"];

const STATS_ON_PC = "It's worked out from your stats, which are on the PC for now (docs/STATS-CLOUD-PLAN.md)";
const PHONE_ONLY = "The PC's launch monitor connects by itself: there's no session to start and nothing to check from here";
const WEB_NO_MONITOR = "A web page can't reach the launch monitor over Bluetooth on an iPhone";
const KNOCKOUT_LATER = "Its two lists of names need the room beside the picture that only the PC has for now: the phone and the web get it with the daily game (docs/LAST-ONE-HOLING-PLAN.md, step 3)";
const LINK_HELP = "Link the phone to your PC once: your shots go into its stats by themselves, and your players, handicaps, club distances and rounds come back here.";

// An activity:
//   id      its own
//   door    the door it's behind, or null (Home's small row alone)
//   row     on Home's small row (rowName: what it's called there)
//   name    in full; short: where there's no room
//   line    what it is, a sentence
//   key     its key, if it has one (public/app/keys.js)
//   quick   in its tab's short list
//   when    "carry": only while there's something to carry on with
//   one of  go (what playFromHome is told: app.js; door: a page drawn in
//           Home's place, sim/doorpages.mjs), page (another of the game's
//           pages) or level (the swing's level, chosen there)
//   off     { pc, phone, web }: the versions without it, each saying why
//   routes  its tile on the phone's routes (sim/phoneroutes.mjs): { at: its
//           place there, id: the tile's, and name or line where the tile
//           says it another way }
export const ACTIVITIES = [
  // ---- Play ----
  { id: "carry", door: "play", name: "Carry on", line: "The round you left, from the hole you were on.", when: "carry", quick: true, go: { carry: true } },
  { id: "quick-nine", door: "play", name: "Quick nine", line: "Nine holes on a course, straight off the first tee.", quick: true, go: { mode: "course", quickNine: true } },
  {
    id: "choose-course",
    door: "play",
    name: "Choose a course",
    line: "A course, hole by hole: pick one of the courses that come with the game, one you've made or a friend's.",
    key: "O",
    quick: true,
    go: { mode: "course", course: "pick" },
    routes: {
      play: { at: 2, id: "round", name: "Play a round", line: "A course, hole by hole: pick one of the courses that come with the app, one you've made or a friend's." },
      range: { at: 2, id: "round", name: "Play a round", line: "A round on one of the app's courses, every shot hit with your launch monitor." },
    },
  },
  { id: "bay-season", door: "play", name: "Bay season", line: "A run of events on your courses against a field of golfers, with points, prize money and standings.", quick: true, go: { panel: "season" } },
  // (Its own page, from Home's Play door, Play's page and the strip's list:
  // on your own and with friends side by side - the owner, 21 December
  // 2026: "something obvious to find now either single player against
  // bots or online".)
  { id: "last-one-holing", door: "play", name: "Last One Holing", line: "A knockout for up to 100 - on your own against made-up golfers, or with friends in a room: everyone plays each hole at once, and the worst scores go out.", quick: true, go: { door: "knockout" }, off: { phone: KNOCKOUT_LATER, web: KNOCKOUT_LATER } },
  { id: "bay-ladder", door: "play", name: "Bay ladder", line: "Match play up a ladder of rungs, with friends here or solo against made-up golfers.", quick: true, go: { panel: "ladder" } },
  { id: "friends-here", door: "play", name: "With friends here", line: "A round with everyone at the bay taking turns: add the players and pick the game.", go: { panel: "players" } },
  {
    id: "designer",
    door: "play",
    name: "Make a course",
    rowName: "Course designer",
    short: "Designer",
    row: true,
    line: "Make a course of your own - in a few taps, or from a scorecard - change any hole, play it, and share it with friends by a code.",
    quick: true,
    page: "/designer.html",
    routes: { play: { at: 8, id: "designer", name: "Course designer" } },
  },

  // ---- Practice ----
  { id: "range", door: "practise", name: "Driving range", short: "Range", line: "Hit as many as you like: each shot's carry, line and what it did.", key: "R", quick: true, go: { mode: "range" }, routes: { play: { at: 4, id: "range" } } },
  {
    id: "putting",
    door: "practise",
    name: "Putting green",
    short: "Putting",
    line: "Putts of every length and slope, with the grid and the ideal line to learn them by.",
    key: "P",
    quick: true,
    go: { mode: "putting" },
    routes: { play: { at: 5, id: "putting", line: "Putts of every length and slope - and golf pong against the phone." } },
  },
  { id: "chipping", door: "practise", name: "Chipping green", short: "Chipping", line: "Chips and pitches to a flag from the fairway, the rough and the sand.", key: "C", quick: true, go: { mode: "chipping" }, routes: { play: { at: 6, id: "chipping" } } },
  { id: "challenges", door: "practise", name: "Challenges", line: "Games with a score to beat: closest to the pin, the approach ladder and more.", key: "X", quick: true, go: { mode: "challenges" }, routes: { play: { at: 7, id: "challenges" } } },
  { id: "pong", door: "practise", name: "Golf pong", line: "Putts at a rack of cups, against a friend here or the made-up golfers.", quick: true, go: { game: "pong" } },
  { id: "up-down", door: "practise", name: "Up and down", line: "One chip and the putt it leaves: how many times in a row can you get down in two?", go: { game: "updown" } },
  { id: "distance", door: "practise", name: "Distance challenge", line: "Ten putts on a flat green from one distance, scored on their pace.", go: { game: "distance" } },
  { id: "warmup", door: "practise", name: "Warm-up", line: "A few balls with each kind of club and ten putts, before you play.", quick: true, go: { plan: "warmup" }, off: { phone: STATS_ON_PC, web: STATS_ON_PC } },
  { id: "practice-plan", door: "practise", name: "Practice plan", line: "Ten scored shots at the part of your game your stats point to - signed off when they're done, and on to the next.", quick: true, go: { plan: "plan" }, off: { phone: STATS_ON_PC, web: STATS_ON_PC } },
  { id: "gapping", door: "practise", name: "Gapping session", line: "Five good balls with every club, to see each one's carry and any gaps between them.", go: { plan: "gapping" }, off: { phone: STATS_ON_PC, web: STATS_ON_PC } },
  {
    id: "level",
    door: "practise",
    name: "Your level",
    line: "How forgiving a mouse, finger or controller swing is, and how far it hits.",
    level: true,
    routes: {
      play: { at: 10, id: "level", line: "How forgiving the swing is and how far it hits: Beginner and Amateur forgive mistakes but hit shorter, Pro and Tour punish them but hit further - two good rounds at yours and you move up one." },
    },
  },
  // (The phone's range session and its check: At the range's own tiles.)
  {
    id: "range-session",
    door: "practise",
    name: "Range session",
    line: "Hit balls with your launch monitor: each shot's carry, speed, spin and line, club by club.",
    go: { mode: "range" },
    off: { pc: PHONE_ONLY, web: WEB_NO_MONITOR },
    routes: { range: { at: 1, id: "session" } },
  },
  {
    id: "bluetooth-check",
    door: "practise",
    name: "Check the Bluetooth",
    line: "Whether the phone sees your launch monitor - and a report to send back if it doesn't.",
    page: "/pocket/phone.html",
    off: { pc: PHONE_ONLY, web: WEB_NO_MONITOR },
    routes: { range: { at: 4, id: "check" } },
  },

  // ---- The Tour ----
  // (First on the phone's Play: where the week's played for - the owner, 14
  // November 2026: "really obvious ... the main place to compete".)
  {
    id: "tour",
    door: "tour",
    name: "The Tour",
    short: "Tour",
    line: "Every week, the same for every player in the world, with a leaderboard each: this week's green, and up and down. Your best of the week is your place.",
    go: { tour: true },
    routes: { play: { at: 1, id: "tour" } },
  },
  { id: "tour-green", door: "tour", name: "This week's green", line: "One set putt, the same for everyone: the most holed, and the longest streak.", go: { tourEvent: "putt" } },
  { id: "tour-updown", door: "tour", name: "Up and down", line: "The week's chips, each putted out: the most up and downs, and the longest streak.", go: { tourEvent: "updown" } },
  { id: "tour-round", door: "tour", name: "The week's round", line: "Nine holes, one go, with boards for the world, net of handicaps and your flight.", go: { tourEvent: "round" } },
  { id: "tour-practise", door: "tour", name: "Practise this week's green", line: "The week's putt as often as you like, with nothing counted on your card.", go: { tourPractise: true } },

  // ---- Online ----
  {
    id: "online",
    door: "online",
    name: "Online",
    line: "Play friends on their phones and PC bays: host a game or join one by its code, and your online ladders - live, or by post.",
    go: { mode: "course", online: true },
    routes: { play: { at: 3, id: "online" } },
  },
  { id: "online-host", door: "online", name: "Host a game", short: "Host", line: "Pick what you're playing - a round, Last One Holing, a practice game - set it up, and send your friends the code.", go: { online: "host" } },
  { id: "online-join", door: "online", name: "Join a game", short: "Join", line: "Type the code on your friend's screen to join their game.", go: { online: "join" } },
  { id: "online-ladders", door: "online", name: "Online ladders", line: "One against one up a ladder of rungs, against other people, live or by post.", go: { online: "ladders" } },
  { id: "online-seasons", door: "online", name: "Online seasons", line: "A run of events against other people, by post or played together.", go: { online: "seasons" } },

  // ---- Home's small row (behind no door) ----
  { id: "stats", door: null, row: true, name: "My stats", line: "Every club's carry and spread, games, bests and tips, for each player.", page: "/stats.html", off: { phone: STATS_ON_PC, web: STATS_ON_PC } },
  // The web version's My stats: the PC's, read in the browser from the
  // player's own Google Drive (statsweb.html, sim/statsweb.mjs) - to look
  // at, nothing changed.
  {
    id: "stats-drive",
    door: null,
    row: true,
    name: "My stats from Google Drive",
    short: "My stats",
    line: "Your stats as the PC keeps them in your own Google Drive: every club's carry and spread, games, rounds, bests and tips - to look at, on any screen.",
    page: "/statsweb.html",
    off: { pc: "This is the PC: My stats is its own, and changes them too", phone: "Google's sign-in won't open inside the app yet: the web version's My stats, in the phone's browser, reads them" },
  },
  {
    id: "link-stats",
    door: null,
    row: true,
    name: "Link to my PC's stats",
    short: "Link my PC",
    line: LINK_HELP,
    page: "/pocket/link.html",
    off: { pc: "This is the PC: its stats are its own (My stats)" },
    routes: { play: { at: 9, id: "stats" }, range: { at: 3, id: "stats" } },
  },
  { id: "discord", door: null, row: true, name: "Join our Discord", short: "Discord", line: "The A² Golf server: meet other players, share your rounds and say what you'd like next.", go: { discord: true } },
  { id: "whats-new", door: null, row: true, name: "What's new", line: "This version's changes, and the versions before it.", go: { whatsNew: true } },
  { id: "settings", door: null, row: true, name: "Settings", line: "How the game looks, plays and connects.", key: "M", go: { settings: true } },
];

export const activity = (id) => ACTIVITIES.find((a) => a.id === id) ?? null;

// Whether a version has it (no version asked: every one).
const onVersion = (a, version) => !version || !a.off?.[version];

// A door's activities, in their order - a version's, when one's asked.
export const byDoor = (id, { version = null } = {}) => ACTIVITIES.filter((a) => a.door === id && onVersion(a, version));

// Those in its tab's short list.
export const quickList = (door, { version = null } = {}) => byDoor(door, { version }).filter((a) => a.quick);

// A phone route's tiles, in their places: { id, label, help, and go, page
// or level } (sim/phoneroutes.mjs ROUTES).
export const routeTiles = (route) =>
  ACTIVITIES.filter((a) => a.routes?.[route])
    .sort((a, b) => a.routes[route].at - b.routes[route].at)
    .map((a) => {
      const t = a.routes[route];
      const does = a.page ? { page: a.page } : a.level ? { level: true } : { go: { ...a.go } };
      return { id: t.id, label: t.name ?? a.name, help: t.line ?? a.line, ...does };
    });
