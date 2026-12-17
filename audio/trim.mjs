// A struck sound's recording starts where the strike does. Some of the
// game's clips (and could be players' own) have something before it - one
// of the putter's has a fifth of a second of the stroke coming through
// before the tock - so it was heard after the ball had gone. Found
// filming the launch films with the game's own sound (tools/filmsound.mjs),
// 12 December 2026.

// The kinds of sound that are one sharp moment of contact, heard as it
// happens: the club's strike and the ball into the cup. (Landings, trees
// and splashes swell or bounce, and calls, beds and the crowd are as they
// were recorded: left whole.)
export const STRUCK = /^(strike-|cup$)/;

// The sample where a recording's strike starts: the first that reaches
// share of its loudest (a quarter: well above any lead-in, well below the
// hit), less a few milliseconds so its attack is kept whole. 0 when that's
// within least of the start: it starts at once.
export function soundStart(channels, rate, { share = 0.25, lead = 0.004, least = 0.01 } = {}) {
  let peak = 0;
  for (const data of channels) for (let i = 0; i < data.length; i++) peak = Math.max(peak, Math.abs(data[i]));
  if (!peak) return 0;
  const level = peak * share;
  let first = Infinity;
  for (const data of channels) {
    for (let i = 0; i < data.length && i < first; i++) {
      if (Math.abs(data[i]) >= level) {
        first = i;
        break;
      }
    }
  }
  const start = Math.max(0, first - Math.round(lead * rate));
  return start < least * rate ? 0 : start;
}
