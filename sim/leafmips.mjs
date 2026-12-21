// A leaf picture's smaller versions, each as full of leaf as the picture
// itself (the owner, 5 December 2026, of the trees far off: "look a bit
// sparse from distance. And certainly the Scot pines look too sparse").
//
// A leaf card is cut out where its picture is clear: a pixel is drawn where
// the picture's alpha is over the cut. Far off, the graphics card reads a
// smaller version of the picture (a mipmap), each pixel of it the average
// of four of the one before - and the average of fine needles and the clear
// between them is under the cut nearly everywhere. So a pine's needles,
// a third of their picture close to, were a twentieth of it at 60 m and a
// few dots at 130: bare trunks, and the crown's solid lumps showing through.
// (Worse since a card shows many small clusters, sim/leaftiles.mjs: each
// is a third of the size on screen, so its smaller versions come sooner.)
//
// Here each smaller version's alpha is scaled up, cell by cell (a leaf
// atlas holds a picture a cell), until as much of the cell is over the cut
// as is in the picture full size: the same share of leaf at every distance.
// The colours are plain averages, as they were.
//
// Pure: the pixels in, the versions out. look/trees.js hands them to the
// texture (pictureTexture).

// cut: the alpha (0 - 1) a pixel is drawn over (look/trees.js LEAF_CUT and
//   foliageMaterial's alphaTest are both near it);
// most: the most a version's alpha is scaled by;
// fuller: far off a crown reads as a mass, not as leaves - the share kept
//   is the picture's own raised to this power (under 1: fuller) by the
//   version where a cell is `massAt` pixels across, none of it at `from`.
export const LEAF_MIPS = Object.freeze({ cut: 0.45, most: 8, fuller: 1, from: 64, massAt: 8 });

// The share of a cell's pixels over the cut. data: RGBA bytes, `w` across;
// the cell `cw` by `ch` pixels from (x0, y0).
export function coverage(data, w, x0, y0, cw, ch, cut = LEAF_MIPS.cut) {
  const T = cut * 255;
  let n = 0;
  for (let y = y0; y < y0 + ch; y++) {
    let i = (y * w + x0) * 4 + 3;
    for (let x = 0; x < cw; x++, i += 4) if (data[i] >= T) n++;
  }
  return n / (cw * ch);
}

// The share a version whose cells are `size` pixels across keeps, of a
// picture `full` of leaf.
export function shareKept(full, size, K = LEAF_MIPS) {
  if (K.fuller === 1 || full <= 0) return full;
  const t = Math.min(1, Math.max(0, Math.log2(K.from / size) / Math.log2(K.from / K.massAt)));
  return Math.pow(full, 1 + (K.fuller - 1) * t);
}

// How much a cell's alpha is scaled by so `want` of it is over the cut:
// from the cell's alphas counted by value.
function scaleFor(hist, n, want, K) {
  const T = K.cut * 255;
  if (want <= 0) return 1;
  // The highest alpha with at least `want` of the cell at or over it.
  const need = Math.max(1, Math.round(want * n));
  let over = 0;
  let t = 255;
  for (; t > 0; t--) {
    over += hist[t];
    if (over >= need) break;
  }
  if (t <= 0) return K.most;
  return Math.min(K.most, Math.max(1, T / t));
}

// Every version of a picture, the first the picture itself (`data`, RGBA
// bytes, `w` by `h`, powers of two; cols by rows cells): [{ data, width,
// height }], down to one pixel.
export function coverageMips(data, w, h, cols = 1, rows = 1, K = LEAF_MIPS) {
  const out = [{ data, width: w, height: h }];
  const full = [];
  const [cw0, ch0] = [w / cols, h / rows];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) full.push(coverage(data, w, c * cw0, r * ch0, cw0, ch0, K.cut));
  let raw = data;
  let [pw, ph] = [w, h];
  let last = 1;
  const hist = new Uint32Array(256);
  while (pw > 1 || ph > 1) {
    const [nw, nh] = [Math.max(1, pw >> 1), Math.max(1, ph >> 1)];
    const [sx, sy] = [pw > 1 ? 1 : 0, ph > 1 ? 1 : 0];
    const next = new Uint8Array(nw * nh * 4);
    for (let y = 0; y < nh; y++) {
      const a = (y << sy) * pw * 4;
      const b = ((y << sy) + sy) * pw * 4;
      for (let x = 0; x < nw; x++) {
        const i = (x << sx) * 4;
        const j = i + sx * 4;
        const o = (y * nw + x) * 4;
        for (let k = 0; k < 4; k++) next[o + k] = (raw[a + i + k] + raw[a + j + k] + raw[b + i + k] + raw[b + j + k] + 2) >> 2;
      }
    }
    // (The plain averages go on down; the scaled alphas are what's drawn.)
    const drawn = new Uint8Array(next);
    const [cw, ch] = [nw / cols, nh / rows];
    if (cw >= 1 && ch >= 1) {
      let sum = 0;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          hist.fill(0);
          for (let y = r * ch; y < (r + 1) * ch; y++) for (let x = c * cw; x < (c + 1) * cw; x++) hist[next[(y * nw + x) * 4 + 3]]++;
          const s = scaleFor(hist, cw * ch, shareKept(full[r * cols + c], cw, K), K);
          sum += s;
          if (s > 1) for (let y = r * ch; y < (r + 1) * ch; y++) for (let x = c * cw; x < (c + 1) * cw; x++) drawn[(y * nw + x) * 4 + 3] = Math.min(255, Math.round(next[(y * nw + x) * 4 + 3] * s));
        }
      }
      last = sum / (cols * rows);
    } else if (last > 1) {
      // (Smaller than a cell a pixel: the cells run together - as the last.)
      for (let i = 3; i < drawn.length; i += 4) drawn[i] = Math.min(255, Math.round(next[i] * last));
    }
    out.push({ data: drawn, width: nw, height: nh });
    raw = next;
    [pw, ph] = [nw, nh];
  }
  return out;
}
