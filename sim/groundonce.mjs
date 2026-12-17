// The ground's height read once at the points of a grid, and kept: what's
// worked out on that grid (a map's bunkers' shading: look/mapbunkers.js)
// asks for some points more than once, and by a map's bunker each answer
// walks the bunker's whole outline.
//
// heightAt(x, z), and the grid ({ x0, z0, cell, nx, nz }: edgefield.mjs
// fieldGrid). at(x, z): the very height - kept at the grid's own points,
// read as it's asked anywhere else. (Never eased between the points: the
// ground in a bunker isn't smooth enough - centimetres out, and its light
// turned by up to 30 degrees.) Each point read the first time it's wanted.
// Pure.

const ON = 1e-6;

export function readOnce(heightAt, { x0, z0, cell, nx, nz }) {
  const had = new Float64Array(nx * nz).fill(NaN);
  const at = (x, z) => {
    const u = (x - x0) / cell;
    const v = (z - z0) / cell;
    const ix = Math.round(u);
    const iz = Math.round(v);
    if (ix < 0 || iz < 0 || ix >= nx || iz >= nz || Math.abs(u - ix) > ON || Math.abs(v - iz) > ON) return heightAt(x, z);
    const k = iz * nx + ix;
    const h = had[k];
    return h === h ? h : (had[k] = heightAt(x, z));
  };
  return { at };
}
