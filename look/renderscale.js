// The picture's size: the safety valve's last two steps, on any setting
// (look/safety.js) draw the 3D picture at 85%, then 70%, of its pixels and
// let the browser stretch it to fill the window - the biggest saving there
// is, and the least visible. Only the 3D canvas changes: the words, the
// numbers and the hole map are the page's own, over the top, and stay
// sharp. The shares and the sums are in sim/safetyvalve.mjs.
//
// A step only says what size it wants. The renderer takes it up at the
// start of the next frame, before it draws (applyPictureScale, from the
// main loop): resizing a canvas clears it, and resizing one just drawn
// would show - and record - a blank frame. The valve only steps between
// shots, so the change never comes mid-swing or mid-flight.
//
// Every size goes through here: the screen's own pixel ratio (setBase, at
// the start and on every resize, as a window moves to a screen of another
// scale) times the share. A resize keeps the share (three.js's setSize
// uses the pixel ratio already set), so it can't undo a step.
//
// On Medium the picture is also drawn bigger than the screen - up to half
// as big again, never past 4K's pixels (sim/ultra.mjs supersample) - and
// shrunk to fit: smooth edges on leaves, poles and far fairways. It's the
// first thing the valve sheds. While recording, only as much bigger as the
// recording can use (recordingSupersample). While the camera flies, not
// recording, it's eased (sim/ultra.mjs FLY): the screen effects draw into
// a second, smaller set of buffers kept beside the full ones (look/
// effects.js) - nothing resized, so no hitch either way.

import { registerStep } from "./safety.js";
import { AT_MEDIUM } from "./quality.js";
import { PICTURE_STEPS, pictureScale } from "../sim/safetyvalve.mjs";
import { supersample, recordingSupersample, pictureRatio, FLY } from "../sim/ultra.mjs";

let renderer = null;
let base = 1;
// The share the steps want, and the share the renderer is drawing at.
let wanted = 1;
let drawn = 1;
// Medium's supersampling (sim/ultra.mjs supersample): how much bigger for
// this window, whether the valve has shed it, and what's drawn now.
let size = null;
let superShed = false;
// (Eased first, to SUPER.eased: the valve's step before it's shed.)
let superEased = false;
let superDrawn = 1;
// Recording (videorec.js): the recording's size ({ width, height }
// pixels), or null. While it's made the picture's drawn only as much
// bigger as the recording can use - with the encoder on, supersampling is
// the dearest step (it once stalled the card), and the recording guard
// (fps.js) sheds it first if the picture can't keep up.
let recording = null;
// (None in the phone app: its picture's a budget of pixels, sim/
// phonepicture.mjs.)
let superAllowed = true;
const superWanted = () => (AT_MEDIUM && superAllowed && !superShed && size ? (recording ? recordingSupersample({ ...size, ratio: base, rec: recording, eased: superEased }) : supersample({ ...size, ratio: base, eased: superEased })) : 1);
// Upscaled on Medium (look/effects.js, the Fewer pixels switch), the
// screen effects - the upscale, bloom, glow - drawn at the screen's size,
// not supersampled: the 3D picture keeps its size (drawn bigger than the
// rest by superDrawn: canvasExtra), the rest a third of the pixels each
// way less (the owner's choice, 17 December 2026: about 3 ms a frame on a
// GTX 1070, edges a little less smooth).
let postScreen = false;
const canvasSuper = () => (postScreen ? 1 : superDrawn);
const ratioNow = () => pictureRatio(base, drawn, canvasSuper());
let ratioSet = 0;
const setRatio = () => {
  ratioSet = ratioNow();
  renderer.setPixelRatio(ratioSet);
};

// The renderer, its full-size pixel ratio and the window's size (CSS
// pixels: { width, height }, for the supersampling); supersampling false:
// never drawn bigger than that.
export function usePictureRenderer(r, ratio, win = null, { supersampling = true } = {}) {
  renderer = r;
  superAllowed = supersampling;
  base = ratio;
  size = win;
  drawn = wanted;
  superDrawn = superWanted();
  setRatio();
}

// The screen's full-size pixel ratio and the window's size, again (a
// resize): the share kept, the supersampling worked out for the new size.
export function setPictureBase(ratio, win = size) {
  if (!renderer) return;
  const sized = win && (!size || win.width !== size.width || win.height !== size.height);
  if (ratio === base && !sized) return;
  base = ratio;
  size = win;
  superDrawn = superWanted();
  setRatio();
}

// Before a frame is drawn: the size the steps want, if it's changed.
// Returns true when the picture was resized (for the long frames).
export function applyPictureScale() {
  const sup = superWanted();
  if (!renderer) return false;
  drawn = wanted;
  superDrawn = sup;
  if (ratioNow() === ratioSet) return false;
  setRatio();
  return true;
}

// The share the picture is drawn at (1 full size), and the full-size ratio.
export function pictureShare() {
  return drawn;
}
export function pictureBase() {
  return base;
}
// How much bigger it's drawn (1: no supersampling).
export function pictureSuper() {
  return superDrawn;
}
// How much bigger the canvas is (the screen effects' size): pictureSuper,
// or 1 with them at the screen's size; and the 3D picture against it.
export { canvasSuper };
// (Against the canvas as it is now: a change waits for the next frame.)
export function canvasExtra() {
  return ratioSet > 0 ? Math.max(1, pictureRatio(base, drawn, superDrawn) / ratioSet) : 1;
}
// The screen effects at the screen's size or not (look/effects.js, as
// upscaling comes and goes): taken up before the next frame's drawn
// (applyPictureScale).
export function setPostAtScreen(on) {
  postScreen = AT_MEDIUM && !!on;
}

// The camera flying (sim/ultra.mjs flyEase, from app.js each frame, before
// the drawing): the picture eased, where there's supersampling to ease.
let flying = false;
export function setPictureFlying(on) {
  flying = !!on;
}
// The share of the picture's pixels, each way, drawn while the camera
// flies: below 1 only on Medium, supersampling, not recording - the size of
// the smaller buffers (look/effects.js).
export function flyShare() {
  return AT_MEDIUM && !recording && superDrawn > FLY.factor ? FLY.factor / superDrawn : 1;
}
// Whether this frame is drawn eased (into the smaller buffers).
export function pictureEased() {
  return flying && flyShare() < 1;
}
// This frame's picture against its full size, each way (1 not eased): for
// what's drawn so many pixels across, kept the same size on screen.
export function easedShare() {
  return pictureEased() ? flyShare() : 1;
}

// While a session is recording (rec: the recording's { width, height }
// pixels; null when it stops), supersampled only as much as it can use.
// The graphics setting is left as it is. Takes effect on the next frame
// (applyPictureScale).
export function setPictureRecording(rec) {
  recording = rec?.width > 0 && rec?.height > 0 ? { width: rec.width, height: rec.height } : null;
}

// Medium's supersampling: the first thing the valve sheds, before the
// effects (it's the dearest of all) - eased to SUPER.eased first (sim/
// ultra.mjs: on a card that can't keep up, the owner's choice of 15
// December 2026), then shed - and only between shots, as every step, taken
// up before the next frame is drawn.
registerStep(0.25, "supersampling eased", (on) => (superEased = on), { of: "ultra", first: true });
registerStep(0.5, "supersampling", (on) => (superShed = on), { of: "ultra", first: true });

// The valve's picture steps, after every setting's own (sim/graphics.mjs
// ladder): shed, the picture at that step's share; back, at the one before
// it.
PICTURE_STEPS.forEach((step, i) => {
  registerStep(
    1 + i,
    step.name,
    (on) => {
      wanted = pictureScale(on ? i + 1 : i, 0);
    },
    { of: "picture" },
  );
});
