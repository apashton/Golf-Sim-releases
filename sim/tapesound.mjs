// The sound of a round's shots' videos (the owner, 10 December 2026, of the
// highlights: "I didn't know whether the highlights had sound either. I
// don't think they did, but they should really"). Each shot's video
// (sim/shottape.mjs) is taped with the game's own sound - the strike, the
// landing, the cup, the birds - from just before the strike to the tape's
// end, encoded as it comes (AAC, which plays anywhere; Opus where a browser
// can't make AAC) and written into the shot's file beside the picture
// (sim/mp4mux.mjs). Every shot's file has a sound track as long as its
// picture - silence where there was no sound to have (sound off, the page
// out of sight) - so the kept highlights join into one video with their
// sound in step (sim/mp4join.mjs).
//
// The sound comes from the sound's own thread a piece at a time
// (audio/tapetap.js), each saying when it was, and is laid on the clock
// the picture's frames are timed by: a run of sound starts when a shot's
// struck with none being taped, and frame n of it is at start + n / rate.
//
// Pure: the rules, for the page (public/tapesound.js) and the tests.

// The sound kept: stereo, this many bits a second.
export const SOUND = { channels: 2, bits: 128_000 };
// The rate when there's no sound to tape (silence), and the rates a
// browser's sound runs at that can be taped.
export const SILENT_RATE = 48000;
export const RATES = [48000, 44100];
// This much sound from before a shot's first picture is kept with it
// (microseconds): the strike's very start, begun a moment before the
// picture after it is drawn. The first picture is held that much longer.
export const PRE_US = 80_000;
// A piece of sound that begins this far past where the sound has reached
// (microseconds) comes after a gap: silence fills it. (A piece is 43 ms.)
export const BEHIND_US = 250_000;
// The sound's "still coming" for this long after its last piece (ms).
export const FLOWING_MS = 150;
// A shot's end waits this long for the sound to reach it (ms) before
// silence fills in.
export const WAIT_MS = 300;

// The encoders to try for sound at this rate, first to last: [{ name
// ("aac" | "opus"), timescale (the file's clock for it), frame (the length
// of an encoded frame on it, where it's fixed), config (the encoder's) }].
export function soundConfigs(rate, { channels = SOUND.channels, bits = SOUND.bits } = {}) {
  return [
    { name: "aac", timescale: rate, frame: 1024, config: { codec: "mp4a.40.2", sampleRate: rate, numberOfChannels: channels, bitrate: bits } },
    { name: "opus", timescale: 48000, frame: null, config: { codec: "opus", sampleRate: rate, numberOfChannels: channels, bitrate: Math.round(bits * 0.75) } },
  ];
}

// How many frames of silence go before a piece of the game's sound (0:
// none): the sound's laid from startUs, `fed` frames of it so far, and the
// piece's last frame was at endUs - further on than `behindUs` past where
// the sound has reached, the sound stopped coming for a while (the page out
// of sight, sound switched off and on) while the clock ran on.
export function gapBefore({ startUs, fed, rate, endUs, frames, behindUs = BEHIND_US }) {
  if (!(rate > 0) || startUs == null) return 0;
  const reached = startUs + (fed * 1e6) / rate;
  const began = endUs - (frames * 1e6) / rate;
  return began - reached > behindUs ? Math.floor(((began - reached) * rate) / 1e6) : 0;
}

// How many frames of silence bring the sound up to a shot's end, upToUs
// (0: it's there).
export function silenceUpTo({ startUs, fed, rate, upToUs }) {
  if (!(rate > 0) || startUs == null) return 0;
  return Math.max(0, Math.ceil(((upToUs - (startUs + (fed * 1e6) / rate)) * rate) / 1e6));
}

// A shot's sound out of the run's: the encoded frames whose middle is
// within its time, [{ data, ts, dur }] as they came. samples: [{ data, ts
// (microseconds), dur (on the file's clock: timescale) }] in order.
export function soundFor(samples, fromUs, toUs, timescale) {
  return (samples ?? []).filter((s) => {
    const mid = s.ts + (s.dur * 5e5) / timescale;
    return mid >= fromUs && mid < toUs;
  });
}

// Opus's pre-skip out of the header its encoder hands over ("OpusHead",
// then a version, the channels, and the pre-skip low byte first), or the
// usual 312.
export function opusPreSkip(head) {
  const b = head instanceof Uint8Array ? head : head ? new Uint8Array(head.buffer ?? head, head.byteOffset ?? 0, head.byteLength) : null;
  if (!b || b.length < 12 || String.fromCharCode(...b.subarray(0, 8)) !== "OpusHead") return 312;
  return b[10] | (b[11] << 8);
}
