// Join our Discord (sim/community.mjs): Home's small row, Menu -> Help &
// about, and the round card's foot. On the PC and the web a card - the
// invite as a QR code, big enough to scan from the mat with a phone, and a
// button to open it here (the Windows app hands it to the system browser:
// electron/trust.mjs openableOutside; the web, a new tab). On the phone the
// invite opens at once in the phone's browser or the Discord app.

import { qrPath } from "./sim/qrcode.mjs";
import { DISCORD_INVITE, DISCORD_NAME, DISCORD_SHORT, discordWay } from "./sim/community.mjs";

// The invite as a QR code (an SVG): the A² green on white, its quiet zone
// round it (qrPath's), so it scans. cls: its class.
export function discordQr(cls = "discord-qr") {
  const q = qrPath(DISCORD_INVITE);
  if (!q) return "";
  return `<svg class="${cls}" viewBox="0 0 ${q.size} ${q.size}" role="img" aria-label="QR code: join ${DISCORD_NAME} on Discord"><rect width="${q.size}" height="${q.size}" fill="#fff"/><path d="${q.d}" fill="#1f5a2e"/></svg>`;
}

// The invite opened outside the game.
export function openInvite(version) {
  if (version === "phone") location.assign(DISCORD_INVITE);
  else window.open(DISCORD_INVITE, "_blank", "noopener");
}

export class DiscordCard {
  // version: "pc", "phone" or "web".
  constructor({ version = "pc", parent = document.body } = {}) {
    this.version = version;
    this.el = document.createElement("div");
    this.el.className = "bay-help discord-card";
    this.el.hidden = true;
    this.el.innerHTML = `<div class="bay-help-box discord-box" role="dialog" aria-label="Join our Discord">
      <h2>Join ${DISCORD_NAME} on Discord</h2>
      <p>Meet other players, share your rounds and say what you'd like next.</p>
      ${discordQr()}
      <p class="small">Scan it with your phone's camera, or open it here.</p>
      <p class="discord-link">${DISCORD_SHORT}</p>
      <div class="discord-buttons">
        <button class="primary" data-act="open">Open the invite <kbd>Enter</kbd></button>
        <button data-act="close">Close <kbd>Esc</kbd></button>
      </div>
    </div>`;
    this.el.addEventListener("click", (e) => {
      const b = e.target.closest("button[data-act]");
      if (b) this.act(b.dataset.act);
      else if (e.target === this.el) this.show(false);
    });
    parent.appendChild(this.el);
  }

  get open() {
    return !this.el.hidden;
  }

  // Join our Discord: the card, or on the phone the invite itself.
  join() {
    if (discordWay(this.version) === "open") return openInvite(this.version);
    this.show(true);
  }

  show(on = true) {
    this.el.hidden = !on;
  }

  act(what) {
    if (what === "open") openInvite(this.version);
    this.show(false);
  }

  // Keys while it's open. True if used.
  key(e) {
    if (!this.open) return false;
    if (e.key === "Escape") this.show(false);
    else if (e.key === "Enter") this.act("open");
    else return false;
    e.preventDefault();
    return true;
  }
}
