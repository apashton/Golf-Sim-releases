// The trees' batches culled and sorted for each picture with less work on
// the processor than three.js's own (BatchedMesh.onBeforeRender).
//
// three.js, for every tree part in a batch, every picture (the view, the
// sun's shadow, a pond's reflection), reads the part's place out of its
// table, works out where its bounding sphere stands in the world, tests it
// against the view and sorts what's left. On the SIM PC (GTX 1070) that
// was about 6 ms of a flight's frame of ~14 - the flight held by the
// processor, not the graphics card (speed round 8: 44 to 49 fps from this
// alone, 55 with the scenery skipped as well). Here each part's sphere in
// the world is kept, worked out again only when the batch's table of
// places changes (a tree swapped near or far, a new hole), and the test
// and the sort run on plain numbers. What's drawn, and in what order, is
// exactly three.js's own (test/batchcull.test.mjs holds it to that).
//
// Used as each tree batch's onBeforeRender (look/trees.js, before the leaf
// cards' share wraps it: look/leafshare.js). Anything it doesn't cover -
// a picture from more than one camera, lines, a sort of the batch's own -
// goes to three.js's.
import * as THREE from "three";

const base = THREE.BatchedMesh.prototype.onBeforeRender;
const frustum = new THREE.Frustum();
const toView = new THREE.Matrix4();
const toLocal = new THREE.Matrix4();
const eye = new THREE.Vector3();
const ahead = new THREE.Vector3();
const sphere = new THREE.Sphere();

// Each part's sphere in the batch's own frame: kept until its table of
// places, the part's shape, or that shape's sphere changes.
function spheres(mesh) {
  const info = mesh._instanceInfo;
  const n = info.length;
  const table = mesh._matricesTexture;
  let kept = mesh.userData.cullKept;
  if (!kept || kept.n < n) {
    kept = { n, at: new Float64Array(n * 4), shape: new Int32Array(n).fill(-1), from: new Array(n).fill(null), table: null, version: -1 };
    mesh.userData.cullKept = kept;
  }
  const fresh = kept.table !== table || kept.version !== table.version;
  kept.table = table;
  kept.version = table.version;
  const m = table.image.data;
  const shapes = mesh._geometryInfo;
  for (let i = 0; i < n; i++) {
    const it = info[i];
    if (!it.active || !it.visible) continue;
    const g = it.geometryIndex;
    const from = shapes[g].boundingSphere;
    if (!fresh && kept.shape[i] === g && from !== null && kept.from[i] === from) continue;
    // (three.js works its sphere out the first time it's asked.)
    mesh.getBoundingSphereAt(g, sphere);
    const o = i * 16;
    const x = sphere.center.x;
    const y = sphere.center.y;
    const z = sphere.center.z;
    const j = i * 4;
    kept.at[j] = m[o] * x + m[o + 4] * y + m[o + 8] * z + m[o + 12];
    kept.at[j + 1] = m[o + 1] * x + m[o + 5] * y + m[o + 9] * z + m[o + 13];
    kept.at[j + 2] = m[o + 2] * x + m[o + 6] * y + m[o + 10] * z + m[o + 14];
    const sx = m[o] * m[o] + m[o + 1] * m[o + 1] + m[o + 2] * m[o + 2];
    const sy = m[o + 4] * m[o + 4] + m[o + 5] * m[o + 5] + m[o + 6] * m[o + 6];
    const sz = m[o + 8] * m[o + 8] + m[o + 9] * m[o + 9] + m[o + 10] * m[o + 10];
    kept.at[j + 3] = sphere.radius * Math.sqrt(Math.max(sx, sy, sz));
    kept.shape[i] = g;
    kept.from[i] = shapes[g].boundingSphere;
  }
  return kept.at;
}

const planes = new Float64Array(24);
const order = [];
let depth = new Float64Array(0);

export function cullBatch(renderer, scene, camera, geometry, material, ...rest) {
  if (!this._visibilityChanged && !this.perObjectFrustumCulled && !this.sortObjects) return;
  if (camera.isArrayCamera || material.wireframe || this.customSort !== null || !this.perObjectFrustumCulled) {
    return base.call(this, renderer, scene, camera, geometry, material, ...rest);
  }
  const index = geometry.getIndex();
  const bytes = index === null ? 1 : index.array.BYTES_PER_ELEMENT;
  const info = this._instanceInfo;
  const shapes = this._geometryInfo;
  const starts = this._multiDrawStarts;
  const counts = this._multiDrawCounts;
  const indirect = this._indirectTexture.image.data;
  const at = spheres(this);
  toView.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse).multiply(this.matrixWorld);
  frustum.setFromProjectionMatrix(toView, camera.coordinateSystem, camera.reversedDepth);
  frustum.planes.forEach((pl, k) => planes.set([pl.normal.x, pl.normal.y, pl.normal.z, pl.constant], k * 4));
  const p = planes;
  const sort = this.sortObjects;
  if (sort) {
    toLocal.copy(this.matrixWorld).invert();
    eye.setFromMatrixPosition(camera.matrixWorld).applyMatrix4(toLocal);
    ahead.set(0, 0, -1).transformDirection(camera.matrixWorld).transformDirection(toLocal);
    if (depth.length < info.length) depth = new Float64Array(info.length);
  }
  order.length = 0;
  let drawn = 0;
  for (let i = 0, n = info.length; i < n; i++) {
    const it = info[i];
    if (!it.active || !it.visible) continue;
    const j = i * 4;
    const x = at[j];
    const y = at[j + 1];
    const z = at[j + 2];
    const r = -at[j + 3];
    if (p[0] * x + p[1] * y + p[2] * z + p[3] < r || p[4] * x + p[5] * y + p[6] * z + p[7] < r || p[8] * x + p[9] * y + p[10] * z + p[11] < r) continue;
    if (p[12] * x + p[13] * y + p[14] * z + p[15] < r || p[16] * x + p[17] * y + p[18] * z + p[19] < r || p[20] * x + p[21] * y + p[22] * z + p[23] < r) continue;
    if (sort) {
      // Nearest first, or for see-through ones farthest first (as three.js).
      const d = (x - eye.x) * ahead.x + (y - eye.y) * ahead.y + (z - eye.z) * ahead.z;
      depth[i] = material.transparent ? -d : d;
      order.push(i);
    } else {
      const g = shapes[it.geometryIndex];
      starts[drawn] = g.start * bytes;
      counts[drawn] = g.count;
      indirect[drawn++] = i;
    }
  }
  if (sort) {
    // (A stable sort, as three.js's: parts as far away keep their order.)
    order.sort((a, b) => depth[a] - depth[b]);
    for (const i of order) {
      const g = shapes[info[i].geometryIndex];
      starts[drawn] = g.start * bytes;
      counts[drawn] = g.count;
      indirect[drawn++] = i;
    }
  }
  this._indirectTexture.needsUpdate = true;
  this._multiDrawCount = drawn;
  this._multiDrawBytesPerElement = bytes;
  this._visibilityChanged = false;
}
