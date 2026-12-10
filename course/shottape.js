// The round's shots taped as they're played (sim/shottape.mjs, the page's
// shottape.js): begun with the round, each shot - this bay's, and online a
// friend's flown here (a scramble's too) - from its strike to a moment
// after it stops. The highlights (course/flyover.js watchHighlights) and
// Watch every shot are played from them over the picture (tapeplayer.js),
// no hole built for any clip that has one; the round card's Keep
// highlights copies the reel's shots into the clips folder, joined into
// one video too (server/shottape.mjs).

import { shotTape } from "../shottape.js";
import { TapePlayer } from "../tapeplayer.js";
import { tapedClips, everyShotClips } from "../sim/shottape.mjs";
import { pickHighlights } from "../sim/highlights.mjs";

export class CourseShotTape {
  // A round begun (or carried on): its shots' folder.
  tapeRoundStart() {
    if (this.round?.id) shotTape.startRound(this.round.id);
  }

  // A shot struck, or a friend's flown here: its tape's file, kept on its
  // tracer for the reel.
  tapeShot(tracer) {
    const file = this.round ? shotTape.begin() : null;
    if (tracer && file) tracer.userData.tape = file;
  }

  // Its ball's stopped.
  tapeRest(tracer) {
    const file = tracer?.userData?.tape;
    if (file) shotTape.rest(file);
  }

  names() {
    return this.multi ? this.round.players.map((p) => p.name) : null;
  }

  // The round's highlights, each with its tape where it has one.
  reelClips() {
    const r = this.round;
    return tapedClips(pickHighlights(r?.reel ?? [], { names: r ? this.names() : null }), r?.reel);
  }

  // Every shot of the round that was taped, in the order played.
  everyShot() {
    const r = this.round;
    return shotTape.on && r ? everyShotClips(r.reel ?? [], { names: this.names() }) : [];
  }

  // Whether the round card offers Keep highlights: a finished round with a
  // highlight that was taped.
  highlightsTaped() {
    return !!this.round?.finished && shotTape.on && this.reelClips().some((c) => c.tape);
  }

  // Whether it offers Watch every shot: a finished round with a shot taped.
  everyShotTaped() {
    return !!this.round?.finished && this.everyShot().length > 0;
  }

  // The round card's Watch every shot (E): the whole round from its videos,
  // one after another - only the taped ones (a round of flyovers would be
  // the long wait the videos are there to save). Esc stops it.
  watchEveryShot() {
    const r = this.round;
    if (!r?.finished) return this.whyNot("Every shot comes at the end of a round");
    if (this.flying || this.flyover) return this.whyNot("Not while the ball's moving");
    const clips = this.everyShot();
    if (!clips.length) return this.whyNot("No shots were taped this round - it's done on the PC as you play");
    this.reel = { clips, k: 0, now: { hole: r.hole, index: r.index }, every: true };
    this.celebration.clear();
    this.playClip();
    return { done: "every shot", short: "Every shot" };
  }

  // A clip played from its tape. False when it hasn't one (a highlight's
  // flown over instead); otherwise on to the next once it's played - or, if
  // the video won't play, a highlight flown over after all (flyClip), a
  // shot of every shot passed by.
  tapeClip(reel, c, flyClip) {
    if (!c.tape || !shotTape.on || !shotTape.round) return false;
    this.tapePlayer ??= new TapePlayer(this.view);
    // (Nothing of the picture needed under it.)
    if (this.sections.showing) this.sections.reset();
    this.offerEl.hidden = true;
    const next = reel.clips.slice(reel.k + 1).find((x) => x.tape);
    this.tapePlayer
      .play(shotTape.url(c.tape), { words: c.words, count: `${reel.k + 1} of ${reel.clips.length} · Esc stops`, next: next ? shotTape.url(next.tape) : null })
      .then((how) => {
        if (this.reel !== reel) return;
        if (how === "failed") return reel.every ? this.nextClip() : flyClip();
        if (how === "ended") this.nextClip();
      });
    return true;
  }

  // The reel's over or stopped: the player put away.
  tapeReelEnd() {
    this.tapePlayer?.stop();
  }

  // The round card's Keep highlights (K): the reel's taped shots copied
  // into the clips folder's highlights folder, each on its own and all
  // joined as one video. Returns the words to show.
  async keepHighlights() {
    const r = this.round;
    if (!r?.finished) return "The highlights come at the end of a round";
    const clips = this.reelClips().filter((c) => c.tape);
    if (!clips.length) return "No highlights were taped this round";
    try {
      const res = await fetch("/api/shottape/keep", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ round: shotTape.round, course: this.course?.name, clips: clips.map((c) => ({ file: c.tape, words: c.words })) }) });
      const got = await res.json();
      if (!res.ok) return `Couldn't keep them: ${got?.error ?? res.status}`;
      const one = got.joined ? ", and all of them as one video" : "";
      return `${got.kept} highlight${got.kept === 1 ? "" : "s"} kept in your clips folder${one}: ${got.folder}`;
    } catch (err) {
      return `Couldn't keep them: ${err.message}`;
    }
  }
}
