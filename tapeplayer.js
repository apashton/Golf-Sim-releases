// The round's highlights played from its shots' videos (sim/shottape.mjs):
// over the game's picture, one after another, each named at the foot as a
// broadcast would. Two players take turns, so the next clip's loaded while
// this one plays and there's no wait between them.

export class TapePlayer {
  constructor(view) {
    this.el = document.createElement("div");
    this.el.className = "tape-player";
    this.el.hidden = true;
    this.el.innerHTML = `<video muted playsinline preload="auto"></video><video muted playsinline preload="auto" hidden></video>
      <div class="tape-words"><b></b><span></span></div>`;
    view.appendChild(this.el);
    this.videos = [...this.el.querySelectorAll("video")];
    this.on = 0;
    this.done = null;
  }

  get playing() {
    return !this.el.hidden;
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
    this.el.querySelector(".tape-words b").textContent = words;
    this.el.querySelector(".tape-words span").textContent = count;
    this.el.hidden = false;
    const ended = new Promise((resolve) => {
      this.done = resolve;
    });
    const off = () => {
      v.removeEventListener("ended", onEnd);
      v.removeEventListener("error", onError);
    };
    const onEnd = () => (off(), this.finish("ended"));
    const onError = () => (off(), this.finish("failed"));
    v.addEventListener("ended", onEnd);
    v.addEventListener("error", onError);
    this.off = off;
    v.currentTime = 0;
    v.play().catch(() => onError());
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
    for (const v of this.videos) {
      v.pause();
      v.removeAttribute("src");
      delete v.dataset.url;
      v.load();
    }
  }
}
