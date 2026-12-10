// The Beta's checks list (the owner, 10 December 2026: "the Beta version
// of the game, can show a ticklist of items to do... to remind me to do
// and tick off the requests you have. wouldnt ever tranfer over to the
// stable release"): what the sessions ask the owner to try, written in
// public/betachecks.json as each change goes in (docs/BETA-INSTALL.md),
// shown only in A² Golf Beta (Settings → System → Things to try in the
// Beta), each marked fine or not right with a few words, and the lot sent
// to Claude as a report (a GitHub issue, which the sessions read). The
// marks and notes are kept in the Beta's own settings - its own data
// folder - which A² Golf never reads. An item leaves the file once the
// owner's marked it and a session has read the result. Pure.

// Whether the list is shown: only where the Windows app says it's the
// Beta (its update status, electron/updater.mjs). A² Golf says it isn't;
// the web version and the phone app have no update status at all.
export const showChecks = (updateStatus) => updateStatus?.beta === true;
// What a check can be marked.
export const MARKS = { fine: "Done - fine", wrong: "Not right" };

export const CHECKS_FILE = "/betachecks.json";
// The setting the ticks and notes are kept in (the Beta's own).
export const CHECKS_KEPT = "betaChecks";
const ID = /^[a-z0-9][a-z0-9-]{1,60}$/;
const DAY = /^\d{4}-\d{2}-\d{2}$/;
export const NOTE_MAX = 300;

// The file's checks, as the Beta shows them: each { id, added, ask, from },
// the newest first (one with a bad id, date or ask left out; an id twice,
// the first kept).
export function cleanChecks(json) {
  const list = Array.isArray(json?.checks) ? json.checks : [];
  const seen = new Set();
  const out = [];
  list.forEach((c, i) => {
    if (!c || typeof c !== "object" || !ID.test(c.id ?? "") || seen.has(c.id) || !DAY.test(c.added ?? "") || typeof c.ask !== "string" || !c.ask.trim()) return;
    seen.add(c.id);
    out.push({ id: c.id, added: c.added, ask: c.ask.trim().slice(0, 600), from: typeof c.from === "string" ? c.from.trim().slice(0, 80) : "", i });
  });
  return out.sort((a, b) => (a.added === b.added ? a.i - b.i : a.added < b.added ? 1 : -1)).map(({ i: _i, ...c }) => c);
}

// What's kept: { id: { mark, note, at, sent } } (mark: "fine", "wrong" or
// null), anything else dropped.
export function cleanKept(kept) {
  const out = {};
  if (!kept || typeof kept !== "object" || Array.isArray(kept)) return out;
  for (const [id, k] of Object.entries(kept)) {
    if (!ID.test(id) || !k || typeof k !== "object") continue;
    out[id] = { mark: Object.hasOwn(MARKS, k.mark ?? "") ? k.mark : null, note: typeof k.note === "string" ? k.note.slice(0, NOTE_MAX) : "", at: Number.isFinite(k.at) ? k.at : null, sent: Number.isFinite(k.sent) ? k.sent : null };
  }
  return out;
}

// The list as shown: each check with its mark and note, and how many are
// still to do.
export function checksView(checks, kept) {
  const k = cleanKept(kept);
  const items = checks.map((c) => ({ ...c, mark: k[c.id]?.mark ?? null, note: k[c.id]?.note ?? "", sent: k[c.id]?.sent ?? null }));
  return { items, toDo: items.filter((c) => !c.mark).length };
}

// A mark ("fine", "wrong", or anything else for still to do), or a note,
// changed: what's kept after it.
export function withMark(kept, id, mark, now = Date.now()) {
  const k = cleanKept(kept);
  if (!ID.test(id)) return k;
  return { ...k, [id]: { ...(k[id] ?? { note: "", sent: null }), mark: Object.hasOwn(MARKS, mark ?? "") ? mark : null, at: now } };
}
export function withNote(kept, id, note, now = Date.now()) {
  const k = cleanKept(kept);
  if (!ID.test(id)) return k;
  return { ...k, [id]: { ...(k[id] ?? { mark: null, sent: null }), note: String(note ?? "").trim().slice(0, NOTE_MAX), at: now } };
}
// Sent to Claude: each check with a mark or a note marked as sent then.
export function markSent(kept, view, now = Date.now()) {
  const k = cleanKept(kept);
  for (const c of view.items) if (c.mark || c.note) k[c.id] = { ...(k[c.id] ?? { mark: null, note: "" }), sent: now };
  return k;
}

// The report sent to Claude: what's been tried and what was said, then
// what's still to do. -> the note's text (under the report's 5000).
export function checksReport(view, { version = "" } = {}) {
  const tag = (c) => (c.mark === "fine" ? "fine" : c.mark === "wrong" ? "NOT RIGHT" : "to do");
  const line = (c) => `- [${tag(c)}] ${c.id}${c.from ? ` (${c.from})` : ""}: ${c.ask}${c.note ? `\n  The owner: "${c.note}"` : ""}`;
  const done = view.items.filter((c) => c.mark || c.note);
  const left = view.items.filter((c) => !c.mark && !c.note);
  const wrong = view.items.filter((c) => c.mark === "wrong").length;
  const parts = [`A² Golf Beta${version ? ` ${version}` : ""}: the checks list - ${view.items.length - view.toDo} of ${view.items.length} checked${wrong ? `, ${wrong} not right` : ""}.`];
  if (done.length) parts.push(`Tried, or said something about:\n${done.map(line).join("\n")}`);
  if (left.length) parts.push(`Still to do:\n${left.map((c) => `- [ ] ${c.id}`).join("\n")}`);
  return parts.join("\n\n").slice(0, 4900);
}
