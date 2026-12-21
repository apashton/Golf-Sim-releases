// The round's shots taped as they're played (sim/shottape.mjs, the page's
// shottape.js): begun with the round, each shot - this bay's, and online a
// friend's flown here (a scramble's too) - from its strike to a moment
// after it stops. The highlights (course/flyover.js watchHighlights) and
// Watch every shot are played from them over the picture (tapeplayer.js),
// no hole built for any clip that has one; the round card's Keep
// highlights copies the reel's shots into the clips folder, joined into
// one video too (server/shottape.mjs).

import { shotTape, noteTape } from "../shottape.js";
import { TapePlayer } from "../tapeplayer.js";
import { audio } from "../audio/engine.js";
import { tapedClips, everyShotClips, withStored, storedOnly, tapeRound } from "../sim/shottape.mjs";
import { pickHighlights } from "../sim/highlights.mjs";

// A clip that ends sooner than this (ms) after it's begun had nothing in it.
export const INSTANT_MS = 400;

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

  // The videos of this round that are really there (shottape.js `taped`):
  // none when the tapes are another round's, or off.
  tapesHere() {
    return shotTape.on && !!shotTape.round && shotTape.round === tapeRound(this.round?.id) ? shotTape.stored : new Set();
  }

  // The round's highlights, each with its tape where it has one.
  reelClips() {
    const r = this.round;
    return withStored(tapedClips(pickHighlights(r?.reel ?? [], { names: r ? this.names() : null }), r?.reel), this.tapesHere());
  }

  // Every shot of the round that was taped, in the order played.
  everyShot() {
    const r = this.round;
    return r ? storedOnly(everyShotClips(r.reel ?? [], { names: this.names() }), this.tapesHere()) : [];
  }

  // Whether the round card offers Keep highlights: a finished round with a
  // highlight that was taped.
  highlightsTaped() {
    return !!this.round?.finished && this.reelClips().some((c) => c.tape);
  }

  // Whether it offers Watch every shot: a finished round with a shot taped.
  everyShotTaped() {
    return !!this.round?.finished && this.everyShot().length > 0;
  }

  // Why a finished round's shots have no videos, for its card (null: they
  // have, or it isn't the PC's to tape).
  tapeWhy() {
    if (!this.round?.finished || this.everyShotTaped()) return null;
    return shotTape.why ? `This round's shots have no videos: ${shotTape.why}.` : null;
  }

  // The round card's Watch every shot (E): the whole round from its videos,
  // one after another - only the taped ones (a round of flyovers would be
  // the long wait the videos are there to save). Esc stops it, and so does
  // asking again.
  watchEveryShot() {
    const r = this.round;
    if (!r?.finished) return this.whyNot("Every shot comes at the end of a round");
    if (this.flying) return this.whyNot("Not while the ball's moving");
    if (this.reel) return this.stopReel();
    const clips = this.everyShot();
    if (!clips.length) return this.whyNot(this.tapeWhy() ?? "No shots were taped this round - it's done on the PC as you play");
    // (A replay still playing gives way.)
    if (this.flyover) this.endFlyover({ moveOn: false });
    this.startReel(clips, { every: true });
    return { done: "every shot", short: "Every shot" };
  }

  // A clip played from its tape. False when it hasn't one (a highlight's
  // flown over instead); otherwise on to the next once it's played - or, if
  // the video won't play, a highlight flown over after all (flyClip), a
  // shot of every shot passed by.
  tapeClip(reel, c, flyClip) {
    if (!c.tape || !shotTape.on || !shotTape.round) return false;
    this.tapePlayer ??= new TapePlayer(this.view, { audio });
    // (Nothing of the picture needed under it.)
    if (this.sections.showing) this.sections.reset();
    this.offerEl.hidden = true;
    const failed = () => {
      reel.failed++;
      return reel.every ? this.nextClip() : flyClip();
    };
    const play = () => {
      const next = reel.clips.slice(reel.k + 1).find((x) => x.tape && shotTape.have.has(x.tape));
      this.tapePlayer.play(shotTape.url(c.tape), { words: c.words, count: `${reel.k + 1} of ${reel.clips.length} · Esc stops`, next: next ? shotTape.url(next.tape) : null }).then((how) => {
        if (how === "failed") noteTape(`A shot's video wouldn't play (${c.tape}): ${this.tapePlayer.error ?? "no reason given"}.`);
        if (this.reel !== reel) return;
        if (how === "failed") return failed();
        if (how === "ended") {
          // (A video that "ends" the moment it's begun has nothing in it to
          // see - counted as one that wouldn't play, so the reel says so,
          // not a card flashed off and on with nothing shown: the owner's
          // report, 11 December 2026.)
          const ran = this.tapePlayer.ran;
          if (ran && ran.ms < INSTANT_MS) {
            reel.instant = (reel.instant ?? 0) + 1;
            noteTape(`A shot's video ended as soon as it began (${c.tape}): ${ran.ms} ms, the video ${ran.seconds ?? "?"} s long.`);
            return failed();
          }
          reel.played++;
          this.nextClip();
        }
      });
    };
    // (Still being written - the round's last putt, asked for as the round
    // ends: waited for a moment.)
    if (shotTape.have.has(c.tape)) play();
    else shotTape.whenKept(c.tape).then((kept) => this.reel === reel && (kept ? play() : failed()));
    return true;
  }

  // The reel's over or stopped: the player put away, and how it went kept
  // for a report (tapeReport).
  tapeReelEnd(reel = null) {
    this.tapePlayer?.stop();
    if (!reel) return;
    const kept = { at: Date.now(), every: !!reel.every, clips: reel.clips.length, reached: Math.min(reel.k + 1, reel.clips.length), played: reel.played, failed: reel.failed, instant: reel.instant ?? 0, missing: reel.missing ?? 0, stopped: !!reel.stop };
    this.reelLog = [...(this.reelLog ?? []).slice(-4), kept];
  }

  // For a report: the taping (shottape.js report) and the last reels.
  tapeReport() {
    return { ...shotTape.report(), reels: (this.reelLog ?? []).slice() };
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
