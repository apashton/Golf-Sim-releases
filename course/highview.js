// Looking down on the ball (D): lofted, then overhead, then back behind
// the ball (sim/highview.mjs) - to see where it lies round the green, in
// the bushes, and how it sits to the flag.
// Part of CourseMode (course.js), split out of it: these methods are
// added to CourseMode.prototype there and run with `this` the course.

import { highView, nextHighView, bushClearAbove, HIGH_NAMES } from "../sim/highview.mjs";
import { clearOfTrees } from "../view.js";

export class CourseHighView {
  // D: the next view down on the ball, and back behind it after overhead.
  // A shot, the next player or the next hole goes back behind the ball
  // too.
  stepHighView() {
    if (this.round && this.takeTurn()) return false;
    const next = nextHighView(this.highView);
    if (!next) {
      this.highView = null;
      this.placeCamera(false);
      this.onToast("Back behind the ball", 1200);
      this.render();
      return true;
    }
    const why = this.highViewWhy();
    if (why) {
      this.onToast(why, 2200);
      return false;
    }
    this.sections.reset();
    this.fromBall = false;
    this.highView = next;
    this.placeCamera(false);
    this.onToast(`${HIGH_NAMES[next]} - ← → turn the aim, D ${next === "lofted" ? "for overhead" : "to go back"}`, 2500);
    this.render();
    return true;
  }

  // Why it can't be looked down on now, or null: between shots, with the
  // ball still to play.
  highViewWhy() {
    const r = this.round;
    if (!r || r.finished || r.done) return "Looking down on the ball: in a round, with a ball to play";
    if (this.flying) return "Not while the ball's moving";
    if (this.flyover || this.lookDown) return "Not while the camera's flying over the hole";
    if (this.me.done) return "That ball's in";
    if (this.relief) return "Choose where it's played from first";
    return null;
  }

  // The camera up over the ball (placeCamera): from sim/highview.mjs,
  // clear of the ground and over any crown in its way.
  overBall(b, r) {
    const pin = this.pinWorld ?? null;
    const v = highView({ ball: b, pin, aim: r.aim, kind: this.highView, fov: this.camera.fov, aspect: this.camera.aspect });
    this.camWant.set(v.cam.x, v.cam.y, v.cam.z);
    this.lookWant.set(v.look.x, v.look.y, v.look.z);
    this.keepAboveGround(this.camWant, 3);
    clearOfTrees(this.cameraTrees, this.camWant, this.lookWant);
  }

  // The bushes round the ball see-through from up there, or null when
  // not looking down (course.js stepBushFade).
  // (bushes: those near the ball, a thicket's scrub among them - course.js
  // stepBushFade.)
  highBushFade(bushes = this.cameraBushes) {
    if (!this.highView || !this.ball?.visible || this.flying || !bushes?.length) return null;
    return bushClearAbove(bushes, this.camera.position, this.ball.position);
  }
}
