// The web version's service worker (sim/weboffline.mjs says what it does
// and why): installWorker(sw, build) wires it to the worker's own scope -
// `sw` is the worker's `self` (its caches, clients, fetch, registration),
// passed in so the tests can run it against one of their own. The build
// (tools/webbuild.mjs) writes sw.js as this, inlined, and the call:
//   installWorker(self, { version, cache, precache, essential, relay, carry })
// version: the build's (pocket/app.json's); cache: its cache's name
// (cacheName: the version and a stamp of what's in it); precache: the
// files fetched as it installs; essential: those it can't do without;
// relay: the relay's own addresses (never touched); carry: { address:
// stamp } - the files kept as they're first used (the sounds, the real
// courses), each as this version has it, so what the version before kept
// is taken on where it's the same.

import { answerFor, keepable, keptAsUsed, loadedFiles, CACHE_PREFIX, STAMP_HEX, TAKE } from "./weboffline.mjs";

export function installWorker(sw, build) {
  const { version = null, cache: name, precache = [], essential = [], relay = [], carry = {} } = build ?? {};
  const origin = sw.location?.origin ?? new URL(sw.registration?.scope ?? "http://localhost/").origin;
  const open = () => sw.caches.open(name);
  const abs = (p) => new URL(p, origin).href;
  const ownRequest = (p) => new sw.Request(abs(p), { cache: "no-cache", credentials: "same-origin" });

  // Installing: each file fetched afresh (not the browser's older copy of a
  // file of the same name) and kept; one that can't be had is left to be
  // kept when it's asked for - unless the first page or its code can't be.
  async function install() {
    const cache = await open();
    const missing = [];
    await Promise.all(
      precache.map(async (p) => {
        try {
          const res = await sw.fetch(ownRequest(p));
          if (!keepable(res)) throw new Error(`${res?.status}`);
          await cache.put(abs(p), res);
        } catch {
          missing.push(p);
        }
      }),
    );
    const lost = missing.filter((p) => essential.includes(p));
    if (lost.length) throw new Error(`The web version's ${lost.join(", ")} couldn't be fetched: the version before is kept`);
    return missing;
  }

  // A kept file's stamp (its SHA-256's first STAMP_HEX hex).
  async function stampOf(res) {
    const digest = await sw.crypto.subtle.digest("SHA-256", await res.arrayBuffer());
    return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, STAMP_HEX);
  }

  // What the versions before kept as it was used (the sounds, a real
  // course played) taken on into this one's cache - each only if it's this
  // version's file to the byte (carry's stamp), so nothing's older than the
  // version; the rest's fetched again when it's next asked for. -> how
  // many taken on.
  async function carryOver(old) {
    const cache = await open();
    let n = 0;
    for (const from of old) {
      const before = await sw.caches.open(from);
      for (const req of await before.keys()) {
        const url = req?.url ?? String(req);
        let path;
        try {
          path = new URL(url).pathname;
        } catch {
          continue;
        }
        if (!carry[path] || (await cache.match(url))) continue;
        try {
          const res = await before.match(url);
          if (!res || (await stampOf(res.clone())) !== carry[path]) continue;
          await cache.put(url, res);
          n++;
        } catch {
          // (Not taken on: fetched again when it's asked for.)
        }
      }
    }
    return n;
  }

  // Taking over (every tab of the version before closed, or a page's
  // opening that asked): what the older versions kept as it was used taken
  // on where it's the same, then their caches gone. The very first version
  // takes the page that installed it (no older one under it), so what it
  // fetches from here on is kept.
  async function activate() {
    const names = await sw.caches.keys();
    const old = names.filter((n) => n.startsWith(CACHE_PREFIX) && n !== name);
    await carryOver(old).catch(() => 0);
    await Promise.all(old.map((n) => sw.caches.delete(n)));
    if (!old.length && sw.clients?.claim) await sw.clients.claim();
  }

  // A page, from the version's cache - the network if it isn't kept (and
  // kept then, if there's room: the page's had either way).
  async function page(request, path) {
    const cache = await open();
    const hit = await cache.match(abs(path));
    if (hit) return hit;
    const res = await sw.fetch(request);
    if (keepable(res) && new URL(request.url).pathname === path && precache.includes(path)) await cache.put(abs(path), res.clone()).catch(() => {});
    return res;
  }

  // A file of the game's: from the version's cache, or fetched - and kept
  // if it's the version's own or isn't code (keptAsUsed: a module fetched
  // now is whatever version the site has, never kept as this one's).
  async function file(request) {
    const cache = await open();
    const hit = await cache.match(request);
    if (hit) return hit;
    const res = await sw.fetch(request);
    if (keepable(res) && keptAsUsed(new URL(request.url).pathname, precache)) await cache.put(request, res.clone()).catch(() => {});
    return res;
  }

  // What the page asks: the version and how much of it's kept; take over
  // now (a page's opening, if it's the only one); keep what it loaded
  // before there was a worker.
  async function message(data, reply) {
    if (!data || typeof data !== "object") return;
    if (data.a2golf === "state") {
      const cache = await open();
      let missing = 0;
      for (const p of precache) if (!(await cache.match(abs(p)))) missing++;
      reply({ version, cache: name, files: precache.length, missing });
    } else if (data.a2golf === "take") {
      const windows = await sw.clients.matchAll({ type: "window", includeUncontrolled: true });
      const ok = TAKE(windows.length);
      if (ok) await sw.skipWaiting();
      reply({ took: ok, windows: windows.length });
    } else if (data.a2golf === "keep") {
      const urls = loadedFiles(
        (data.urls ?? []).map((u) => ({ name: u })),
        { origin, relay },
      ).filter((u) => keptAsUsed(new URL(u).pathname, precache));
      const cache = await open();
      let kept = 0;
      for (const url of urls) {
        if (await cache.match(url)) continue;
        try {
          const res = await sw.fetch(url, { credentials: "same-origin" });
          if (keepable(res)) {
            await cache.put(url, res);
            kept++;
          }
        } catch {
          // (Kept when it's next asked for.)
        }
      }
      reply({ kept });
    }
  }

  sw.addEventListener("install", (e) => e.waitUntil(install()));
  sw.addEventListener("activate", (e) => e.waitUntil(activate()));
  sw.addEventListener("fetch", (e) => {
    const r = e.request;
    const how = answerFor({ method: r.method, url: r.url, mode: r.mode, range: !!r.headers?.get?.("range") }, { origin, relay });
    if (!how) return;
    e.respondWith(how.page ? page(r, how.page) : file(r));
  });
  sw.addEventListener("message", (e) => {
    const port = e.ports?.[0];
    const reply = (m) => (port ? port.postMessage(m) : e.source?.postMessage?.(m));
    const done = message(e.data, reply).catch((err) => reply({ error: String(err?.message ?? err) }));
    e.waitUntil?.(done);
  });
  return { install, activate, page, file, message, carryOver };
}
