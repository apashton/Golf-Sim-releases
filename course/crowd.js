// Last One Holing: the made-up golfers' shots on the hole, drawn (docs/LAST-
// ONE-HOLING-PLAN.md, *Drawing everyone's shots*). Every shot of the hole is
// worked out as it opens (sim/knockoutshots.mjs, from the round's seed), and
// all of their lines are one mesh: each point carries its player's colour
// and the moment the ball gets there, and the shader hides what's later than
// now - so one clock draws every line, nothing's done for each player each
// frame, and it's one draw call however many play. Their balls are one
// InstancedMesh. Kept out of look/tracer.js: a code change to a file in
// LOOK_FILES (tools/lookstamp.mjs) means retaking the loading pictures.
//
// More than 10 left: everyone else's line at a quarter strength, in their own
// colour, gone five seconds after their ball stops; whoever you're watching
// at full strength. 10 or fewer: as any round's tracers - the newest bright,
// the ones before it faint, there for the whole hole.
// Part of CourseMode (course.js), split out of it: these methods are
// added to CourseMode.prototype there and run with `this` the course.

import * as THREE from "three";
import { toWorld } from "../scenery.js";
import { TRACER_STYLES, LOOKS } from "../sim/tracer.mjs";
import { PLAYER_COLOURS } from "../sim/players.mjs";
import { madeUpShots, ballAt, flightPoints } from "../sim/knockoutshots.mjs";
import { seededRand } from "../sim/knockout.mjs";
import { BALL_R } from "../course.js";
import { smoothstep } from "../sim/mathutil.mjs";
import { REAL_BALL_R } from "../sim/ballsize.mjs";

export const CROWD = { strength: 0.25, friend: 0.6, full: 10, linger: 5, faint: LOOKS.faint.opacity, last: LOOKS.last.opacity, far: 12, green: 60, cup: 15, ease: 30, most: 12 };
// Points along each flight, and round each point (a hair-thin tube, pushed
// out in the shader by its distance from the camera, as a tracer is).
const ALONG = 20;
const ROUND = 3;
const f = (v, n = 5) => Number(v).toFixed(n);

// A made-up golfer's colour: any player colour but the first, which is yours.
export const crowdColour = (i) => PLAYER_COLOURS[1 + (i % (PLAYER_COLOURS.length - 1))];

// How much bigger than a real ball another golfer's ball is drawn (its
// mesh is a real ball's size, REAL_BALL_R). Down the hole it's drawn as a
// tracked ball is (BALL_R, a little larger than life) up close, growing
// with the distance so a far one can be followed (that size again for
// every CROWD.far metres, up to CROWD.most); near the cup (within CROWD.cup
// metres) it's a real ball's size, growing only every CROWD.green metres,
// so the balls round the hole look like balls beside it (the trailer's
// second take: still twice a real ball there while they were BALL_R).
// (Worked out when asked: course.js, where BALL_R is, imports this part.)
export const tracked = () => BALL_R / REAL_BALL_R;
export function crowdBallScale(far, fromCup) {
  const most = CROWD.most * tracked();
  const near = Math.min(most, Math.max(1, far / CROWD.green));
  const down = Math.min(most, Math.max(1, (far / CROWD.far) * tracked()));
  // (Eased between the two over CROWD.ease metres, so a ball rolling up
  // doesn't jump.)
  return near + (down - near) * smoothstep(CROWD.cup, CROWD.cup + CROWD.ease, fromCup);
}

// Everyone's tracers at full strength: you've holed out and are on the
// green till the hole closes.
export const crowdFull = (ko) => !!ko?.onGreen;

function crowdMaterial() {
  const s = TRACER_STYLES.air;
  const uniforms = { uNow: { value: 0 }, uStrength: { value: CROWD.strength }, uLinger: { value: CROWD.linger }, uFull: { value: -1 }, uFaint: { value: -1 } };
  const material = new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false });
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, uniforms);
    shader.vertexShader = shader.vertexShader
      .replace(
        "#include <common>",
        `#include <common>
        attribute float tAt; attribute float tEnd; attribute float tNext; attribute float pid;
        uniform float uNow; uniform float uStrength; uniform float uLinger; uniform float uFull; uniform float uFaint;
        varying float vShow; varying float vStrength; varying float tDepth;`,
      )
      .replace(
        "#include <begin_vertex>",
        `#include <begin_vertex>
        {
          float along = -(modelViewMatrix * vec4(transformed, 1.0)).z;
          transformed += normal * max(${f(s.min, 4)}, along * ${f(s.width)});
          vShow = (tAt <= uNow && uNow <= tEnd + uLinger) ? 1.0 : 0.0;
          // Watched: full strength. Ten or fewer left (uFaint above 0): the
          // newest shot bright, those before it faint.
          vStrength = abs(pid - uFull) < 0.5 ? ${f(CROWD.last, 2)} : (uFaint > 0.0 ? (uNow >= tNext ? uFaint : ${f(CROWD.last, 2)}) : uStrength);
        }`,
      )
      .replace("#include <project_vertex>", "#include <project_vertex>\ntDepth = -mvPosition.z;");
    shader.fragmentShader = shader.fragmentShader
      .replace("#include <common>", "#include <common>\nvarying float vShow; varying float vStrength; varying float tDepth;")
      .replace(
        "#include <opaque_fragment>",
        `if (vShow < 0.5) discard;
        diffuseColor.a *= vStrength * smoothstep(${f(s.near, 2)}, ${f(s.far, 2)}, tDepth) * (1.0 - ${f(1 - s.least, 3)} * smoothstep(${f(s.fadeFrom, 1)}, ${f(s.fadeTo, 1)}, tDepth));
        #include <opaque_fragment>`,
      );
  };
  material.userData.uniforms = uniforms;
  return material;
}

// One mesh of every flight's line: entries [{ colour, list (their shots,
// sim/knockoutshots.mjs's shape) }], each line's pid its place in entries.
function linesMesh(entries, heightAt) {
  const pos = [];
  const nor = [];
  const col = [];
  const tAt = [];
  const tEnd = [];
  const tNext = [];
  const pid = [];
  const index = [];
  const c = new THREE.Color();
  const v = new THREE.Vector3();
  const w = new THREE.Vector3();
  const side = new THREE.Vector3();
  const up = new THREE.Vector3();
  entries.forEach(({ colour, list }, n) => {
    c.set(colour);
    list.forEach((s, k) => {
      if (!s.air) return;
      const next = list[k + 1]?.t0 ?? 1e9;
      const pts = flightPoints(s, ALONG).map((q) => toWorld(q.at[0], heightAt(q.at[0], q.at[1]) + BALL_R + q.lift, q.at[1]));
      const base = pos.length / 3;
      pts.forEach((pt, i) => {
        // The way along here, and two ways across it.
        v.copy(pts[Math.min(i + 1, pts.length - 1)]).sub(pts[Math.max(i - 1, 0)]).normalize();
        side.set(-v.z, 0, v.x).normalize();
        if (side.lengthSq() < 0.5) side.set(1, 0, 0);
        up.crossVectors(side, v).normalize();
        for (let j = 0; j < ROUND; j++) {
          const a = (j / ROUND) * Math.PI * 2;
          w.copy(side).multiplyScalar(Math.cos(a)).addScaledVector(up, Math.sin(a));
          pos.push(pt.x, pt.y, pt.z);
          nor.push(w.x, w.y, w.z);
          col.push(c.r, c.g, c.b);
          tAt.push(s.t0 + (i / ALONG) * (s.t1 - s.t0));
          tEnd.push(s.t1);
          tNext.push(next);
          pid.push(n);
        }
      });
      for (let i = 0; i < ALONG; i++)
        for (let j = 0; j < ROUND; j++) {
          const a = base + i * ROUND + j;
          const b = base + i * ROUND + ((j + 1) % ROUND);
          index.push(a, b, a + ROUND, b, b + ROUND, a + ROUND);
        }
    });
  });
  const geo = new THREE.BufferGeometry();
  geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
  geo.setAttribute("normal", new THREE.Float32BufferAttribute(nor, 3));
  geo.setAttribute("color", new THREE.Float32BufferAttribute(col, 3));
  geo.setAttribute("tAt", new THREE.Float32BufferAttribute(tAt, 1));
  geo.setAttribute("tEnd", new THREE.Float32BufferAttribute(tEnd, 1));
  geo.setAttribute("tNext", new THREE.Float32BufferAttribute(tNext, 1));
  geo.setAttribute("pid", new THREE.Float32BufferAttribute(pid, 1));
  geo.setIndex(index);
  const lines = new THREE.Mesh(geo, crowdMaterial());
  lines.frustumCulled = false;
  lines.renderOrder = 3;
  return lines;
}

export class CourseCrowd {
  // The hole's made-up golfers' shots worked out and drawn, as it opens.
  // ko: the round's knockout (course/knockout.js).
  crowdBuild(ko) {
    this.crowdDrop(ko);
    const r = this.round;
    const room = ko.room;
    const H = room.hole;
    // (Nearest the pin: one tee shot each, said in the list, not drawn.)
    if (!H || !r?.hole || H.pin) return;
    const tee = this.teeAt();
    const pin = [r.hole.cup.x, r.hole.cup.z];
    const players = room.field.filter((p) => !p.real && H.at[p.id]);
    const shots = new Map();
    players.forEach((p) => {
      const a = H.at[p.id];
      const n = room.field.indexOf(p);
      const all = madeUpShots({ gross: a.gross, hcp: p.index, path: r.hole.path, tee, pin, opens: H.opens, first: a.first, each: a.each, rand: seededRand((room.seed ^ Math.imul(room.h + 101, 0x85ebca6b) ^ Math.imul(n + 7, 0xc2b2ae35)) >>> 0) });
      // Out of time: only the strokes struck in it.
      shots.set(p.id, a.plannedLate ? all.filter((s) => s.t0 <= a.deadline) : all);
    });
    // One mesh of every flight's line.
    const lines = linesMesh(players.map((p) => ({ colour: crowdColour(room.field.indexOf(p)), list: shots.get(p.id) })), (x, z) => this.heightAt(x, z));
    lines.name = "crowd-lines";
    // Friends playing with you (course/knockoutnet.js): their shots come as
    // they're struck - drawn as they come (crowdFriendShot), each ball
    // after the made-up golfers' in the balls' mesh.
    const friends = room.field.filter((p) => p.real && p.id !== ko.me && H.at[p.id]);
    for (const p of friends) shots.set(p.id, []);
    const all = [...players, ...friends];
    // Their balls: one InstancedMesh, no sticks, no shadows.
    const balls = new THREE.InstancedMesh(new THREE.SphereGeometry(REAL_BALL_R, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff }), Math.max(1, all.length));
    balls.name = "crowd-balls";
    balls.frustumCulled = false;
    all.forEach((p, n) => balls.setColorAt(n, new THREE.Color(crowdColour(room.field.indexOf(p))).lerp(new THREE.Color(0xffffff), 0.5)));
    this.world.add(lines, balls);
    // (The order players are in the mesh: pid.)
    ko.crowd = { h: room.h, opens: H.opens, hole: r.hole, lines, balls, players: all.map((p) => p.id), shots, friends: friends.map((p) => p.id), friendLines: null };
  }

  // A friend's shot, struck on their bay (course/knockoutnet.js): theirs
  // drawn again with it - one small mesh of only friends' lines, at a
  // strength between the crowd's and your own.
  crowdFriendShot(ko, id, shot) {
    const c = ko.crowd;
    const list = c?.shots.get(id);
    if (!list || !c.friends.includes(id)) return;
    if (list.some((s) => s.k === shot.k)) return;
    list.push(shot);
    list.sort((a, b) => a.t0 - b.t0);
    if (c.friendLines) this.dropMesh(c.friendLines);
    const field = ko.room.field;
    c.friendLines = linesMesh(c.friends.map((f) => ({ colour: crowdColour(field.findIndex((p) => p.id === f)), list: c.shots.get(f) })), (x, z) => this.heightAt(x, z));
    c.friendLines.name = "crowd-friends";
    c.friendLines.material.userData.uniforms.uStrength.value = CROWD.friend;
    this.world.add(c.friendLines);
  }

  dropMesh(m) {
    m.parent?.remove(m);
    m.geometry.dispose();
    m.material.dispose();
  }

  crowdDrop(ko) {
    const c = ko?.crowd;
    if (!c) return;
    if (c.friendLines) this.dropMesh(c.friendLines);
    for (const m of [c.lines, c.balls]) {
      m.parent?.remove(m);
      m.geometry.dispose();
      m.material.dispose();
    }
    ko.crowd = null;
  }

  // Where a made-up golfer's ball is now, in the world, and how it's going
  // ({ pos, flying, holed, at, shot }), or null.
  crowdBall(ko, id, t, out = new THREE.Vector3()) {
    const shots = ko.crowd?.shots.get(id);
    if (!shots?.length) return null;
    const b = ballAt(shots, t);
    toWorld(b.at[0], this.heightAt(b.at[0], b.at[1]) + REAL_BALL_R + b.lift, b.at[1], out);
    return { pos: out, ...b, shots };
  }

  // A frame: the lines' clock, and the balls where they are. t: the
  // referee's time; watched: who's watched (their line at full strength).
  crowdStep(ko, t, watched = null) {
    const c = ko.crowd;
    if (!c) return;
    const left = ko.room.field.filter((p) => p.out == null || p.out === ko.room.h).length;
    const u = c.lines.material.userData.uniforms;
    u.uNow.value = t;
    u.uFull.value = watched ? c.players.indexOf(watched) : -1;
    // Ten or fewer: as any round's tracers, there all hole; more: faint, and
    // gone a while after their ball stops.
    const few = left <= CROWD.full;
    // Holed out and watching the green (course/knockout.js knockoutOnGreen):
    // everyone's tracers as a round's are, at full strength and there all
    // hole (the owner, 20 December 2026: "once you've holed out yourself
    // and you're just viewing the green ... give them the full strength
    // rather than making them translucent").
    const full = crowdFull(ko);
    u.uStrength.value = full ? CROWD.last : CROWD.strength;
    u.uFaint.value = full ? CROWD.last : few ? CROWD.faint : -1;
    u.uLinger.value = full || few ? 1e6 : CROWD.linger;
    if (c.friendLines) {
      const fu = c.friendLines.material.userData.uniforms;
      fu.uNow.value = t;
      fu.uFull.value = watched ? c.friends.indexOf(watched) : -1;
      fu.uStrength.value = full ? CROWD.last : CROWD.friend;
      fu.uFaint.value = u.uFaint.value;
      fu.uLinger.value = u.uLinger.value;
    }
    const H = ko.room.hole;
    const cup = c.hole.cup;
    const m = new THREE.Matrix4();
    const v = new THREE.Vector3();
    const s = new THREE.Vector3();
    const q = new THREE.Quaternion();
    c.players.forEach((id, n) => {
      const b = this.crowdBall(ko, id, t, v);
      // (A friend's ball is in once the referee says so: their shots so far
      // aren't all of their hole.)
      const holed = c.friends.includes(id) ? !!H?.at[id]?.done : b?.holed;
      const gone = !b || holed || (ko.room.field.find((p) => p.id === id)?.out ?? ko.room.h) < ko.room.h;
      // Bigger far off, as a friend's ball is, so it can be followed - but
      // its own size near the cup, where balls sit beside the hole and are
      // seen beside it (on the trailer's film they were far too big there).
      const k = gone ? 0 : crowdBallScale(v.distanceTo(this.camera.position), b ? Math.hypot(b.at[0] - cup.x, b.at[1] - cup.z) : 99);
      m.compose(v, q, s.setScalar(k));
      c.balls.setMatrixAt(n, m);
    });
    c.balls.instanceMatrix.needsUpdate = true;
  }
}
