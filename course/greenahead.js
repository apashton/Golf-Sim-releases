// The green's read made ready before the shot's set up (docs/WEEK-PLAN.md
// C4; sim/greenahead.mjs). Where the next shot's played from is known as a
// shot's struck (course/standprep.js standAhead: sim/nextstand.mjs); on the
// green or its fringe, what the set-up would make there is made in the
// pause after the ball stops - a few milliseconds a frame, marked pause as
// the next shot's grass is (sim/idlework.mjs IDLE.after): the putt's read
// asked of another core, the slope shading the first time the hole's green
// is read, the grid's sums. The set-up (course/putting.js) takes what it
// finds - finishing there whatever the pause didn't get to - and makes the
// rest as it always did. Made from the same options by the same steps, so
// what's drawn is the same either way.
// Part of CourseMode (course.js), split out of it: these methods are
// added to CourseMode.prototype there and run with `this` the course.

import { greenAheadPlan, takeAhead } from "../sim/greenahead.mjs";
import { greenLook } from "../sim/greenlook.mjs";
import { gridSteps, slopeShadeSteps, runSteps } from "../greengrid.js";
import { canOffload } from "../look/offload.js";

export class CourseGreenAhead {
  // As a shot's first frame is drawn: where the next shot's played from
  // (sim/nextstand.mjs), and its read queued for the pause - or nothing.
  greenAhead(stand) {
    this.greenAheadLetGo();
    const r = this.round;
    if (!r?.hole || r.finished || !this.idleWork) return;
    const plan = greenAheadPlan({ stand, look: greenLook("on", this.settings), offload: canOffload(), shadeMade: !!this.shade });
    if (!plan) return;
    const ahead = (this.greenAheadMade = { hole: this.hole, plan, grid: null, shade: null });
    this.idleWork.add({
      id: "green-ahead",
      priority: 3,
      pause: true,
      steps: () => this.greenAheadSteps(ahead),
      failed: (err) => console.warn("The green's read wasn't made ready:", err),
    });
  }

  // The pause's steps: the read asked for, then the shading's and the
  // grid's a few rows at a time - each let go of if the hole moves on.
  *greenAheadSteps(a) {
    const mine = () => this.greenAheadMade === a && this.hole === a.hole && !this.round?.finished;
    if (a.plan.read && mine()) {
      this.puttGuideAt(a.plan.spot);
      yield "the putt's read asked for";
    }
    if (a.plan.shade && mine() && !this.shade) {
      const options = this.shadeOptions();
      const shade = (a.shade = { hole: a.hole, samples: options.samples ?? null, it: slopeShadeSteps(options), mesh: null });
      for (;;) {
        if (!mine() || a.shade !== shade) return;
        const s = shade.it.next();
        if (s.done) {
          shade.mesh = s.value;
          break;
        }
        yield s.value;
      }
    }
    if (a.plan.grid && mine()) {
      const options = this.gridOptions(a.plan.spot, { look: greenLook("on", this.settings) });
      const grid = (a.grid = { hole: a.hole, key: options.key, it: gridSteps(options), plan: null });
      for (;;) {
        if (!mine() || a.grid !== grid) return;
        const s = grid.it.next();
        if (s.done) {
          grid.plan = s.value;
          return;
        }
        yield s.value;
      }
    }
  }

  // The grid's sums made ahead for these very options (gridOptions' key),
  // finished now if the pause didn't get to the end of them - or null.
  gridAheadFor(options) {
    const a = this.greenAheadMade;
    const grid = a?.grid;
    if (!takeAhead(grid, { hole: this.hole, key: options.key })) return null;
    a.grid = null;
    return grid.plan ?? runSteps(grid.it);
  }

  // The slope shading made ahead for this hole and its green's samples,
  // finished now if need be - or null.
  shadeAheadFor() {
    const a = this.greenAheadMade;
    const shade = a?.shade;
    if (!takeAhead(shade, { hole: this.hole, samples: this.hole?.greenSamples?.shade ?? null })) return null;
    a.shade = null;
    return shade.mesh ?? runSteps(shade.it);
  }

  greenAheadLetGo() {
    this.greenAheadMade = null;
    this.idleWork?.cancel("green-ahead");
  }
}
