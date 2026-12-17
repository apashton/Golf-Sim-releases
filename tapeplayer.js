// The round's highlights played from its shots' videos (sim/shottape.mjs):
// over the game's picture, one after another, each named at the foot as a
// broadcast would. Two players take turns, so the next clip's loaded while
// this one plays and there's no wait between them.
//
// With their sound (the owner, 10 December 2026: "I didn't know whether the
// highlights had sound ... they should really"): the videos' own, through
// the game's sound (audio/engine.js playThrough) so the Sound settings'
// volume holds it and a recording hears it, the game's own sounds held
// under while one plays. And a recording shows them: `showing()` is the
// video on screen, drawn into the recording's game picture (compositor.js).

export class TapePlayer {
  // audio: the game's sound (audio/engine.js), or none - the videos silent.
  constructor(view, { audio = null } = {}) {
    this.el = document.createElement("div");
    this.el.className = "tape-player";
    this.el.hidden = true;
    this.el.innerHTML = `<video muted playsinline preload="auto"></video><video muted playsinline preload="auto" hidden></video>
      <div class="tape-words"><b></b><span></span></div>`;
    view.appendChild(this.el);
    this.videos = [...this.el.querySelectorAll("video")];
    this.audio = audio;
    this.on = 0;
    this.done = null;
    this.words = "";
    this.count = "";
    // Why the last clip that failed did.
    this.error = null;
  }

  get playing() {
    return !this.el.hidden;
  }

  // What's on screen, for a recording's picture: { video, words, count },
  // or null when nothing's playing.
  showing() {
    if (this.el.hidden) return null;
    const video = this.videos[this.on];
    return video?.videoWidth ? { video, words: this.words, count: this.count } : null;
  }

  // A video's sound through the game's, where it has one to go through
  // (silent otherwise: the game's sound is off, or hasn't started).
  heard(v) {
    let through = false;
    try {
      through = !!this.audio?.playThrough(v);
    } catch {
      through = false;
    }
    v.muted = !through;
    return through;
  }

  // The next clip loaded behind the one playing.
  preload(url) {
    const v = this.videos[1 - this.on];
    if (url && v.dataset.url !== url) {
      v.dataset.url = url;
      v.src = url;
      v.load();
    }
  }

  // A clip played: resolves "ended", "failed" (it couldn't be - the caller
  // flies it over instead) or "stopped".
  play(url, { words = "", count = "", next = null } = {}) {
    this.finish("stopped");
    let v = this.videos[this.on];
    if (v.dataset.url !== url) {
      // (Already loading in the other: that one plays.)
      const other = this.videos[1 - this.on];
      if (other.dataset.url === url) {
        this.on = 1 - this.on;
        v = other;
      } else {
        v.dataset.url = url;
        v.src = url;
      }
    }
    for (const x of this.videos) x.hidden = x !== v;
    this.videos[1 - this.on].pause();
    this.words = words;
    this.count = count;
    this.el.querySelector(".tape-words b").textContent = words;
    this.el.querySelector(".tape-words span").textContent = count;
    this.el.hidden = false;
    if (this.heard(v)) this.audio.hush(true);
    const ended = new Promise((resolve) => {
      this.done = resolve;
    });
    const off = () => {
      v.removeEventListener("ended", onEnd);
      v.removeEventListener("error", onError);
    };
    const began = performance.now();
    // (How long it ran and how long the video says it is: a clip that
    // "ends" the moment it's begun is a video with nothing in it.)
    const onEnd = () => {
      off();
      this.ran = { ms: Math.round(performance.now() - began), seconds: Number.isFinite(v.duration) ? Math.round(v.duration * 100) / 100 : null };
      this.finish("ended");
    };
    const onError = (err) => {
      off();
      const e = v.error;
      this.error = e ? `${e.message || "the video can't be read"} (${e.code})` : (err?.message ?? "it wouldn't start");
      this.finish("failed");
    };
    v.addEventListener("ended", onEnd);
    v.addEventListener("error", onError);
    this.off = off;
    v.currentTime = 0;
    v.play().catch((err) => {
      // (Stopped, or the next clip asked for, before it began: not a
      // failure.)
      if (this.off === off) onError(err);
    });
    this.on = this.videos.indexOf(v);
    this.preload(next);
    return ended;
  }

  finish(how) {
    const done = this.done;
    this.done = null;
    this.off?.();
    this.off = null;
    done?.(how);
  }

  // Stopped (Esc), or the reel's over: hidden, the videos let go.
  stop() {
    this.finish("stopped");
    this.el.hidden = true;
    this.audio?.hush(false);
    for (const v of this.videos) {
      v.pause();
      v.removeAttribute("src");
      delete v.dataset.url;
      v.load();
    }
  }
}
