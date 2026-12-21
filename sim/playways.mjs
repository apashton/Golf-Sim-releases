// What there is to play, said one way wherever it's picked (the owner, 20
// December 2026, of the Online tab's Host a game beside a separate Play
// together box, and Last One Holing, Bay season and Bay ladder squeezed
// into boxes of their own down the left: "It should be host a game, then do
// all these settings that you need ... last one holing ... comes after
// hosting a game").
//
// COURSE_WAYS: the course panel's ways to play, one showing at a time - a
// round (its players, tees, game and Start), Last One Holing, the bay
// season or the bay ladder. HOST_GAMES: what a host picks in the Online
// tab's Host a game, before the code: a round on the course (the course
// panel's game), playing together, Last One Holing (a room of its own on
// the relay), the putting or chipping challenge, golf pong or one of the
// Challenges. Pure, for the page and the tests.

export const COURSE_WAYS = [
  { id: "round", name: "Round", line: "A round on the course: stroke play, match play, Stableford, a scramble..." },
  { id: "knockout", name: "Last One Holing", line: "A knockout for up to 100: the worst scores on each hole go out" },
  { id: "season", name: "Bay season", line: "A run of events against a field of made-up golfers" },
  { id: "ladder", name: "Bay ladder", line: "Match play up a ladder - friends here, or made-up golfers" },
];

// A way as kept: one of COURSE_WAYS, a round if it's none.
export function cleanWay(w) {
  return COURSE_WAYS.some((x) => x.id === w) ? w : "round";
}

// Which of the course panel's sections show for a way: the round's own
// rows in the Course box, and the one section of the way's own.
export function waySections(way) {
  const w = cleanWay(way);
  return { round: w === "round", knockout: w === "knockout", season: w === "season", ladder: w === "ladder" };
}

// What a host can pick, in the order they're shown. group: "course" plays
// the course panel's course; "practice" the practice greens' games.
// room: played in a room of its own (Last One Holing's, on the relay) -
// not the lobby's game.
export const HOST_GAMES = [
  { id: "course", name: "Round", group: "course", line: "Everyone plays the course panel's game on it - stroke play, match play, Stableford..." },
  { id: "together", name: "Play together", group: "course", line: "Not against each other - everyone on one team. A scramble: everyone hits, the first named picks the best ball, and you all play on from there." },
  { id: "knockout", name: "Last One Holing", group: "course", room: true, line: "A knockout for up to 100: everyone plays each hole at once and the worst scores on it go out, until two or three are left for the last. Made-up golfers fill the places nobody's taken." },
  { id: "putting", name: "Putting challenge", group: "practice", line: "The putting challenge, at the putting green's distance." },
  { id: "chipping", name: "Chipping challenge", group: "practice", line: "The chipping challenge, at the chipping green's distance." },
  { id: "pong", name: "Golf pong", group: "practice", line: "1 v 1, three in lanes or four-way, in turn or all at once (the putting green's golf pong settings)." },
  { id: "challenge", name: "Challenges", group: "practice", line: "One of the Challenges, everyone playing the same." },
];

// The pick as kept: a host game's id, or "challenge:<id>" for one of the
// Challenges (ids: those there are); a round if it's none of them.
export function cleanHostPick(what, challengeIds = []) {
  if (typeof what === "string" && what.startsWith("challenge:")) return challengeIds.includes(what.slice(10)) ? what : challengeIds.length ? `challenge:${challengeIds[0]}` : "course";
  if (what === "challenge") return challengeIds.length ? `challenge:${challengeIds[0]}` : "course";
  return HOST_GAMES.some((g) => g.id === what) ? what : "course";
}

// The host game a pick is ("challenge:x" is the Challenges).
export function hostGameOf(what) {
  const id = typeof what === "string" && what.startsWith("challenge:") ? "challenge" : what;
  return HOST_GAMES.find((g) => g.id === id) ?? HOST_GAMES[0];
}

// What Host is called for a pick: a room of its own is made; the rest
// open the lobby.
export function hostButtonWords(what) {
  return hostGameOf(what).room ? "Make the room - get a code" : "Host - get a code";
}

