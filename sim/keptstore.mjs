// The pocket server's store (sim/pocketserver.mjs `store`: get(key) and
// set(key, value), answered at once) kept in the page's IndexedDB rather
// than its small localStorage (about 5 MB in Safari - a season of stats
// outgrows it: docs/WEB-PLAN.md section 4). The web version's and the
// phone app's rounds, outbox, link and the rest; pocket/pocketstore.mjs is
// the browser's side.
//
// Every record's read into memory when the page opens it, so get and set
// stay as quick and plain as they were. Each set is:
// - told at once to the game's other open pages (the designer's, Link to
//   my PC's stats), which take it into their own copy;
// - noted at once in localStorage ("not yet saved", a note per key under
//   a2kept.<page>.<key>), so a page killed or left before the database
//   has it loses nothing: the next page to open puts the note in;
// - written to the database a moment later, a batch at a time, the note
//   dropped once the database has that very write.
// Two pages writing one key: the later stamp wins everywhere (the time,
// pushed past any stamp seen; the page's id breaks a tie), or, for the
// keys given a merge (the outbox: sim/phonesync.mjs outboxMerge), the two
// put together, so neither's change is lost.
//
// What localStorage kept (pocket.*) is moved across once, stamped as older
// than any real write, and left where it was for a version.
//
// Pure: the page gives it the database (backend), the way to tell the
// other pages (channel) and the notes' storage (journal).

export const STORE_PREFIX = "pocket.";
// The notes, outside the store's own prefix (never moved, never dropped
// with the old copies).
export const JOURNAL_PREFIX = "a2kept.";
// localStorage's mark that the move's been made (the time).
export const MOVED_MARK = "a2kept~moved";
// A deleted key's record kept this long, so an old message or note can't
// bring it back.
export const TOMBSTONE_DAYS = 30;
const DAY = 24 * 60 * 60 * 1000;

// A record: { v: JSON text | null (deleted), at: stamp, by: page id }.
// a is newer than b.
export const newer = (a, b) => !!a && (!b || a.at > b.at || (a.at === b.at && a.by > b.by));
// a is b or newer.
export const atLeast = (a, b) => !b || (!!a && (a.at > b.at || (a.at === b.at && a.by >= b.by)));

const goodRec = (r) => !!r && typeof r === "object" && (r.v === null || typeof r.v === "string") && Number.isFinite(r.at) && typeof r.by === "string";

// The lock every page of the game that keeps the store holds while it's
// open (pocket/pocketstore.mjs holdPageLock): a game loaded from a file
// asks whether another page holds it (sim/gamefile.mjs otherPages).
export const PAGE_LOCK = "a2golf-page";

// A store in memory standing for the database (the tests). records: the
// Map it holds. fail: set true to have the next puts fail (a full disk).
export function memoryBackend(initial = []) {
  const records = new Map(initial);
  const b = {
    records,
    fail: false,
    puts: 0,
    async load() {
      return [...records].map(([k, r]) => [k, { ...r }]);
    },
    async putNewer(recs) {
      await Promise.resolve();
      if (b.fail) throw new Error("QuotaExceededError: the storage is full");
      b.puts++;
      for (const [k, r] of recs) if (newer(r, records.get(k))) records.set(k, { ...r });
    },
    async forget(recs) {
      for (const [k, r] of recs) {
        const cur = records.get(k);
        if (cur && cur.at === r.at && cur.by === r.by) records.delete(k);
      }
    },
  };
  return b;
}

// localStorage's entries ([key, text]) as the database's first records:
// the pocket.* keys only (not the notes, not the game's golfsim.*
// settings), text that reads as JSON, each older than any real write.
export function movedRecords(entries) {
  const out = [];
  for (const [k, text] of entries) {
    if (typeof k !== "string" || !k.startsWith(STORE_PREFIX) || typeof text !== "string") continue;
    const key = k.slice(STORE_PREFIX.length);
    if (!key) continue;
    try {
      JSON.parse(text);
    } catch {
      continue;
    }
    out.push([key, { v: text, at: 0, by: "moved" }]);
  }
  return out;
}

// The old copies (localStorage's pocket.*) go once a later version than
// the one that first saw the move opens: moved = the database's record of
// the move ({ at, n, version, dropped }).
export const movedToDrop = (moved, version) => !!moved && !moved.dropped && moved.version != null && version != null && moved.version !== version;

// The keys of localStorage's old copies to drop (pocket.*, never the
// notes or the settings).
export const oldCopies = (keys) => keys.filter((k) => typeof k === "string" && k.startsWith(STORE_PREFIX));

// The notes, kept in a Storage (localStorage; a Map-backed one in the
// tests): a2kept.<page id>.<key> -> the record.
export function storageJournal(storage) {
  const keyOf = (id, key) => `${JOURNAL_PREFIX}${id}.${key}`;
  const read = (k) => {
    try {
      const r = JSON.parse(storage.getItem(k));
      return goodRec(r) ? r : null;
    } catch {
      return null;
    }
  };
  return {
    write(id, key, rec) {
      storage.setItem(keyOf(id, key), JSON.stringify(rec));
    },
    // Dropped only if it still holds that very write.
    drop(id, key, rec) {
      const k = keyOf(id, key);
      const cur = read(k);
      if (cur && cur.at === rec.at && cur.by === rec.by) storage.removeItem(k);
    },
    all() {
      const out = [];
      const names = [];
      for (let i = 0; i < storage.length; i++) names.push(storage.key(i));
      for (const k of names) {
        if (!k?.startsWith(JOURNAL_PREFIX)) continue;
        const rest = k.slice(JOURNAL_PREFIX.length);
        const dot = rest.indexOf(".");
        if (dot < 1) continue;
        const rec = read(k);
        if (rec) out.push({ id: rest.slice(0, dot), key: rest.slice(dot + 1), rec });
      }
      return out;
    },
  };
}

const tryIt = (fn) => {
  try {
    return fn();
  } catch {
    return undefined;
  }
};

// The store, open: the database's records read, the notes other pages
// left put in. backend: { load, putNewer, forget? } (memoryBackend's
// shape); channel: { post(msg), listen(fn) } or null; journal:
// storageJournal's shape or null; id: this page's (no dots); merge(key,
// mine, theirs, get) -> the two put together, or undefined for the later
// to win; later(fn): a moment later (the batch's write); moved: how many
// records the move brought across (for state()).
export async function openKept({ backend, channel = null, journal = null, now = () => Date.now(), id, merge = null, later = (fn) => setTimeout(fn, 0), moved = null }) {
  // Told before the records are read: held, and taken after.
  const early = [];
  let take = (msg) => early.push(msg);
  channel?.listen((msg) => take(msg));
  const notes = (tryIt(() => journal?.all()) ?? []).filter((n) => n.id !== id);
  let replayed = notes.length === 0;
  if (notes.length) {
    try {
      await backend.putNewer(notes.map((n) => [n.key, n.rec]));
      replayed = true;
    } catch {
      replayed = false;
    }
  }
  const records = new Map(await backend.load());
  let lastSeen = 0;
  for (const [, r] of records) lastSeen = Math.max(lastSeen, r.at);
  for (const n of notes) {
    lastSeen = Math.max(lastSeen, n.rec.at);
    const held = records.get(n.key);
    if (replayed && atLeast(held, n.rec)) tryIt(() => journal.drop(n.id, n.key, n.rec));
    // Not in the database (it's full): read from the note, which stays.
    else if (newer(n.rec, held)) records.set(n.key, n.rec);
  }
  // Deleted keys' records, once old enough, forgotten.
  const cutoff = now() - TOMBSTONE_DAYS * DAY;
  const old = [...records].filter(([, r]) => r.v === null && r.at > 0 && r.at < cutoff);
  for (const [k] of old) records.delete(k);
  if (old.length) backend.forget?.(old)?.catch?.(() => {});
  const store = keptStore({ records, backend, channel, journal, now, id, merge, later, lastSeen, moved });
  take = (msg) => store.heard(msg);
  for (const msg of early) store.heard(msg);
  return store;
}

// The store over records already read (openKept's).
export function keptStore({ records = new Map(), backend, channel = null, journal = null, now = () => Date.now(), id, merge = null, later = (fn) => setTimeout(fn, 0), lastSeen = 0, moved = null }) {
  const cache = records;
  let seen = lastSeen;
  let dirty = new Map();
  let inFlight = 0;
  let scheduled = false;
  let chain = Promise.resolve();
  let failed = false;
  let lastError = null;
  const watchers = [];
  const parse = (r) => (r && r.v != null ? JSON.parse(r.v) : null);
  const stamp = () => {
    const at = Math.max(now(), seen + 1);
    seen = at;
    return { at, by: id };
  };

  const flush = () => {
    if (!dirty.size) return chain;
    const batch = [...dirty];
    dirty = new Map();
    inFlight += batch.length;
    chain = chain
      .then(() => backend.putNewer(batch))
      .then(
        () => {
          failed = false;
          lastError = null;
          for (const [k, r] of batch) tryIt(() => journal?.drop(id, k, r));
        },
        (err) => {
          // Not kept (a full disk): held in memory and in its note, and
          // tried again with the next write.
          failed = true;
          lastError = String(err?.message ?? err ?? "not kept");
          for (const [k, r] of batch) if (!dirty.has(k)) dirty.set(k, r);
        },
      )
      .finally(() => (inFlight -= batch.length));
    return chain;
  };
  const schedule = () => {
    if (scheduled) return;
    scheduled = true;
    later(() => {
      scheduled = false;
      flush();
    });
  };

  const put = (key, text) => {
    const rec = { v: text, ...stamp() };
    cache.set(key, rec);
    tryIt(() => journal?.write(id, key, rec));
    tryIt(() => channel?.post({ key, rec }));
    dirty.set(key, rec);
    schedule();
    return rec;
  };

  const store = {
    get(key) {
      try {
        return parse(cache.get(key));
      } catch {
        return null;
      }
    },
    set(key, value) {
      const text = value == null ? null : JSON.stringify(value);
      put(key, text === undefined ? null : text);
    },
    keys: () => [...cache].filter(([, r]) => r.v != null).map(([k]) => k),
    // Another page's write, told.
    heard(msg) {
      const { key, rec } = msg ?? {};
      if (typeof key !== "string" || !goodRec(rec)) return;
      seen = Math.max(seen, rec.at);
      const mine = cache.get(key);
      if (!newer(rec, mine)) return;
      if (merge && mine) {
        let both;
        try {
          both = merge(key, parse(mine), parse(rec), (k) => store.get(k));
        } catch {
          both = undefined;
        }
        if (both !== undefined) {
          const text = both == null ? null : JSON.stringify(both);
          // Theirs had all of mine: taken as it is. Otherwise the two put
          // together are this page's write, told back.
          if (text !== rec.v) {
            put(key, text);
            for (const fn of watchers) tryIt(() => fn(key));
            return;
          }
        }
      }
      cache.set(key, rec);
      for (const fn of watchers) tryIt(() => fn(key));
    },
    // fn(key): another page changed a key.
    watch(fn) {
      watchers.push(fn);
    },
    // The writes so far to the database now (the page going away).
    flushNow: () => flush(),
    // Resolves when the database has every write so far (or it failed).
    async flushed() {
      await flush();
      await chain;
    },
    state: () => ({ where: "db", moved, pending: dirty.size + inFlight, failed, lastError }),
  };
  return store;
}

// ---- Where IndexedDB won't open (pocket/pocketstore.mjs) -------------------

// The page's own storage standing in for the database: what its state()
// says. moved: localStorage's mark that the move's been made, read each
// time it's asked - another page (or this one's own open, finishing after
// it was given up) can make the database while this page's on
// localStorage, and from then on what this page writes won't be in it.
export function pageState(moved, err = null) {
  const stuck = !!moved;
  return { where: "page", stuck, moved: null, pending: 0, failed: stuck, lastError: stuck ? String(err?.message ?? err ?? "The browser's store couldn't be opened") : null };
}

// The database's open, given wait ms (a stuck Safari isn't waited for):
// open(signal) -> what it opened, or it throws (too long, or it failed).
// Once it's given up, signal is aborted - the open mustn't make anything
// from then on (pocketstore's aborts its move) - and an open that finishes
// after all is handed to late(it), the page's to let go or undo.
export async function openInTime(open, { wait, late = () => {}, timer = setTimeout, clear = clearTimeout }) {
  const stop = new AbortController();
  let opening;
  try {
    opening = Promise.resolve(open(stop.signal));
  } catch (err) {
    opening = Promise.reject(err);
  }
  let t = null;
  try {
    return await Promise.race([opening, new Promise((resolve, reject) => (t = timer(() => reject(new Error("The browser's store took too long to open")), wait)))]);
  } catch (err) {
    stop.abort();
    opening.then((it) => late(it)).catch(() => {});
    throw err;
  } finally {
    clear(t);
  }
}

// A pair of channels as BroadcastChannel is between two pages (the
// tests): post on one, heard on the other - at once, or held until
// deliver() when held is set.
export function channelPair() {
  const make = () => ({ fns: [], queue: [], held: false });
  const a = make();
  const b = make();
  const side = (me, other) => ({
    post: (msg) => (other.held ? other.queue.push(structuredClone(msg)) : other.fns.forEach((fn) => fn(structuredClone(msg)))),
    listen: (fn) => me.fns.push(fn),
    hold: (on = true) => (me.held = on),
    deliver() {
      const q = me.queue.splice(0);
      for (const msg of q) me.fns.forEach((fn) => fn(msg));
      return q.length;
    },
  });
  return [side(a, b), side(b, a)];
}
