// The kept highlights joined into one video (the owner, 9 December 2026:
// "Do the next steps please" - the round's highlights kept as one file as
// well as a file each). Each shot's video is one the game wrote itself
// (sim/mp4mux.mjs: one H.264 track, and its sound's where it has one), all
// from the same encoders at the same size, so they're joined without
// encoding anything again: each file's frames read out (readMp4) and
// written one after another into a new file (joinMp4).
//
// Pure: bytes in, bytes out.

import { readBoxes, muxMp4 } from "./mp4mux.mjs";

const child = (bytes, box, type) => (box ? readBoxes(bytes, box.body[0], box.body[1]).find((b) => b.type === type) : null);
const path = (bytes, top, ...types) => types.reduce((b, t) => child(bytes, b, t), top);

// A track's frames as its index has them: { entry (what they are: the
// stsd box's one entry), timescale, samples: [{ data, dur (ticks), key }] }
// - or null when it can't be read.
function readTrack(bytes, trak) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const mdia = child(bytes, trak, "mdia");
  const mdhd = child(bytes, mdia, "mdhd");
  const stbl = path(bytes, mdia, "minf", "stbl");
  if (!mdhd || !stbl) return null;
  // (mdhd version 0: its timescale 12 bytes in; version 1: 20.)
  const timescale = view.getUint32(mdhd.body[0] + (bytes[mdhd.body[0]] === 1 ? 20 : 12));
  const box = (t) => child(bytes, stbl, t);
  const stsd = box("stsd");
  if (!stsd) return null;
  // The one sample entry, after stsd's version, flags and count.
  const entry = readBoxes(bytes, stsd.body[0] + 8, stsd.body[1])[0];
  if (!entry) return null;
  // A full box's list: its count after version and flags, then entries.
  const list = (b, each) => {
    if (!b) return [];
    const n = view.getUint32(b.body[0] + 4);
    return Array.from({ length: n }, (_, i) => each(b.body[0] + 8 + i * (b.type === "stsz" ? 4 : b.type === "stts" ? 8 : b.type === "stsc" ? 12 : 4)));
  };
  const stsz = box("stsz");
  if (!stsz) return null;
  const fixed = view.getUint32(stsz.body[0] + 4);
  const count = view.getUint32(stsz.body[0] + 8);
  const sizes = fixed ? Array(count).fill(fixed) : Array.from({ length: count }, (_, i) => view.getUint32(stsz.body[0] + 12 + i * 4));
  const durs = [];
  for (const [n, d] of list(box("stts"), (at) => [view.getUint32(at), view.getUint32(at + 4)])) for (let i = 0; i < n; i++) durs.push(d);
  const stss = box("stss");
  const keys = stss ? new Set(list(stss, (at) => view.getUint32(at))) : null;
  const chunks = list(box("stco"), (at) => view.getUint32(at));
  const runs = list(box("stsc"), (at) => [view.getUint32(at), view.getUint32(at + 4)]);
  // Each frame's place: chunk by chunk, so many frames a chunk (stsc).
  const samples = [];
  let s = 0;
  for (let c = 0; c < chunks.length && s < count; c++) {
    const run = runs.filter(([first]) => first <= c + 1).at(-1);
    let at = chunks[c];
    for (let k = 0; k < (run?.[1] ?? 0) && s < count; k++, s++) {
      if (at + sizes[s] > bytes.length) return null;
      samples.push({ data: bytes.subarray(at, at + sizes[s]), dur: durs[s] ?? durs.at(-1) ?? 1, key: keys ? keys.has(s + 1) : true });
      at += sizes[s];
    }
  }
  if (samples.length !== count || !count) return null;
  return { entry, timescale, samples };
}

// A descriptor inside esds: its tag, and where what it holds runs from and
// to (its length is in up to four bytes, seven bits each).
function descriptor(bytes, at) {
  const tag = bytes[at++];
  let len = 0;
  for (let i = 0; i < 4; i++) {
    const b = bytes[at++];
    len = (len << 7) | (b & 0x7f);
    if (!(b & 0x80)) break;
  }
  return { tag, from: at, to: at + len };
}

// A sound track as the writer takes it back (sim/mp4mux.mjs muxMp4 sound):
// { codec, rate, channels, description | preSkip, timescale, samples } - or
// null when it isn't AAC or Opus as the game writes them.
function soundOf(bytes, track) {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const e = track.entry;
  if (e.type !== "mp4a" && e.type !== "Opus") return null;
  const channels = view.getUint16(e.body[0] + 16);
  const inside = readBoxes(bytes, e.body[0] + 28, e.body[1]);
  const samples = track.samples.map((s) => ({ data: s.data, dur: s.dur }));
  if (e.type === "Opus") {
    const d = inside.find((b) => b.type === "dOps");
    if (!d) return null;
    return { codec: "opus", channels, preSkip: view.getUint16(d.body[0] + 2), rate: view.getUint32(d.body[0] + 4), timescale: track.timescale, samples };
  }
  const esds = inside.find((b) => b.type === "esds");
  if (!esds) return null;
  const es = descriptor(bytes, esds.body[0] + 4);
  if (es.tag !== 3) return null;
  const flags = bytes[es.from + 2];
  const decoder = descriptor(bytes, es.from + 3 + (flags & 0x80 ? 2 : 0) + (flags & 0x40 ? 1 + bytes[es.from + 3 + (flags & 0x80 ? 2 : 0)] : 0) + (flags & 0x20 ? 2 : 0));
  if (decoder.tag !== 4) return null;
  const settings = descriptor(bytes, decoder.from + 13);
  if (settings.tag !== 5 || settings.to > bytes.length) return null;
  return { codec: "aac", channels, rate: track.timescale, description: bytes.slice(settings.from, settings.to), bits: view.getUint32(decoder.from + 9), timescale: track.timescale, samples };
}

// What a video the game wrote holds: { width, height, description (the
// stream's settings: avcC), timescale, samples: [{ data, dur (ticks), key }],
// sound (its sound's track, as muxMp4 takes it - or null) } - or null when
// it isn't one.
export function readMp4(bytes) {
  if (!(bytes instanceof Uint8Array)) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const moov = readBoxes(bytes).find((b) => b.type === "moov");
  if (!moov) return null;
  const tracks = readBoxes(bytes, moov.body[0], moov.body[1])
    .filter((b) => b.type === "trak")
    .map((t) => readTrack(bytes, t));
  const video = tracks.find((t) => t?.entry.type === "avc1");
  if (!video) return null;
  const entry = video.entry;
  const width = view.getUint16(entry.body[0] + 24);
  const height = view.getUint16(entry.body[0] + 26);
  const avcC = readBoxes(bytes, entry.body[0] + 78, entry.body[1]).find((b) => b.type === "avcC");
  if (!avcC) return null;
  const description = bytes.slice(avcC.body[0], avcC.body[1]);
  const heard = tracks.find((t) => t && t !== video && (t.entry.type === "mp4a" || t.entry.type === "Opus"));
  return { width, height, description, timescale: video.timescale, samples: video.samples, sound: heard ? soundOf(bytes, heard) : null };
}

const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);
// Two videos' sound made alike: one track can carry both.
const sameSound = (a, b) => a.codec === b.codec && a.timescale === b.timescale && a.channels === b.channels && (a.codec === "opus" ? a.preSkip === b.preSkip : same(a.description, b.description));
// A video's sound may run this much longer or shorter than its picture
// (seconds) and still be joined with it: more, and the videos go together
// without their sound rather than with it out of step.
export const SOUND_SLACK_S = 0.3;

// Videos one after another as one: { bytes, duration, sound } - or null
// when there are none, one can't be read, or they weren't made alike
// (another size, or another encoder's settings: they can't share one
// track). With their sound when every one has it, made alike: each video
// then runs as long as its sound (its last picture held a moment, or let
// go a moment early), so the next one's sound starts with its picture and
// the two never drift apart.
export function joinMp4(files) {
  const read = (files ?? []).map(readMp4);
  if (!read.length || read.some((r) => !r || !r.samples[0].key)) return null;
  const [first] = read;
  if (read.some((r) => r.width !== first.width || r.height !== first.height || !same(r.description, first.description))) return null;
  const seconds = (r) => r.samples.reduce((n, x) => n + x.dur, 0) / r.timescale;
  const heard = (r) => r.sound.samples.reduce((n, x) => n + x.dur, 0) / r.sound.timescale;
  const withSound = read.every((r) => r.sound && sameSound(r.sound, first.sound) && Math.abs(heard(r) - seconds(r)) <= SOUND_SLACK_S);
  const samples = [];
  const sound = [];
  let at = 0; // microseconds
  for (const r of read) {
    const long = (withSound ? heard(r) : seconds(r)) * 1e6;
    let ticks = 0;
    r.samples.forEach((x, i) => {
      // (Never past its own video's end: each of the last few at least a
      // millisecond before the next.)
      const ts = Math.min(at + (ticks * 1e6) / r.timescale, at + long - (r.samples.length - i) * 1000);
      samples.push({ data: x.data, key: x.key, ts: Math.round(ts) });
      ticks += x.dur;
    });
    if (withSound) for (const x of r.sound.samples) sound.push({ data: x.data, dur: x.dur });
    at += long;
  }
  return muxMp4({ width: first.width, height: first.height, description: first.description, samples, endTs: Math.round(at), sound: withSound ? { ...first.sound, samples: sound } : null });
}
