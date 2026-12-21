// A² Golf on the web: its service worker (public/sim/offlineworker.mjs, written by tools/webbuild.mjs). Version web-48.
(() => {
  // public/sim/weboffline.mjs
  var SW_FILE = "sw.js";
  var CACHE_PREFIX = "a2golf-";
  var COURSE_KEPT_MAX = 1024 * 1024;
  var STAMP_HEX = 16;
  var codeFile = (pathname) => /\.(m?js|html|css)$/.test(pathname);
  var keptAsUsed = (pathname, precache = []) => precache.includes(pathname) || !codeFile(pathname);
  var relayCovers = (patterns, pathname) => patterns.some((p) => p.endsWith("/*") ? pathname.startsWith(p.slice(0, -1)) : pathname === p);
  var pocketPath = (pathname) => pathname.startsWith("/api/") || pathname === "/events";
  function pageFor(pathname) {
    if (pathname === "/" || pathname === "") return "/index.html";
    if (/^\/[\w/.-]+\.html$/.test(pathname) && !pathname.includes("..")) return pathname;
    return null;
  }
  function answerFor(req, { origin, relay = [] } = {}) {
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
    if (p === "/") return null;
    return { file: true };
  }
  var keepable = (res) => !!res && res.status === 200 && !res.redirected && (res.type === "basic" || res.type === "default" || res.type == null);
  var TAKE = (windows) => Number.isFinite(windows) && windows <= 1;
  var CHECK_EVERY_MS = 60 * 60 * 1e3;
  function loadedFiles(entries, { origin, relay = [] } = {}) {
    const out = /* @__PURE__ */ new Set();
    for (const e of entries ?? []) {
      const url = e?.name;
      if (!url) continue;
      if (!answerFor({ method: "GET", url, mode: "no-cors" }, { origin, relay })?.file) continue;
      out.add(url);
    }
    return [...out];
  }

  // public/sim/offlineworker.mjs
  function installWorker(sw, build) {
    const { version = null, cache: name, precache = [], essential = [], relay = [], carry = {} } = build ?? {};
    const origin = sw.location?.origin ?? new URL(sw.registration?.scope ?? "http://localhost/").origin;
    const open = () => sw.caches.open(name);
    const abs = (p) => new URL(p, origin).href;
    const ownRequest = (p) => new sw.Request(abs(p), { cache: "no-cache", credentials: "same-origin" });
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
        })
      );
      const lost = missing.filter((p) => essential.includes(p));
      if (lost.length) throw new Error(`The web version's ${lost.join(", ")} couldn't be fetched: the version before is kept`);
      return missing;
    }
    async function stampOf(res) {
      const digest = await sw.crypto.subtle.digest("SHA-256", await res.arrayBuffer());
      return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, STAMP_HEX);
    }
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
          if (!carry[path] || await cache.match(url)) continue;
          try {
            const res = await before.match(url);
            if (!res || await stampOf(res.clone()) !== carry[path]) continue;
            await cache.put(url, res);
            n++;
          } catch {
          }
        }
      }
      return n;
    }
    async function activate() {
      const names = await sw.caches.keys();
      const old = names.filter((n) => n.startsWith(CACHE_PREFIX) && n !== name);
      await carryOver(old).catch(() => 0);
      await Promise.all(old.map((n) => sw.caches.delete(n)));
      if (!old.length && sw.clients?.claim) await sw.clients.claim();
    }
    async function page(request, path) {
      const cache = await open();
      const hit = await cache.match(abs(path));
      if (hit) return hit;
      const res = await sw.fetch(request);
      if (keepable(res) && new URL(request.url).pathname === path && precache.includes(path)) await cache.put(abs(path), res.clone()).catch(() => {
      });
      return res;
    }
    async function file(request) {
      const cache = await open();
      const hit = await cache.match(request);
      if (hit) return hit;
      const res = await sw.fetch(request);
      if (keepable(res) && keptAsUsed(new URL(request.url).pathname, precache)) await cache.put(request, res.clone()).catch(() => {
      });
      return res;
    }
    async function message(data, reply) {
      if (!data || typeof data !== "object") return;
      if (data.a2golf === "state") {
        const cache = await open();
        let missing = 0;
        for (const p of precache) if (!await cache.match(abs(p))) missing++;
        reply({ version, cache: name, files: precache.length, missing });
      } else if (data.a2golf === "take") {
        const windows = await sw.clients.matchAll({ type: "window", includeUncontrolled: true });
        const ok = TAKE(windows.length);
        if (ok) await sw.skipWaiting();
        reply({ took: ok, windows: windows.length });
      } else if (data.a2golf === "keep") {
        const urls = loadedFiles(
          (data.urls ?? []).map((u) => ({ name: u })),
          { origin, relay }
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
      const reply = (m) => port ? port.postMessage(m) : e.source?.postMessage?.(m);
      const done = message(e.data, reply).catch((err) => reply({ error: String(err?.message ?? err) }));
      e.waitUntil?.(done);
    });
    return { install, activate, page, file, message, carryOver };
  }

  // sw.js
  installWorker(self, { "version": "web-48", "cache": "a2golf-web-48-5111365c35", "precache": ["/apple-touch-icon.png", "/bakeworker.js", "/bartabs.css", "/bay.js", "/buildworker.js", "/changelog.json", "/clubcolors.js", "/coursefinder.css", "/designer.css", "/designer.html", "/details.js", "/diagnose.mjs", "/diagnostics.css", "/diagnostics.html", "/diagnostics.js", "/domwrite.js", "/drivepermit.js", "/earlyscreens.js", "/errorreport.js", "/finishstandings.js", "/fps.css", "/game.app.js", "/game.chunk-2ZKHVLWG.js", "/game.chunk-4W74JCH4.js", "/game.chunk-5ZN746QF.js", "/game.chunk-7TG3BGCM.js", "/game.chunk-7ZQ6ASAS.js", "/game.chunk-IQWG7QQ2.js", "/game.chunk-ITELSF32.js", "/game.chunk-LOHF67QN.js", "/game.chunk-O3NVPUQX.js", "/game.chunk-OJUBTUEF.js", "/game.chunk-OMVT7ZAL.js", "/game.chunk-PCCIKWRU.js", "/game.chunk-RTCTQ7QP.js", "/game.chunk-TSOFZYDU.js", "/game.chunk-TXLGHSRE.js", "/game.chunk-UMSLYUSR.js", "/game.chunk-VKJ6VZR3.js", "/game.chunk-VTY2WQXR.js", "/game.chunk-X5TZQDMQ.js", "/game.chunk-YBDFVPLN.js", "/game.chunk-YOMZBNIE.js", "/game.designer.js", "/game.html", "/game.loadingpic.js", "/greenread.css", "/home.css", "/icon-192.png", "/icon-512.png", "/index.html", "/loadguard.js", "/loading.css", "/loadingshots/chipping.jpg", "/loadingshots/course-fairway.jpg", "/loadingshots/course-tee.jpg", "/loadingshots/pong.jpg", "/loadingshots/putting.jpg", "/loadingshots/range.jpg", "/manifest.webmanifest", "/menu.css", "/messages.js", "/net/devicelink.mjs", "/net/ladderclient.mjs", "/omni.html", "/omni.js", "/omnilink.js", "/omnipage.js", "/phonehome.css", "/phoneplay.css", "/pocket/app.json", "/pocket/courses/golf-sim-links.json", "/pocket/courses/hillside-park.json", "/pocket/courses/index.json", "/pocket/courses/links-by-the-sea.json", "/pocket/courses/nine-oaks-mountain.json", "/pocket/courses/nine-oaks.json", "/pocket/courses/sea-links.json", "/pocket/flyovers/index.json", "/pocket/link.html", "/pocket/link.js", "/pocket/offline.js", "/pocket/phone.html", "/pocket/phone.js", "/pocket/pocket.css", "/pocket/pocketstore.mjs", "/pocket/sounds.json", "/pocket/start.js", "/reviewworker.js", "/roundcard.js", "/scenes/broadcast.json", "/scenes/index.json", "/shotscreen.css", "/shotvideo.js", "/sim/architect.mjs", "/sim/blebridge.mjs", "/sim/bridges.mjs", "/sim/brooks.mjs", "/sim/carryadjust.mjs", "/sim/causeway.mjs", "/sim/celebration.mjs", "/sim/challenges.mjs", "/sim/chipping.mjs", "/sim/clips.mjs", "/sim/clubs.mjs", "/sim/country.mjs", "/sim/course.mjs", "/sim/crossbunkers.mjs", "/sim/cup.mjs", "/sim/devicelink.mjs", "/sim/drivefiles.mjs", "/sim/drivesync.mjs", "/sim/fingers.mjs", "/sim/finishstandings.mjs", "/sim/flight.mjs", "/sim/fortnight.mjs", "/sim/gametext.mjs", "/sim/golfers.mjs", "/sim/golfpong.mjs", "/sim/google.mjs", "/sim/greenshape.mjs", "/sim/handicap.mjs", "/sim/hazardshapes.mjs", "/sim/idlework.mjs", "/sim/insights.mjs", "/sim/keeping.mjs", "/sim/keptstore.mjs", "/sim/keywords.mjs", "/sim/lidartrees.mjs", "/sim/linksburn.mjs", "/sim/linksopen.mjs", "/sim/madeshot.mjs", "/sim/madeuphcp.mjs", "/sim/madewoods.mjs", "/sim/maker.mjs", "/sim/mathutil.mjs", "/sim/modswing.mjs", "/sim/mouseswing.mjs", "/sim/netgame.mjs", "/sim/netmatch.mjs", "/sim/netpath.mjs", "/sim/netreact.mjs", "/sim/netrules.mjs", "/sim/netseason.mjs", "/sim/paths.mjs", "/sim/phonesync.mjs", "/sim/players.mjs", "/sim/power.mjs", "/sim/practiceplan.mjs", "/sim/profiles.mjs", "/sim/puttguide.mjs", "/sim/putting.mjs", "/sim/qrcode.mjs", "/sim/roundcard.mjs", "/sim/roundstats.mjs", "/sim/season.mjs", "/sim/shotnotes.mjs", "/sim/shotrepeat.mjs", "/sim/shotsetup.mjs", "/sim/shotsource.mjs", "/sim/shotstats.mjs", "/sim/skills.mjs", "/sim/spelling.mjs", "/sim/statdays.mjs", "/sim/statsdrive.mjs", "/sim/statsreport.mjs", "/sim/statsreport/ask.mjs", "/sim/statsreport/carry.mjs", "/sim/statsreport/log.mjs", "/sim/statsreport/report.mjs", "/sim/statsweb.mjs", "/sim/strokesgained.mjs", "/sim/swinglevels.mjs", "/sim/teams.mjs", "/sim/teelane.mjs", "/sim/tees.mjs", "/sim/teesets.mjs", "/sim/terrain.mjs", "/sim/thisshot.mjs", "/sim/tidy.mjs", "/sim/treeshapes.mjs", "/sim/trends.mjs", "/sim/walks.mjs", "/sim/walls.mjs", "/sim/wastearea.mjs", "/sim/webapp.mjs", "/sim/weboffline.mjs", "/sim/woods.mjs", "/sim/wrongclub.mjs", "/spelling.js", "/stats.css", "/stats.js", "/statsgoogle.js", "/statslink.js", "/statsview.js", "/statsweb.html", "/statsweb/page.mjs", "/statsweb/start.js", "/statsweb/statsweb.css", "/strip.css", "/style.css", "/tapewriteworker.js", "/textures/bark-birch.png", "/textures/bark-furrowed.png", "/textures/bark-plane.png", "/textures/bark-plates.png", "/textures/built-asphalt.png", "/textures/built-brick.png", "/textures/built-concrete.png", "/textures/built-gravel.png", "/textures/built-wood.png", "/textures/grass.png", "/textures/sand-raked.png", "/textures/sand-walked.png", "/textures/sand.png", "/theme.css", "/tour.css", "/uistyle.css", "/upright.css", "/util.js"], "essential": ["/index.html", "/manifest.webmanifest", "/icon-192.png", "/apple-touch-icon.png", "/pocket/offline.js", "/pocket/start.js", "/errorreport.js", "/loadguard.js", "/earlyscreens.js", "/style.css", "/menu.css", "/greenread.css", "/fps.css", "/coursefinder.css", "/tour.css", "/home.css", "/theme.css", "/bartabs.css", "/uistyle.css", "/strip.css", "/phoneplay.css", "/upright.css", "/phonehome.css", "/loading.css", "/diagnostics.html", "/game.loadingpic.js", "/game.app.js"], "relay": ["/ws", "/ko", "/usage", "/open", "/me", "/board", "/join/*", "/g", "/l/*", "/s/*", "/p/*", "/ladder", "/ladder/*", "/season", "/season/*", "/link", "/link/*", "/shelf", "/shelf/*", "/c/*", "/tour", "/tour/*"], "carry": { "/pocket/courses/arrowmill-park.json": "be012ca7f4e125c2", "/pocket/courses/auld-grey-links.json": "64030fd08d0c7c3b", "/pocket/courses/saltpine-links.json": "bba40bf59430aecd", "/pocket/courses/watling-pines.json": "e07d5922c7b33d6f", "/soundpack/applause/Breviceps-462362.ogg": "23f57c4c7669c333", "/soundpack/applause/ShangusBurger-763811.ogg": "d881609afd845667", "/soundpack/applause/craigsmith-479967-1.ogg": "ccd78249102cdc5e", "/soundpack/applause/craigsmith-479967-2.ogg": "f50e2c3048e4ec5e", "/soundpack/applause/misjoc-400590.ogg": "a5a0a8bbc54d602a", "/soundpack/birds/D4XX-607224.ogg": "31a181d99ba73921", "/soundpack/birds/D4XX-607242.ogg": "d04047c5ddc13528", "/soundpack/birds/D4XX-607243.ogg": "8988182098c41604", "/soundpack/birds/Joker313-683395.ogg": "5a928d20aacfc00f", "/soundpack/birds/Joker313-683398.ogg": "751e74e4eb3c39f8", "/soundpack/birds/Joker313-683399.ogg": "b0280f712da274bf", "/soundpack/birds/Joker313-683401.ogg": "9d5c10e9b323ccff", "/soundpack/birds/Joker313-683402.ogg": "fe79de780dc2f09f", "/soundpack/birds/LilMati-519103.ogg": "572c491740dc6dea", "/soundpack/birds/LilMati-519105.ogg": "1d6051483075718c", "/soundpack/birds/LilMati-519106.ogg": "c13b6adc40bd3aa5", "/soundpack/birds/isbeorn-429156.ogg": "af25e5355dfb4eaa", "/soundpack/birds/qubodup-813115.ogg": "5904e7166c56d31b", "/soundpack/cart/magiaz-394026-loop.ogg": "936ab3db2c412249", "/soundpack/cart-motor/freesound_community-90022-loop.ogg": "eb0ed05a933a04d7", "/soundpack/cart-rattle/freesound_community-24355-rattle01.ogg": "8ae546d434c463f1", "/soundpack/cart-rattle/freesound_community-24355-rattle02.ogg": "abf073811c259e69", "/soundpack/cart-rattle/freesound_community-24355-rattle03.ogg": "bd7a0c9082518f76", "/soundpack/cart-rattle/freesound_community-24355-rattle04.ogg": "76cbc65f150940d6", "/soundpack/cart-rattle/freesound_community-24355-rattle05.ogg": "7cfbe07701412959", "/soundpack/cart-rattle/freesound_community-24355-rattle06.ogg": "a4d09d0913d93681", "/soundpack/cart-rattle/freesound_community-24355-rattle07.ogg": "68ef31738a4017ad", "/soundpack/cart-rattle/freesound_community-24355-rattle08.ogg": "e5d076a7959b6761", "/soundpack/cart-rattle/freesound_community-24355-rattle09.ogg": "7ab52958ce2e8bf0", "/soundpack/cart-rattle/freesound_community-24355-rattle10.ogg": "af1ddccb666e74dd", "/soundpack/crowd/ShangusBurger-763815.ogg": "982f6569a687a30f", "/soundpack/crowd/ShangusBurger-763830.ogg": "1c2b150166cc1980", "/soundpack/crowd/craigsmith-486219.ogg": "11e24fec46791069", "/soundpack/crowd/craigsmith-675102-1.ogg": "72425febac19eff3", "/soundpack/crowd/craigsmith-675102-2.ogg": "571b32523aa0b3b5", "/soundpack/cup/inbeeld-21878-cup.ogg": "1dd9609ff8d08728", "/soundpack/cup/pfranzen-512505-cup.ogg": "94e01be348714fd8", "/soundpack/ducks/DigPro120-558858.ogg": "69c1a78f706b412c", "/soundpack/ducks/calodas-188375-1.ogg": "35d0b45ed1b8d5b8", "/soundpack/ducks/calodas-188375-2.ogg": "2cf2c46f43c00742", "/soundpack/ducks/calodas-188375-3.ogg": "b07d7241a503fc80", "/soundpack/ducks/calodas-188376-1.ogg": "0ac38b0b398a44a0", "/soundpack/ducks/calodas-188376-2.ogg": "567cf2e9b3d667ad", "/soundpack/land-grass/yukon456-618195.ogg": "1d9eef57d3ed71f3", "/soundpack/land-grass/yukon456-618196.ogg": "f61db66016d03a16", "/soundpack/land-grass/yukon456-618197.ogg": "24bd6dbffda4ca86", "/soundpack/land-grass/yukon456-618200.ogg": "e6aa948334c3a5ec", "/soundpack/land-grass/yukon456-618201.ogg": "375fd320aff82b1e", "/soundpack/land-grass/yukon456-618202.ogg": "393b5aca8e01bb77", "/soundpack/land-green/yukon456-618195.ogg": "562cc2c28f1c5a9e", "/soundpack/land-green/yukon456-618196.ogg": "484c15103b7b06fc", "/soundpack/land-green/yukon456-618197.ogg": "88814f7a154b0e0a", "/soundpack/land-green/yukon456-618200.ogg": "3a9f8a80e8357ee7", "/soundpack/land-green/yukon456-618201.ogg": "892582786857b03a", "/soundpack/land-green/yukon456-618202.ogg": "ac96ad39c314513b", "/soundpack/outdoor/brunoboselli-458113.ogg": "9324ba409827a3e4", "/soundpack/outdoor/nickmaysoundmusic-523374.ogg": "298adbafb37eefe7", "/soundpack/rain/EduFigueres-688896.ogg": "439977992c8e5b49", "/soundpack/rain/SamsterBirdies-584272.ogg": "176fb6d132484cb9", "/soundpack/rain/felixblume-673264.ogg": "4a758d38db63fdb2", "/soundpack/roar/ShangusBurger-763829.ogg": "4e04a02e72d9cdd4", "/soundpack/roar/craigsmith-486199.ogg": "3a47e4dfeebb4422", "/soundpack/roar/kyles-455659.ogg": "6a4be2185131388e", "/soundpack/splash/14FPanska_Nemec_Petr-420227.ogg": "8580713ab1e67f4a", "/soundpack/splash/alegemaate-364700.ogg": "f4968f67e0fb78fd", "/soundpack/splash/dslrguide-321490.ogg": "e874c2da30895694", "/soundpack/splash/jc144940-178732.ogg": "218c8c215888bb3a", "/soundpack/splash/nilbul-404829.ogg": "f6cb55af9a9191e8", "/soundpack/stream/BurghRecords-446019.ogg": "b62664854b309c6a", "/soundpack/stream/Yuval-197023.ogg": "50d8dc2b6d34b169", "/soundpack/strike-driver/yukon456-618214.ogg": "d99e555e56920150", "/soundpack/strike-driver/yukon456-618220.ogg": "9bdc2462295684ce", "/soundpack/strike-driver/yukon456-618246.ogg": "ed100ac7c978ec4c", "/soundpack/strike-driver/yukon456-618269.ogg": "2c0840070237acdd", "/soundpack/strike-driver/yukon456-618270.ogg": "4a03986b79ef303d", "/soundpack/strike-driver/yukon456-618280.ogg": "dd7170b185e70e02", "/soundpack/strike-driver/zolopher-75203.ogg": "24950028bae42339", "/soundpack/strike-driver/zolopher-75204.ogg": "196ffcb16125077e", "/soundpack/strike-driver/zolopher-75207.ogg": "f21f370c75c4ebd4", "/soundpack/strike-driver/zolopher-75208.ogg": "ae6ad1d543582766", "/soundpack/strike-driver/zolopher-75212.ogg": "45684748b3d47a14", "/soundpack/strike-iron/yukon456-618207.ogg": "b1c5917900be4f0e", "/soundpack/strike-iron/yukon456-618232.ogg": "624385b4b12e3fca", "/soundpack/strike-iron/yukon456-618233.ogg": "cedaa2dde1eefb59", "/soundpack/strike-iron/yukon456-618247.ogg": "13ae2d65e8a90516", "/soundpack/strike-iron/yukon456-618252.ogg": "df3d6bf82bfca6d0", "/soundpack/strike-iron/yukon456-618261.ogg": "cd1ebb7484890392", "/soundpack/strike-iron/yukon456-618267.ogg": "47e7793fa31bfc53", "/soundpack/strike-iron/yukon456-618275.ogg": "176fe6aedf776d9b", "/soundpack/strike-iron/zolopher-75205.ogg": "8f08d3643fc22c52", "/soundpack/strike-iron/zolopher-75210.ogg": "d2fb6f082b522acd", "/soundpack/strike-iron/zolopher-75218.ogg": "707bbe0eb9774bb9", "/soundpack/strike-putter/inbeeld-21878-putt.ogg": "a71cb7ff16fdf7c6", "/soundpack/strike-putter/lmbubec-119451.ogg": "e5c003fe4a1159bb", "/soundpack/strike-putter/mr101986-94720.ogg": "a7e0a05d6924591b", "/soundpack/strike-putter/pfranzen-512505-putt.ogg": "2facad00d0c1bbfe", "/soundpack/strike-wedge/yukon456-618212.ogg": "7cc3bcee180f30fa", "/soundpack/strike-wedge/yukon456-618217.ogg": "cf7e1a45f19e9668", "/soundpack/strike-wedge/yukon456-618218.ogg": "ba1157d06eebc944", "/soundpack/strike-wedge/yukon456-618223.ogg": "c81a314e8cea8833", "/soundpack/strike-wedge/yukon456-618227.ogg": "6e631c831b5ffa8a", "/soundpack/strike-wedge/yukon456-618231.ogg": "65f81b4e6eb9300c", "/soundpack/strike-wedge/yukon456-618253.ogg": "a5fa6a0b39eb4d87", "/soundpack/strike-wedge/yukon456-618259.ogg": "afef9c82910b75fd", "/soundpack/strike-wedge/yukon456-618260.ogg": "8711cbe183883525", "/soundpack/strike-wedge/yukon456-618272.ogg": "0a9558509d7f6782", "/soundpack/strike-wedge/yukon456-618276.ogg": "80d5fa4766840bd3", "/soundpack/swans/TRP-572743-1.ogg": "6f5afe5149fac620", "/soundpack/swans/TRP-572743-2.ogg": "0350efc309241eae", "/soundpack/swans/TRP-572743-3.ogg": "040ac681e3d3b18b", "/soundpack/swans/TheKingOfGeeks360-861149-1.ogg": "a54255e7c85eb48b", "/soundpack/swans/TheKingOfGeeks360-861149-2.ogg": "b8e9066348a09973", "/soundpack/tree-leaves/Eleisha01-687369.ogg": "ad199c9c53b58d44", "/soundpack/tree-leaves/Fupicat-538152.ogg": "89c206dfe6c3b2b6", "/soundpack/tree-leaves/Montacue-178615.ogg": "cb4beefd9cb1dd4f", "/soundpack/tree-leaves/NathanaelBray-650972.ogg": "184d338025904e45", "/soundpack/tree-leaves/falcospizaetus-489940.ogg": "97d565bcc5c54bd3", "/soundpack/tree-wood/Dakenber-845997.ogg": "b497c183ad4bb083", "/soundpack/tree-wood/Profispiesser-550918-1.ogg": "029582109e68af29", "/soundpack/tree-wood/Profispiesser-550918-2.ogg": "8745843a5818f283", "/soundpack/tree-wood/Profispiesser-550918-3.ogg": "74cf1ea9e6040f46", "/soundpack/tree-wood/Profispiesser-550918-4.ogg": "8bc5579b2f7e3040", "/soundpack/tree-wood/Teaganbear-672573.ogg": "454bc90ddcb69bc4", "/soundpack/water/Alex_hears_things-352356.ogg": "6a3423ab1e1f0645", "/soundpack/water/ceich93-318064.ogg": "9ce45d098dcd796b", "/soundpack/water/laughatlantic-528067.ogg": "93ea1932d043d79c", "/soundpack/wind/bdvictor-240914.ogg": "0d5dc09419a729ba", "/soundpack/wind/ciccarelli-135870.ogg": "58b1457a13121a35", "/soundpack/wind/dhallcomposer-697217.ogg": "e6500940fa9ec037" } });
})();
