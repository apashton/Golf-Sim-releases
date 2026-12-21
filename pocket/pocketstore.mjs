// The pocket server's store in the page's IndexedDB (sim/keptstore.mjs:
// get and set at once from memory, written behind, the game's other open
// pages told over a BroadcastChannel, each write noted in localStorage
// until the database has it). The web version's and the phone app's
// rounds, outbox, link and the rest, with far more room than localStorage
// gives (about 5 MB in Safari). What localStorage kept (pocket.*) is moved
// across the first time, inside the database's own making (once, however
// many pages open together), and left there for a version: the game page,
// which knows its version, drops it when a later one opens.
//
// Where IndexedDB can't be had, localStorage as before (pageStore) - and if
// the database was made but can't be opened this time, the same, saying
// so (state(): the settings' Kept on this device line).
//
// Nothing here runs until it's called (no storage touched as it loads).

import { openKept, storageJournal, movedRecords, movedToDrop, oldCopies, newer, pageState, openInTime, STORE_PREFIX, MOVED_MARK, PAGE_LOCK } from "../sim/keptstore.mjs";
import { outboxMerge } from "../sim/phonesync.mjs";
import { shouldAsk } from "../sim/keeping.mjs";

const DB = "golfsim-pocket";
const KV = "kv";
const META = "meta";
const CHANNEL = "a2-pocket";
// An open that hasn't finished by then (a stuck Safari) isn't waited for.
export const OPEN_WAIT_MS = 10_000;

const done = (req) =>
  new Promise((resolve, reject) => {
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
const finished = (tx) =>
  new Promise((resolve, reject) => {
    tx.oncomplete = () => resolve();
    tx.onerror = tx.onabort = () => reject(tx.error ?? new Error("Not kept - this browser's storage for A² Golf may be full"));
  });

// The page's own storage, as the pocket server's store (localStorage: the
// store before IndexedDB, and where there's none).
export function pageStore(prefix = STORE_PREFIX) {
  return {
    get(key) {
      try {
        const v = localStorage.getItem(prefix + key);
        return v == null ? null : JSON.parse(v);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        if (value == null) localStorage.removeItem(prefix + key);
        else localStorage.setItem(prefix + key, JSON.stringify(value));
      } catch {
        // Full, or not allowed: not kept this time.
      }
    },
    // The keys kept (a game saved to a file: sim/gamefile.mjs).
    keys() {
      const out = [];
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k?.startsWith(prefix) && k.length > prefix.length) out.push(k.slice(prefix.length));
        }
      } catch {
        // (None to be read.)
      }
      return out;
    },
  };
}

// pageStore saying where it is: stuck once the database is made (the move
// done) but this page couldn't open it - what's written here won't be in
// it. (Read as it's asked: sim/keptstore.mjs pageState.)
function pageKept(err = null) {
  const s = pageStore();
  return { ...s, state: () => pageState(readLocal(MOVED_MARK), err) };
}

function readLocal(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}

// localStorage's entries, [key, text] (throws if it can't be read).
function localEntries() {
  const out = [];
  for (let i = 0; i < localStorage.length; i++) {
    const k = localStorage.key(i);
    if (k != null) out.push([k, localStorage.getItem(k)]);
  }
  return out;
}

const pageId = () => Math.random().toString(36).slice(2, 10) + Date.now().toString(36);

// The database open, made (and filled from localStorage) the first time.
// -> { db, moved: the move's record, movedNow: this open made the move }.
// signal (sim/keptstore.mjs openInTime): aborted once the page has given
// up on it and gone on with localStorage - from then on it makes nothing
// (the move's transaction aborted, or not started), so the next open moves
// what this page writes too.
function openDb(signal = null) {
  return new Promise((resolve, reject) => {
    let req;
    try {
      req = indexedDB.open(DB, 1);
    } catch (err) {
      return reject(err);
    }
    let movedNow = false;
    signal?.addEventListener("abort", () => {
      try {
        req.transaction?.abort();
      } catch {
        // (Not making it, or already made: the late open's undone.)
      }
    });
    req.onupgradeneeded = () => {
      const db = req.result;
      const tx = req.transaction;
      if (signal?.aborted) {
        tx.abort();
        return;
      }
      const kv = db.createObjectStore(KV);
      const meta = db.createObjectStore(META);
      let entries;
      try {
        entries = localEntries();
      } catch {
        // localStorage couldn't be read: not made, so the next open tries again.
        tx.abort();
        return;
      }
      const recs = movedRecords(entries);
      for (const [k, rec] of recs) kv.put(rec, k);
      meta.put({ at: Date.now(), n: recs.length, version: null }, "moved");
      movedNow = true;
    };
    req.onblocked = () => {};
    req.onerror = () => reject(req.error ?? new Error("The browser's store couldn't be opened"));
    req.onsuccess = async () => {
      const db = req.result;
      db.onversionchange = () => db.close();
      if (movedNow && !signal?.aborted)
        try {
          localStorage.setItem(MOVED_MARK, String(Date.now()));
        } catch {
          // (Only the settings' line reads it.)
        }
      // (Given up: straight to the page's letting it go, or undoing it.)
      if (signal?.aborted) return resolve({ db, moved: null, movedNow });
      try {
        const moved = await done(db.transaction([META]).objectStore(META).get("moved"));
        resolve({ db, moved: moved ?? null, movedNow });
      } catch (err) {
        db.close();
        reject(err);
      }
    };
  });
}

function idbBackend(db) {
  return {
    async load() {
      const s = db.transaction([KV]).objectStore(KV);
      const [keys, recs] = await Promise.all([done(s.getAllKeys()), done(s.getAll())]);
      return keys.map((k, i) => [k, recs[i]]);
    },
    // Each record put only if it's newer than the one the database has.
    async putNewer(recs) {
      const tx = db.transaction([KV], "readwrite");
      const s = tx.objectStore(KV);
      for (const [k, rec] of recs) {
        const r = s.get(k);
        r.onsuccess = () => newer(rec, r.result) && s.put(rec, k);
      }
      await finished(tx);
    },
    // Each forgotten only if it's still that very record.
    async forget(recs) {
      const tx = db.transaction([KV], "readwrite");
      const s = tx.objectStore(KV);
      for (const [k, rec] of recs) {
        const r = s.get(k);
        r.onsuccess = () => r.result && r.result.at === rec.at && r.result.by === rec.by && s.delete(k);
      }
      await finished(tx);
    },
  };
}

// An open given up that made the move after all (its transaction was
// already done): the page's on localStorage, so what it writes from now on
// wouldn't be in the database. Deleted, so the next open moves it all
// again; until it's gone, localStorage's mark says the move's made
// (state(): stuck - never a silent split).
function undoMove(db) {
  db.close();
  try {
    localStorage.setItem(MOVED_MARK, String(Date.now()));
  } catch {
    // (Only the settings' line reads it.)
  }
  let del;
  try {
    del = indexedDB.deleteDatabase(DB);
  } catch {
    return;
  }
  del.onsuccess = () => {
    try {
      localStorage.removeItem(MOVED_MARK);
    } catch {
      // (As above.)
    }
  };
}

// The version that first saw the move kept; a later one drops
// localStorage's old copies (never the notes, never the settings).
async function oldCopiesGo(db, version) {
  const tx = db.transaction([META], "readwrite");
  const meta = tx.objectStore(META);
  const r = meta.get("moved");
  r.onsuccess = () => {
    const moved = r.result;
    if (!moved) return;
    if (moved.version == null) meta.put({ ...moved, version }, "moved");
    else if (movedToDrop(moved, version)) {
      const keys = [];
      for (let i = 0; i < localStorage.length; i++) keys.push(localStorage.key(i));
      for (const k of oldCopies(keys)) localStorage.removeItem(k);
      meta.put({ ...moved, dropped: Date.now() }, "moved");
    }
  };
  await finished(tx);
}

// The store: { get, set, state(), ... }. version: the game's (a promise is
// fine) - only the game page gives it (link.html and phone.html never drop
// the old copies).
export async function openPocketStore({ version = null } = {}) {
  holdPageLock();
  if (typeof indexedDB === "undefined") return pageKept();
  let opened;
  try {
    // (One that opens after all is let go - and its move, if it made it,
    // undone: this page stays on localStorage.)
    opened = await openInTime((signal) => openDb(signal), { wait: OPEN_WAIT_MS, late: ({ db, movedNow }) => (movedNow ? undoMove(db) : db.close()) });
  } catch (err) {
    return pageKept(err);
  }
  const { db, moved } = opened;
  let channel = null;
  try {
    const bc = new BroadcastChannel(CHANNEL);
    channel = { post: (msg) => bc.postMessage(msg), listen: (fn) => bc.addEventListener("message", (e) => fn(e.data)) };
  } catch {
    channel = null;
  }
  let journal = null;
  try {
    journal = storageJournal(localStorage);
  } catch {
    journal = null;
  }
  let store;
  try {
    store = await openKept({ backend: idbBackend(db), channel, journal, id: pageId(), merge: outboxMerge, moved: moved?.n ?? null });
  } catch (err) {
    db.close();
    return pageKept(err);
  }
  // Going away (hidden, left): the writes so far to the database now.
  addEventListener("pagehide", () => store.flushNow());
  document.addEventListener("visibilitychange", () => document.visibilityState === "hidden" && store.flushNow());
  if (version)
    Promise.resolve(version)
      .then((v) => v && oldCopiesGo(db, v))
      .catch(() => {});
  return store;
}

// ---- This page, open -------------------------------------------------------

// Every page of the game that keeps the store holds the page lock while
// it's open (Web Locks: let go as the page goes), so a game loaded from a
// file can see it's alone (sim/gamefile.mjs otherPages).
let holding = false;
export function holdPageLock() {
  const locks = globalThis.navigator?.locks;
  if (holding || !locks?.request) return;
  holding = true;
  locks.request(PAGE_LOCK, { mode: "shared" }, () => new Promise(() => {})).catch(() => (holding = false));
}
// What a load asks: the locks held now, and whether this page holds one.
export const pageLocks = {
  query: () => globalThis.navigator?.locks?.query?.() ?? null,
  holding: () => holding,
};

// ---- Keeping it for good ---------------------------------------------------

const nativeApp = () => !!window.Capacitor?.isNativePlatform?.();
let askedThisPage = false;

async function persistedNow() {
  try {
    const p = await navigator.storage?.persisted?.();
    return typeof p === "boolean" ? p : null;
  } catch {
    return null;
  }
}

// The browser asked to keep it all for good (sim/keeping.mjs shouldAsk:
// a round finished or a course saved, once a page, not within a week of a
// no; always when the settings' button is pressed; never in the app).
// -> what the browser says now.
export async function askToKeep(store, { what = null, pressed = false } = {}) {
  const persisted = await persistedNow();
  const lastNo = store.get("keepAsked")?.no ?? null;
  if (!shouldAsk({ app: nativeApp(), persisted, askedThisPage, lastNo, now: Date.now(), pressed, what })) return persisted;
  if (!navigator.storage?.persist) return persisted;
  askedThisPage = true;
  let yes = null;
  try {
    yes = await navigator.storage.persist();
  } catch {
    yes = null;
  }
  if (yes === false) store.set("keepAsked", { no: Date.now() });
  else if (yes === true && store.get("keepAsked")) store.set("keepAsked", null);
  return yes ?? persisted;
}

// GET /api/kept's answer (POST: asked first, as the button does).
export async function keptAnswer(store, { ask = false } = {}) {
  if (ask) await askToKeep(store, { pressed: true });
  let usage = null;
  let quota = null;
  try {
    const e = await navigator.storage?.estimate?.();
    usage = Number.isFinite(e?.usage) ? e.usage : null;
    quota = Number.isFinite(e?.quota) ? e.quota : null;
  } catch {
    // (Not said.)
  }
  const s = store.state?.() ?? { where: "page", failed: false };
  return { where: s.where, stuck: !!s.stuck, moved: s.moved ?? null, pending: s.pending ?? 0, failed: !!s.failed, lastError: s.lastError ?? null, persisted: await persistedNow(), usage, quota, app: nativeApp() };
}

// One page at a time (Web Locks, where the browser has them): two pages'
// syncs never run together - the other's skipped this time, or, with
// wait (a button pressed), run once the first's done.
export function oneAtATime(name, fn, { wait = false } = {}) {
  const locks = globalThis.navigator?.locks;
  if (!locks?.request) return fn();
  return wait ? locks.request(name, () => fn()) : locks.request(name, { ifAvailable: true }, (lock) => (lock ? fn() : null));
}

// Linked to the PC: the game page's and Link to my PC's stats' syncs.
export const LINK_LOCK = "a2-link-sync";
export const syncAlone = (fn, opts) => oneAtATime(LINK_LOCK, fn, opts);
