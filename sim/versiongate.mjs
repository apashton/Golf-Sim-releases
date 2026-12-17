// Online play and the Tour only on the newest stable (the owner, 10 December
// 2026: "once I've promoted a new stable the tour and online all have to be
// on that version, so users who don't update are told they can't
// participate online unless they update"). Held to it, at once from the
// promotion: A² Golf on Windows and the phone app. Not the web version (it's
// always the stable release's game, from the relay itself) nor A² Golf Beta (never on the
// Tour; online only with other betas, docs/BETA-INSTALL.md).
//
// Each app says which it is and its version - on the relay's connection for
// online play (?app=&v=&apk=) and in each Tour request - and the relay
// (relay/stable.mjs) holds it against the release marked latest: its tag
// for the Windows app, its phone app's label for the phone's. The relay's
// copy is relay/game/versiongate.mjs (node tools/relaygame.mjs). Imports
// nothing.

// The newest of each that didn't say: a copy from before this says
// nothing, and is taken as that version - let in until a newer stable's out.
export const LAST_UNSAID = { pc: "3.0.817", phone: "0.1.76" };
export const APPS = ["pc", "phone", "web", "beta"];

// "3.0.817" vs "3.0.9": by number, part by part; anything after a dash
// ("0.1.76-test") or a "v" before ("v3.0.817") ignored. Null if either
// isn't a version.
export function compareVersions(a, b) {
  const parts = (v) => {
    const m = /^v?(\d+(?:\.\d+)*)/.exec(String(v ?? "").trim());
    return m ? m[1].split(".").map(Number) : null;
  };
  const x = parts(a);
  const y = parts(b);
  if (!x || !y) return null;
  for (let i = 0; i < Math.max(x.length, y.length); i++) {
    const d = (x[i] ?? 0) - (y[i] ?? 0);
    if (d) return Math.sign(d);
  }
  return 0;
}

const versionOf = (v) => (typeof v === "string" && compareVersions(v, "0") !== null ? v.trim().slice(0, 32) : null);

// Who's asking, from what it said ({ app, version | v, apk }), cleaned.
export function whoIs(said = {}) {
  return {
    app: APPS.includes(said?.app) ? said.app : null,
    version: versionOf(said?.version ?? said?.v),
    apk: versionOf(said?.apk),
  };
}

// What an app says, for a page: which it is, its game version (the update
// log's newest) and, on the phone, its own version (pocket/app.json).
export function appSays({ beta = false, pocket = false, web = false, version = null, apk = null } = {}) {
  const app = beta ? "beta" : !pocket ? "pc" : web ? "web" : "phone";
  return { app, ...(versionOf(version) ? { version: versionOf(version) } : {}), ...(app === "phone" && versionOf(apk) ? { apk: versionOf(apk) } : {}) };
}

// As query words for the relay's connection: "&app=pc&v=3.0.818".
export function saysQuery(says = {}) {
  const w = whoIs(says);
  return `${w.app ? `&app=${w.app}` : ""}${w.version ? `&v=${encodeURIComponent(w.version)}` : ""}${w.apk ? `&apk=${encodeURIComponent(w.apk)}` : ""}`;
}

// Why an app can't play online or on the Tour: null when it can. stable:
// { version, apk } - the newest stable release's, either unknown (null)
// letting everyone in (nothing's held when the relay can't tell).
export function outOfDate(said, stable) {
  const w = whoIs(said);
  if (!stable || w.app === "web" || w.app === "beta") return null;
  if (w.app === "phone") {
    const have = w.apk ?? LAST_UNSAID.phone;
    return stable.apk && compareVersions(have, stable.apk) < 0 ? phoneWords(stable.apk) : null;
  }
  // The Windows app - or a copy from before this, which said no app.
  const have = w.version ?? LAST_UNSAID.pc;
  return stable.version && compareVersions(have, stable.version) < 0 ? pcWords(stable.version) : null;
}

export const pcWords = (v) => `A² Golf ${String(v).replace(/^v/, "")} is out: online play and the Tour are on the newest version only. Update to play - Settings, System, Updates: Restart and update (it downloads by itself)`;
export const phoneWords = (v) => `A new phone app (${String(v).replace(/-.*$/, "")}) is out: online play and the Tour are on the newest version only. Install it to play - the Android button on the A² Golf website`;
