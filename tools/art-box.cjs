// Measure the visible body of each built-in drawing and rebuild the
// POCKET_ART_BOX table at the end of js/sprites.js.
//
//     node tools/art-box.cjs           # print the boxes next to the table
//     node tools/art-box.cjs --write   # rewrite the table in js/sprites.js
//
// Run this after you change a drawing in js/sprites.js. A box is square and
// holds the longest side of the body plus one unit of pad on each side, so a
// drawing fills its box the way a cut file fills its own. Only the shapes the
// drawings use are handled: path (M, L, H, V, C, Q, Z and the relative forms),
// circle, ellipse, rect and line, with translate, rotate and scale.

const fs = require('fs');
const path = require('path');

const ROOT = path.dirname(__dirname);
const SPRITES = path.join(ROOT, 'js/sprites.js');
const PAD = 1;
const NUMBER = /-?\d*\.?\d+(?:e-?\d+)?/g;

/* ---------------------------------------------------------------- matrices */

// The matrix for a then b: b is applied first.
function mul(a, b) {
  return [
    a[0] * b[0] + a[2] * b[1], a[1] * b[0] + a[3] * b[1],
    a[0] * b[2] + a[2] * b[3], a[1] * b[2] + a[3] * b[3],
    a[0] * b[4] + a[2] * b[5] + a[4], a[1] * b[4] + a[3] * b[5] + a[5],
  ];
}

const apply = (m, p) => [m[0] * p[0] + m[2] * p[1] + m[4], m[1] * p[0] + m[3] * p[1] + m[5]];

function parseTransform(s) {
  let m = [1, 0, 0, 1, 0, 0];
  const re = /(translate|rotate|scale|matrix)\s*\(([^)]*)\)/g;
  let t;
  while ((t = re.exec(s))) {
    const n = (t[2].match(NUMBER) || []).map(Number);
    let op;
    if (t[1] === 'translate') op = [1, 0, 0, 1, n[0] || 0, n[1] || 0];
    else if (t[1] === 'scale') op = [n[0], 0, 0, n[1] === undefined ? n[0] : n[1], 0, 0];
    else if (t[1] === 'matrix') op = n.slice(0, 6);
    else {
      const r = (n[0] || 0) * Math.PI / 180;
      const rot = [Math.cos(r), Math.sin(r), -Math.sin(r), Math.cos(r), 0, 0];
      // rotate(angle cx cy) turns about that point.
      op = n.length > 2
        ? mul(mul([1, 0, 0, 1, n[1], n[2]], rot), [1, 0, 0, 1, -n[1], -n[2]])
        : rot;
    }
    m = mul(m, op);
  }
  return m;
}

/* ------------------------------------------------------------------- shapes */

function grow(b, x, y) {
  if (x < b[0]) b[0] = x;
  if (y < b[1]) b[1] = y;
  if (x > b[2]) b[2] = x;
  if (y > b[3]) b[3] = y;
}

// Box of one cubic curve: its two ends and the points where it turns.
function curve(p0, p1, p2, p3, out) {
  grow(out, p0[0], p0[1]);
  grow(out, p3[0], p3[1]);
  for (const ax of [0, 1]) {
    const a = -p0[ax] + 3 * p1[ax] - 3 * p2[ax] + p3[ax];
    const b = 2 * (p0[ax] - 2 * p1[ax] + p2[ax]);
    const c = p1[ax] - p0[ax];
    const roots = [];
    if (Math.abs(a) < 1e-9) {
      if (Math.abs(b) > 1e-9) roots.push(-c / b);
    } else {
      const d = b * b - 4 * a * c;
      if (d >= 0) {
        const s = Math.sqrt(d);
        roots.push((-b + s) / (2 * a), (-b - s) / (2 * a));
      }
    }
    for (const t of roots) {
      if (!(t > 0 && t < 1)) continue;
      const u = 1 - t;
      grow(out,
        u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
        u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]);
    }
  }
}

function pathBox(d, m, out) {
  const tok = d.match(/[MmLlHhVvCcSsQqTtAaZz]|-?\d*\.?\d+(?:e-?\d+)?/g) || [];
  let i = 0, cur = [0, 0], start = [0, 0], cmd = '';
  const num = () => parseFloat(tok[i++]);
  // Points stay in the shape's own frame; the matrix is applied at the end.
  const point = (x, y) => (cmd === cmd.toLowerCase() ? [cur[0] + x, cur[1] + y] : [x, y]);
  const put = (p) => { const q = apply(m, p); grow(out, q[0], q[1]); };
  const curveTo = (p1, p2, end) => curve(apply(m, cur), apply(m, p1), apply(m, p2), apply(m, end), out);
  while (i < tok.length) {
    if (/[A-Za-z]/.test(tok[i])) cmd = tok[i++];
    const c = cmd.toUpperCase();
    if (c === 'Z') { cur = start; continue; }
    if (c === 'M') {
      const p = point(num(), num());
      cur = start = p;
      put(p);
      cmd = cmd === 'm' ? 'l' : 'L';
      continue;
    }
    if (c === 'L') { const p = point(num(), num()); put(p); cur = p; continue; }
    if (c === 'H') { const p = point(num(), cmd === 'h' ? 0 : cur[1]); put(p); cur = p; continue; }
    if (c === 'V') { const p = point(cmd === 'v' ? 0 : cur[0], num()); put(p); cur = p; continue; }
    if (c === 'C') {
      const p1 = point(num(), num()), p2 = point(num(), num()), end = point(num(), num());
      curveTo(p1, p2, end);
      cur = end;
      continue;
    }
    if (c === 'Q') {
      const q = point(num(), num()), end = point(num(), num());
      // A quadratic is the cubic whose control points sit two thirds along.
      curveTo([cur[0] + 2 / 3 * (q[0] - cur[0]), cur[1] + 2 / 3 * (q[1] - cur[1])],
        [end[0] + 2 / 3 * (q[0] - end[0]), end[1] + 2 / 3 * (q[1] - end[1])], end);
      cur = end;
      continue;
    }
    throw new Error('unsupported path command ' + c + ' in ' + d.slice(0, 40));
  }
  return out;
}

const attrs = (s) => Object.fromEntries(
  [...s.matchAll(/([\w-]+)="([^"]*)"/g)].map((m) => [m[1], m[2]]));
const num = (a, k, d) => (a[k] === undefined ? d : parseFloat(a[k]));

function shapeBox(tag, a, m) {
  if (tag === 'circle' || tag === 'ellipse') {
    const c = apply(m, [num(a, 'cx', 0), num(a, 'cy', 0)]);
    const rx = tag === 'circle' ? num(a, 'r', 0) : num(a, 'rx', 0);
    const ry = tag === 'circle' ? num(a, 'r', 0) : num(a, 'ry', 0);
    const hw = Math.hypot(m[0] * rx, m[2] * ry);
    const hh = Math.hypot(m[1] * rx, m[3] * ry);
    return [c[0] - hw, c[1] - hh, c[0] + hw, c[1] + hh];
  }
  if (tag === 'rect') {
    const x = num(a, 'x', 0), y = num(a, 'y', 0);
    const w = num(a, 'width', 0), h = num(a, 'height', 0);
    const p = [[x, y], [x + w, y], [x, y + h], [x + w, y + h]].map((q) => apply(m, q));
    return [Math.min(...p.map((q) => q[0])), Math.min(...p.map((q) => q[1])),
      Math.max(...p.map((q) => q[0])), Math.max(...p.map((q) => q[1]))];
  }
  if (tag === 'line') {
    const p = [[num(a, 'x1'), num(a, 'y1')], [num(a, 'x2'), num(a, 'y2')]].map((q) => apply(m, q));
    return [Math.min(p[0][0], p[1][0]), Math.min(p[0][1], p[1][1]),
      Math.max(p[0][0], p[1][0]), Math.max(p[0][1], p[1][1])];
  }
  if (tag === 'path') return pathBox(a.d, m, [Infinity, Infinity, -Infinity, -Infinity]);
  throw new Error('unsupported shape ' + tag);
}

// Box of everything the drawing puts on the screen, stroke included.
function inkBox(svg) {
  const out = [Infinity, Infinity, -Infinity, -Infinity];
  const stack = [[1, 0, 0, 1, 0, 0]];
  const re = /<(\/?)(\w+)([^>]*)>/g;
  let t;
  while ((t = re.exec(svg))) {
    const [, close, tag, rest] = t;
    if (close) { stack.pop(); continue; }
    const a = attrs(rest);
    const m = a.transform ? mul(stack[stack.length - 1], parseTransform(a.transform)) : stack[stack.length - 1];
    if (tag === 'g') { stack.push(m); continue; }
    const b = shapeBox(tag, a, m);
    const sw = a.stroke && a.stroke !== 'none' ? num(a, 'stroke-width', 1) : 0;
    grow(out, b[0] - sw / 2, b[1] - sw / 2);
    grow(out, b[2] + sw / 2, b[3] + sw / 2);
  }
  return out;
}

/* --------------------------------------------------------------------- main */

const round = (v) => (Math.round(v * 100) / 100).toFixed(2);

function boxFor(svg) {
  const b = inkBox(svg);
  const w = b[2] - b[0], h = b[3] - b[1];
  const side = Math.max(w, h) + 2 * PAD;
  // Centre the square on the body.
  return [b[0] - (side - w) / 2, b[1] - (side - h) / 2, side, side].map(round).join(' ');
}

function main() {
  const src = fs.readFileSync(SPRITES, 'utf8');
  const win = {};
  new Function('window', src)(win);
  const art = win.POCKET_ART;
  const live = win.POCKET_ART_BOX || {};
  const write = process.argv.includes('--write');

  const table = {};
  for (const key of Object.keys(art)) {
    table[key] = boxFor(art[key]);
    const old = live[key];
    let note = 'new';
    if (old) {
      const change = Number(table[key].split(' ')[2]) - Number(old.split(' ')[2]);
      note = 'was ' + old + '  ' + (change >= 0 ? '+' : '') + change.toFixed(2);
    }
    console.log('%s  %s  %s', key.padEnd(20), table[key].padEnd(26), note);
  }
  if (!write) {
    console.log('\nRun with --write to put these boxes in js/sprites.js.');
    return;
  }
  const head = 'window.POCKET_ART_BOX = {';
  const start = src.indexOf(head);
  const end = src.indexOf('};', start);
  if (start < 0 || end < 0) throw new Error('POCKET_ART_BOX table not found in js/sprites.js');
  const rows = Object.keys(table).map((k) => "  " + k + ": '" + table[k] + "',").join('\n');
  // Write beside the file and rename, so a failed write cannot leave it half done.
  const next = SPRITES + '.new';
  fs.writeFileSync(next, src.slice(0, start + head.length) + '\n' + rows + '\n' + src.slice(end));
  fs.renameSync(next, SPRITES);
  console.log('\nWrote ' + Object.keys(table).length + ' boxes to js/sprites.js.');
}

main();
