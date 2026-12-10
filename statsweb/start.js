// The stats page on the web (statsweb.html, made from My stats' own page)
// starts with this, before anything else: there's no A² Golf server behind
// it, so the page's requests to /api/... are answered in the page
// (statsweb/page.mjs, from the player's own Google Drive: sim/statsweb.mjs)
// instead of going over the network. My stats' own code (stats.js,
// statsview.js) runs as it is.
(function () {
  if (window.statsWeb) return;
  const realFetch = window.fetch.bind(window);
  // A request for the server: same place, /api/...
  function forPage(url) {
    try {
      const u = new URL(url, location.href);
      return u.origin === location.origin && u.pathname.startsWith("/api/") ? u : null;
    } catch {
      return null;
    }
  }
  const ready = import(new URL("page.mjs", document.currentScript.src).href).then((m) => m.start());
  window.statsWeb = { ready };
  ready.catch((err) => console.error("The stats page didn't start:", err));

  window.fetch = function (input, init) {
    const raw = typeof input === "string" || input instanceof URL ? String(input) : input?.url;
    const url = forPage(raw);
    if (!url) return realFetch(input, init);
    const method = String(init?.method ?? (input instanceof Request ? input.method : "GET")).toUpperCase();
    return ready.then((p) => p.answer(method, url));
  };
  // Nothing goes to a server from here.
  if (navigator.sendBeacon) {
    const realBeacon = navigator.sendBeacon.bind(navigator);
    navigator.sendBeacon = (url, data) => (forPage(url) ? true : realBeacon(url, data));
  }
})();
