// A course saved to a file, and one brought in from a file - the Course
// tab's Save to a file and Course from a file... (sim/coursefile.mjs says
// what's in the file and why; coursesharebox.js is the other way to send
// one, by a code):
//   saveCourseFile(id, { doc })    the course as a file on this device ->
//                                  what to say (its name, what to do with it)
//   courseFromFile({ doc, has })   a file chosen, checked and kept here as a
//                                  course of its own -> { id, name }, or
//                                  null (nothing chosen, or it wasn't one:
//                                  said in a small box)
// The course is read and saved as the designer does (GET and PUT
// /api/courses/<id>: the PC's server, the phone's and the web version's
// pocket server) - nothing goes online.
// doc: the page the button's on (the controls window's, with the screens
// separate: the file's chosen and anything's said there, not on the
// projector).

import { esc } from "./util.js";
import { makeCourseFile, packCourseFile, courseFileName, readCourseFile, forHere, fileTooBig, infoWords, SAVED_WORDS, HERE_ALREADY } from "./sim/coursefile.mjs";
import { saveWay } from "./sim/gamefile.mjs";
import { iosDevice, openedStandalone } from "./sim/weboffline.mjs";

const nativeApp = () => !!window.Capacitor?.isNativePlatform?.();
// This copy's version, written in the file (the update log's newest).
const gameVersion = () =>
  fetch("/changelog.json")
    .then((r) => r.json())
    .then((j) => String(j?.versions?.[0]?.version ?? "") || null)
    .catch(() => null);

// A small box in the page (as askbox.js's, on the page asked for): text,
// and Yes / No - or OK alone. -> true for Yes.
function box(doc, text, { yes = "OK", no = null } = {}) {
  return new Promise((resolve) => {
    const d = doc.createElement("dialog");
    d.className = "small-dialog ask-box file-box";
    d.innerHTML = `<form method="dialog"><p class="ask-text">${esc(text)}</p><div class="dialog-buttons"><button value="yes" class="primary">${esc(yes)}</button>${no ? `<button value="no">${esc(no)}</button>` : ""}</div></form>`;
    d.addEventListener("close", () => {
      const ok = d.returnValue === "yes";
      d.remove();
      resolve(ok);
    });
    doc.body.appendChild(d);
    d.showModal();
    d.querySelector(`button[value="${no ? "no" : "yes"}"]`).focus();
  });
}

export async function saveCourseFile(id, { doc = document } = {}) {
  const r = await fetch(`/api/courses/${encodeURIComponent(id)}`);
  const course = await r.json().catch(() => null);
  if (!r.ok || !course) throw new Error(course?.error ?? "The course couldn't be read");
  const made = makeCourseFile(course, { game: await gameVersion() });
  const name = courseFileName(made.name);
  const file = new File([await packCourseFile(made)], name, { type: "application/octet-stream" });
  const ios = iosDevice({ userAgent: navigator.userAgent, maxTouchPoints: navigator.maxTouchPoints ?? 0 });
  const way = saveWay({ app: nativeApp(), ios, standalone: openedStandalone(window), canShareFiles: !!navigator.canShare?.({ files: [file] }) });
  if (!way) throw new Error("the phone app can't save a file - share it by its code instead (Share...)");
  if (way === "share") {
    try {
      await navigator.share({ files: [file], title: name });
      return SAVED_WORDS(name);
    } catch (err) {
      if (err?.name === "AbortError") return "Not saved";
      // (Not allowed - the tap too long ago: downloaded instead.)
    }
  }
  const url = URL.createObjectURL(file);
  const a = doc.createElement("a");
  a.href = url;
  a.download = name;
  doc.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 60_000);
  return SAVED_WORDS(name);
}

// The file the player chooses (the device's own file chooser, opened by
// the press that asked): -> the File, or null when they close it.
function chooseFile(doc) {
  return new Promise((resolve) => {
    const input = doc.createElement("input");
    input.type = "file";
    input.hidden = true;
    // (No accept: a phone's chooser greys out a kind of file it doesn't
    // know, and .a2course is one - what's chosen is checked as it's read.)
    const done = (file) => {
      input.remove();
      resolve(file);
    };
    input.addEventListener("change", () => done(input.files?.[0] ?? null));
    input.addEventListener("cancel", () => done(null));
    doc.body.append(input);
    input.click();
  });
}

// has(id): whether a course of that id is here already.
export async function courseFromFile({ doc = document, has = () => false } = {}) {
  const file = await chooseFile(doc);
  if (!file) return null;
  const big = fileTooBig(file.size);
  let read = big ? { ok: false, error: big } : null;
  if (!read) {
    try {
      read = await readCourseFile(await file.arrayBuffer());
    } catch {
      read = { ok: false, error: "That file couldn't be read." };
    }
  }
  if (!read.ok) return box(doc, read.error).then(() => null);
  if (has(read.id) && !(await box(doc, HERE_ALREADY(read.info.name), { yes: "Bring it in again", no: "Leave it" }))) return null;
  const res = await fetch(`/api/courses/${encodeURIComponent(read.id)}`, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify(forHere(read)) }).catch(() => null);
  const saved = await res?.json().catch(() => null);
  if (!res?.ok) return box(doc, `${infoWords(read.info)} couldn't be kept here: ${saved?.error ?? "it couldn't be saved"}`).then(() => null);
  return { id: read.id, name: read.info.name };
}
