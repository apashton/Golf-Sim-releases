// The kept highlights joined into one video (the owner, 9 December 2026:
// "Do the next steps please" - the round's highlights kept as one file as
// well as a file each). Each shot's video is one the game wrote itself
// (sim/mp4mux.mjs: one H.264 track, its frames after the index), all from
// the same encoder at the same size, so they're joined without encoding
// anything again: each file's frames read out (readMp4) and written one
// after another into a new file (joinMp4).
//
// Pure: bytes in, bytes out.

import { readBoxes, muxMp4 } from "./mp4mux.mjs";

const child = (bytes, box, type) => (box ? readBoxes(bytes, box.body[0], box.body[1]).find((b) => b.type === type) : null);
const path = (bytes, top, ...types) => types.reduce((b, t) => child(bytes, b, t), top);

// What a video of one H.264 track holds: { width, height, description (the
// stream's settings: avcC), timescale, samples: [{ data, dur (ticks), key }]
// } - or null when it isn't one.
export function readMp4(bytes) {
  if (!(bytes instanceof Uint8Array)) return null;
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const moov = readBoxes(bytes).find((b) => b.type === "moov");
  const trak = child(bytes, moov, "trak");
  const mdia = child(bytes, trak, "mdia");
  const mdhd = child(bytes, mdia, "mdhd");
  const stbl = path(bytes, mdia, "minf", "stbl");
  if (!mdhd || !stbl) return null;
  // (mdhd version 0: its timescale 12 bytes in; version 1: 20.)
  const timescale = view.getUint32(mdhd.body[0] + (bytes[mdhd.body[0]] === 1 ? 20 : 12));
  const box = (t) => child(bytes, stbl, t);
  const stsd = box("stsd");
  if (!stsd) return null;
  // The one sample entry, avc1, after stsd's version, flags and count.
  const entry = readBoxes(bytes, stsd.body[0] + 8, stsd.body[1])[0];
  if (!entry || entry.type !== "avc1") return null;
  const width = view.getUint16(entry.body[0] + 24);
  const height = view.getUint16(entry.body[0] + 26);
  const avcC = readBoxes(bytes, entry.body[0] + 78, entry.body[1]).find((b) => b.type === "avcC");
  if (!avcC) return null;
  const description = bytes.slice(avcC.body[0], avcC.body[1]);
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
  return { width, height, description, timescale, samples };
}

const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

// Videos one after another as one: { bytes, duration } - or null when there
// are none, one can't be read, or they weren't made alike (another size, or
// another encoder's settings: they can't share one track).
export function joinMp4(files) {
  const read = (files ?? []).map(readMp4);
  if (!read.length || read.some((r) => !r || !r.samples[0].key)) return null;
  const [first] = read;
  if (read.some((r) => r.width !== first.width || r.height !== first.height || !same(r.description, first.description))) return null;
  const samples = [];
  let at = 0; // microseconds
  for (const r of read) {
    let ticks = 0;
    for (const x of r.samples) {
      samples.push({ data: x.data, key: x.key, ts: Math.round(at + (ticks * 1e6) / r.timescale) });
      ticks += x.dur;
    }
    at += (ticks * 1e6) / r.timescale;
  }
  return muxMp4({ width: first.width, height: first.height, description: first.description, samples, endTs: Math.round(at) });
}
