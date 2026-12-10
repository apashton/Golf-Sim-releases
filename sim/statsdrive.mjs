// A player's stats read from their own Google Drive, for the stats page on
// the web (docs/STATS-CLOUD-PLAN.md, "The stats website and phone view"):
// the month files every device keeps there (sim/drivesync.mjs - "A² Golf",
// a folder per player, a file per device per month) put back together
// into the player's log as the PC reads it, then read by the game's own
// report (sim/statsreport.mjs). Read only: nothing here writes anywhere.
//
// Put back together as the PC that wrote most of them has it: its own
// lines in the order it wrote them (its months in turn), then every other
// device's as the PC takes them in (server/drivesync.mjs fetchOthers,
// stats.mjs mergeLines): shots and games first, then by time, each marked
// with its device (dv), a shot or game once, a line setting something only
// when it's newer than what's set (drivesync.mjs wanted). The same lines,
// so the same numbers - made-up swings are still recorded Experimental
// (rec "x") and out of every number unless that's asked for.
//
// Where the files come from is handed in - a source:
//   { players(): [name], files(name): [{ name, id }], read(file): text }
//   driveSource(drive)   the player's Google Drive (sim/drivefiles.mjs)
//   folderSource(base)   a folder of month files on this computer's own
//                        server, for checking the page (statsweb.mjs standIn)
//   memorySource(map)    the tests'

import { FOLDER, readMonthFile, monthFile, ownLines, lineKind, newIndex, noteLine, wanted } from "./drivesync.mjs";
import { readLog, cleanName } from "./statsreport.mjs";

// A folder kept when a player started again ("Pat (before 2026-11-10)",
// drivesync.mjs archivedName): not theirs now.
const OLD_FOLDER = / \(before \d{4}-\d{2}-\d{2}\)$/;
// The player a folder in "A² Golf" is for, or null: a name as the game
// keeps one (statsreport.mjs cleanName), not an old one kept. (At 20
// letters a name, a kept folder's is too long to be a player's anyway:
// said outright, should names grow.)
export function playerOfFolder(name) {
  const n = String(name ?? "");
  return n && cleanName(n) === n && !OLD_FOLDER.test(n) ? n : null;
}

// A month file's lines: those that read, as objects. A device only ever
// sends its own (none marked with another's, dv).
function linesOf(text) {
  const out = [];
  for (const line of String(text ?? "").split("\n")) {
    if (!line.trim()) continue;
    try {
      const o = JSON.parse(line);
      if (o && typeof o === "object" && !Array.isArray(o) && !o.dv) out.push(o);
    } catch {
      // A line cut short: the rest still count.
    }
  }
  return out;
}

// A device's lines, each once - as its own stats file has them. Drive can
// hold a line twice: a month's file made twice when Google's answer was
// lost on the way (server/drivesync.mjs send: the first left as it was,
// part of the second), or lines sent again when the PC stopped before it
// noted how far it had sent (drain). A shot, a game, a note... once (its
// kind's key, drivesync.mjs lineKind); a line setting something, the same
// line again.
function onceEach(lines) {
  const seen = new Set();
  return lines.filter((o) => {
    const k = lineKind(o);
    const key = k?.how === "once" ? k.key : `same:${JSON.stringify(o)}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

// The device whose lines come first: the one with the most (a bay's PC),
// a PC before anything else, then by its id - always the same pick.
function baseDevice(devices) {
  const pc = (d) => (d.id.startsWith("pc-") ? 0 : 1);
  return [...devices].sort((a, b) => b.lines.length - a.lines.length || pc(a) - pc(b) || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0))[0] ?? null;
}

// A player's month files ([{ name, text }]) as their log: { text, base,
// devices: [{ id, files, lines }], taken (others' lines kept), left
// (others' lines the PC wouldn't take: had already, or older) }. Files
// that aren't month files are passed over.
export function driveLog(files) {
  const byDevice = new Map();
  for (const f of files ?? []) {
    const m = readMonthFile(f?.name);
    if (!m) continue;
    if (!byDevice.has(m.device)) byDevice.set(m.device, []);
    byDevice.get(m.device).push({ month: m.month, text: f.text ?? "" });
  }
  const devices = [...byDevice].map(([id, list]) => {
    // (Two copies of one month - the longest first - are one month: below.)
    list.sort((a, b) => (a.month < b.month ? -1 : a.month > b.month ? 1 : 0) || b.text.length - a.text.length);
    return { id, files: list.length, lines: onceEach(list.flatMap((f) => linesOf(f.text))) };
  });
  const base = baseDevice(devices);
  const index = newIndex();
  const out = [...(base?.lines ?? [])];
  for (const o of out) noteLine(index, o);
  const others = devices
    .filter((d) => d !== base)
    .sort((a, b) => (a.id < b.id ? -1 : 1))
    .flatMap((d) => d.lines.map((o) => ({ ...o, dv: d.id })));
  const first = (o) => (lineKind(o)?.key.startsWith("shot:") || lineKind(o)?.key.startsWith("game:") ? 0 : 1);
  others.sort((a, b) => first(a) - first(b) || (Number(a.t) || 0) - (Number(b.t) || 0));
  let taken = 0;
  for (const o of others) {
    if (!wanted(index, o)) continue;
    noteLine(index, o);
    out.push(o);
    taken++;
  }
  return {
    text: out.map((o) => JSON.stringify(o)).join("\n") + (out.length ? "\n" : ""),
    base: base?.id ?? null,
    devices: devices.map((d) => ({ id: d.id, files: d.files, lines: d.lines.length })),
    taken,
    left: others.length - taken,
  };
}

// What a PC's sync puts in the player's Drive from their stats file
// (server/drivesync.mjs drain and send): its own lines in its month files;
// the lines it took from other devices (dv) are in theirs, as each sent
// them. -> [{ name, text }]. (For the tests and the page's check: a stats
// file as the Drive would hold it.)
export function monthFilesFor(text, device) {
  const byDevice = new Map([[device, []]]);
  for (const line of String(text ?? "").split("\n")) {
    if (!line.trim()) continue;
    let o;
    try {
      o = JSON.parse(line);
    } catch {
      continue;
    }
    if (!o || typeof o !== "object") continue;
    const dv = typeof o.dv === "string" ? o.dv : device;
    if (!byDevice.has(dv)) byDevice.set(dv, []);
    const { dv: _mark, ...own } = o;
    byDevice.get(dv).push(JSON.stringify(own));
  }
  const files = [];
  for (const [dv, lines] of byDevice) {
    if (!readMonthFile(monthFile("2000-01", dv))) throw new Error(`Not a device's id: ${dv}`);
    const months = new Map();
    for (const l of ownLines(lines.join("\n") + "\n").lines) {
      if (!months.has(l.month)) months.set(l.month, []);
      months.get(l.month).push(l.text);
    }
    for (const [month, list] of months) files.push({ name: monthFile(month, dv), text: list.join("\n") + "\n" });
  }
  return files.sort((a, b) => (a.name < b.name ? -1 : 1));
}

// Every player's stats from a source: Map name -> { entry (readLog's),
// log (driveLog's, without its text) }. onProgress({ done, total, name })
// as each file's read; a few at a time.
export async function readPlayers(source, { onProgress = () => {}, together = 4 } = {}) {
  const names = [...new Set((await source.players()).map(playerOfFolder).filter(Boolean))];
  const lists = [];
  for (const name of names) lists.push({ name, files: (await source.files(name)).filter((f) => readMonthFile(f?.name)) });
  const total = lists.reduce((n, l) => n + l.files.length, 0);
  let done = 0;
  const out = new Map();
  for (const { name, files } of lists) {
    if (!files.length) continue;
    const read = new Array(files.length);
    let next = 0;
    const worker = async () => {
      while (next < files.length) {
        const i = next++;
        read[i] = { name: files[i].name, text: (await source.read(files[i])) ?? "" };
        onProgress({ done: ++done, total, name });
      }
    };
    await Promise.all(Array.from({ length: Math.min(together, files.length) }, worker));
    const { text, ...log } = driveLog(read);
    out.set(name, { entry: readLog(name, text), log });
  }
  return out;
}

// ---- Sources -------------------------------------------------------------------

// The player's Google Drive (sim/drivefiles.mjs DriveFiles, with the page's
// token): every "A² Golf" folder (two computers making it at once leave
// two), each player's folder in them. Only reads.
export function driveSource(drive) {
  let players = null; // name -> [folder id]
  return {
    async players() {
      players = new Map();
      for (const root of await drive.folders("root", FOLDER)) {
        for (const f of await drive.folders(root.id)) {
          const name = playerOfFolder(f.name);
          if (!name) continue;
          if (!players.has(name)) players.set(name, []);
          players.get(name).push(f.id);
        }
      }
      return [...players.keys()];
    },
    async files(name) {
      const out = [];
      for (const id of players?.get(name) ?? []) out.push(...(await drive.list(id)));
      return out;
    },
    read: (file) => drive.read(file.id),
  };
}

// A folder of month files served by this computer's own server: its
// index.json says each player's files ({ "Pat": ["pat/2026-11.pc-7f3a9b2c.jsonl"] },
// paths from the folder). fetchImpl: the page's own fetch.
export function folderSource(base, fetchImpl = (...a) => fetch(...a)) {
  let index = {};
  const get = async (p) => {
    let res;
    try {
      res = await fetchImpl(new URL(p, base).href);
    } catch {
      throw { error: "offline" };
    }
    if (!res.ok) throw { error: `http ${res.status}`, status: res.status };
    return res;
  };
  return {
    async players() {
      index = await (await get("index.json")).json();
      return Object.keys(index ?? {});
    },
    async files(name) {
      return (index?.[name] ?? []).map((p) => ({ name: String(p).split("/").pop(), id: String(p) }));
    },
    read: async (file) => (await get(file.id)).text(),
  };
}

// The tests': Map (or object) name -> [{ name, text }].
export function memorySource(players) {
  const m = players instanceof Map ? players : new Map(Object.entries(players));
  return {
    players: async () => [...m.keys()],
    files: async (name) => (m.get(name) ?? []).map((f) => ({ name: f.name, id: f.name, text: f.text })),
    read: async (file) => file.text,
  };
}
