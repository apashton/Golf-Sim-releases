// How long named methods of an object take between a start and a finish,
// without a line added among their calls: each is wrapped on the object
// itself for the while, and put back as it was after. For timing a shot's
// set-up part by part (course.js newPosition, sim/flightlog.mjs): its calls
// are held in order by older tests, and a stopwatch's laps between them
// would be changes to play code for a counter's sake.
//
// A wrapped method does exactly what it did, with the clock read before
// and after; one called from inside another timed one is the outer's time,
// not counted twice. Pure: given the clock.

const ORIGINAL = Symbol("timed call's own");

// Times `target`'s methods named in `parts` ({ method: part }) from now
// until done():
//   done(rest)  puts every method back and returns { part: ms } - with
//               `rest` (default "other") the time in none of them
export function timeCalls(target, parts, { now = () => performance.now() } = {}) {
  const from = now();
  const out = {};
  let depth = 0;
  const put = [];
  for (const [method, part] of Object.entries(parts ?? {})) {
    let fn = target?.[method];
    // (One left wrapped by a timing that never finished: its own taken.)
    if (typeof fn === "function" && fn[ORIGINAL]) {
      const left = fn;
      fn = left[ORIGINAL].fn;
      if (left[ORIGINAL].own) target[method] = fn;
      else delete target[method];
    }
    if (typeof fn !== "function") continue;
    const own = Object.prototype.hasOwnProperty.call(target, method);
    const wrapper = function (...args) {
      if (depth > 0) return fn.apply(this, args);
      depth++;
      const t = now();
      try {
        return fn.apply(this, args);
      } finally {
        depth--;
        out[part] = (out[part] ?? 0) + Math.max(0, now() - t);
      }
    };
    wrapper[ORIGINAL] = { fn, own };
    target[method] = wrapper;
    put.push([method, wrapper, fn, own]);
  }
  return {
    done(rest = "other") {
      for (const [method, wrapper, fn, own] of put) {
        if (target[method] !== wrapper) continue;
        if (own) target[method] = fn;
        else delete target[method];
      }
      const timed = Object.values(out).reduce((a, v) => a + v, 0);
      out[rest] = (out[rest] ?? 0) + Math.max(0, now() - from - timed);
      return out;
    },
  };
}
