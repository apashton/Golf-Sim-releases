// A piece of the page written only when what's to go in it has changed
// (docs/STEADY-FRAMES-PLAN.md 1.2a): the overlay over the picture and the
// course's side panel were written whole at every shot set up - twice, the
// club told and then the panel drawn - and each write has the page lay
// itself out again before the next thing measured on it (the green's
// switches over the picture, placeLook). The owner's round: the club told
// 20 ms a set-up, the panel 16, 49 and 66 at most.
//
// What was last written is kept with the element, and with it the nodes it
// made: written over by anything else since (a new first or last child, or
// a different number of them), it's written again - only an unchanged
// element is left alone.

const written = new WeakMap();

function same(el, html) {
  const w = written.get(el);
  return !!w && w.html === html && w.first === el.firstChild && w.last === el.lastChild && w.n === el.childNodes.length;
}
function keep(el, html) {
  written.set(el, { html, first: el.firstChild, last: el.lastChild, n: el.childNodes.length });
}

// el.innerHTML = html, unless that's what it holds already. True if written.
export function setHtml(el, html) {
  if (!el) return false;
  html = String(html ?? "");
  if (same(el, html)) return false;
  el.innerHTML = html;
  keep(el, html);
  return true;
}

// el.textContent = text, the same way (it reads back as it was written).
export function setText(el, text) {
  if (!el) return false;
  text = String(text ?? "");
  if (el.textContent === text) return false;
  el.textContent = text;
  return true;
}

// el[name] = value for a plain property that reads back as written (hidden,
// title): only when it's different.
export function setProp(el, name, value) {
  if (!el || el[name] === value) return false;
  el[name] = value;
  return true;
}

// An inline style, the same: kept as written, since the page may read it
// back in another form (a colour as rgb()).
const styled = new WeakMap();
export function setStyle(el, name, value) {
  if (!el) return false;
  const s = styled.get(el) ?? {};
  if (s[name] === value && el.style[name] === s.read?.[name]) return false;
  el.style[name] = value;
  s[name] = value;
  (s.read ??= {})[name] = el.style[name];
  styled.set(el, s);
  return true;
}

// A canvas drawn only when what it shows has changed: draw() runs if `key`
// isn't the one it was last drawn with, or the canvas has been sized again
// (which clears it). True if drawn.
const drawn = new WeakMap();
export function drawIfChanged(canvas, key, draw) {
  if (!canvas) return false;
  const was = drawn.get(canvas);
  if (was && was.key === key && was.w === canvas.width && was.h === canvas.height) return false;
  draw();
  drawn.set(canvas, { key, w: canvas.width, h: canvas.height });
  return true;
}
