// Draws public/textures/contour-field.svg: the wood-grain rings that run the
// full length of the home page. The page is treated as a height map, one
// screen-width wide and FIELD_H widths tall. A main peak sits on the
// dragonfly and a few lower hills sit further down, so the rings radiate
// from the dragonfly and then flow around the later photos. Contour lines of
// one height map never cross, so it reads as one continuous drawing.
//
// Run: node scripts/contour-field.mjs

import { writeFileSync } from "node:fs";

const W = 720; // viewBox width; the page scales it to the screen width
const FIELD_H = 5.2; // height in widths
const H = Math.round(W * FIELD_H);
const STEP = 4; // sampling grid, in viewBox units
const SPACING = 0.028; // height between rings, in widths (about 40px at 1440)

// Where the dragonfly's thorax lands on the home page, in widths: about
// 22% across and 0.59 widths down on desktop.
const PEAKS = [
  { x: 0.223, y: 0.59, h: 0 },
  { x: 0.82, y: 1.75, h: -0.88 },
  { x: 0.12, y: 2.9, h: -1.75 },
  { x: 0.7, y: 3.9, h: -2.55 },
  { x: 0.3, y: 4.8, h: -3.4 },
];

// Seeded gradient noise.
let seed = 7;
const rand = () => ((seed = (seed * 1103515245 + 12345) >>> 0) / 2 ** 32);
const perm = Array.from({ length: 256 }, (_, i) => i);
for (let i = 255; i > 0; i--) {
  const j = Math.floor(rand() * (i + 1));
  [perm[i], perm[j]] = [perm[j], perm[i]];
}
const grads = perm.map(() => {
  const a = rand() * Math.PI * 2;
  return [Math.cos(a), Math.sin(a)];
});
const fade = (t) => t * t * t * (t * (t * 6 - 15) + 10);
const g = (ix, iy) => grads[(perm[ix & 255] + iy) & 255];
const noise = (x, y) => {
  const x0 = Math.floor(x), y0 = Math.floor(y);
  const fx = x - x0, fy = y - y0;
  const dot = (ix, iy) => {
    const [gx, gy] = g(ix, iy);
    return gx * (x - ix) + gy * (y - iy);
  };
  const u = fade(fx), v = fade(fy);
  const a = dot(x0, y0) + u * (dot(x0 + 1, y0) - dot(x0, y0));
  const b = dot(x0, y0 + 1) + u * (dot(x0 + 1, y0 + 1) - dot(x0, y0 + 1));
  return a + v * (b - a);
};

// Smooth maximum, so where two hills meet the rings bend instead of kinking.
const smax = (a, b, k = 0.06) => {
  const m = Math.max(a, b);
  return m + k * Math.log(Math.exp((a - m) / k) + Math.exp((b - m) / k));
};

const field = (px, py) => {
  // In widths.
  let x = px / W, y = py / W;
  // Warp the plane so the rings wobble like grain rather than circles.
  const wx = noise(x * 2.2, y * 2.2) * 0.09 + noise(x * 6, y * 6) * 0.018;
  const wy = noise(x * 2.2 + 31.7, y * 2.2 + 11.3) * 0.09 + noise(x * 6 + 9.1, y * 6 + 4.4) * 0.018;
  x += wx;
  y += wy;
  let f = -Infinity;
  for (const p of PEAKS) {
    // A cone gives evenly spaced rings; flattening the top keeps the centre open.
    const d = Math.hypot((x - p.x) * 1.15, y - p.y);
    const cone = p.h - Math.sqrt(d * d + 0.0009);
    f = f === -Infinity ? cone : smax(f, cone);
  }
  return f + noise(x * 14, y * 14) * 0.0025;
};

// Sample the grid.
const cols = Math.ceil(W / STEP) + 1;
const rows = Math.ceil(H / STEP) + 1;
const vals = new Float64Array(cols * rows);
let lo = Infinity, hi = -Infinity;
for (let j = 0; j < rows; j++)
  for (let i = 0; i < cols; i++) {
    const v = field(i * STEP, j * STEP);
    vals[j * cols + i] = v;
    if (v < lo) lo = v;
    if (v > hi) hi = v;
  }

// Marching squares for one level, then chain the segments into polylines.
const trace = (level) => {
  const pt = (i0, j0, i1, j1) => {
    const a = vals[j0 * cols + i0], b = vals[j1 * cols + i1];
    const t = (level - a) / (b - a);
    return [(i0 + (i1 - i0) * t) * STEP, (j0 + (j1 - j0) * t) * STEP];
  };
  // Edge keys: horizontal edge (i,j)-(i+1,j) = "h i j", vertical = "v i j".
  const segs = [];
  for (let j = 0; j < rows - 1; j++)
    for (let i = 0; i < cols - 1; i++) {
      const tl = vals[j * cols + i] > level, tr = vals[j * cols + i + 1] > level;
      const br = vals[(j + 1) * cols + i + 1] > level, bl = vals[(j + 1) * cols + i] > level;
      const c = (tl ? 8 : 0) | (tr ? 4 : 0) | (br ? 2 : 0) | (bl ? 1 : 0);
      if (c === 0 || c === 15) continue;
      const T = [`h${i},${j}`, () => pt(i, j, i + 1, j)];
      const R = [`v${i + 1},${j}`, () => pt(i + 1, j, i + 1, j + 1)];
      const B = [`h${i},${j + 1}`, () => pt(i, j + 1, i + 1, j + 1)];
      const L = [`v${i},${j}`, () => pt(i, j, i, j + 1)];
      const table = {
        1: [[L, B]], 2: [[B, R]], 3: [[L, R]], 4: [[T, R]], 5: [[L, T], [B, R]],
        6: [[T, B]], 7: [[L, T]], 8: [[L, T]], 9: [[T, B]], 10: [[T, R], [L, B]],
        11: [[T, R]], 12: [[L, R]], 13: [[B, R]], 14: [[L, B]],
      };
      for (const s of table[c]) segs.push(s);
    }
  const byKey = new Map();
  const pos = new Map();
  segs.forEach((s, n) => {
    for (const [k, f] of s) {
      if (!byKey.has(k)) byKey.set(k, []);
      byKey.get(k).push(n);
      if (!pos.has(k)) pos.set(k, f());
    }
  });
  const used = new Uint8Array(segs.length);
  const lines = [];
  for (let n = 0; n < segs.length; n++) {
    if (used[n]) continue;
    used[n] = 1;
    const chain = [segs[n][0][0], segs[n][1][0]];
    for (const dir of [1, -1]) {
      for (;;) {
        const end = dir === 1 ? chain[chain.length - 1] : chain[0];
        const next = (byKey.get(end) || []).find((m) => !used[m]);
        if (next === undefined) break;
        used[next] = 1;
        const [a, b] = segs[next];
        const other = a[0] === end ? b[0] : a[0];
        if (dir === 1) chain.push(other);
        else chain.unshift(other);
      }
    }
    lines.push(chain.map((k) => pos.get(k)));
  }
  return lines;
};

// Ramer–Douglas–Peucker, to keep the file small.
const simplify = (p, eps) => {
  if (p.length < 3) return p;
  // A closed ring starts and ends on the same point: simplify it in halves.
  const [fx, fy] = p[0], [lx, ly] = p[p.length - 1];
  if (Math.hypot(fx - lx, fy - ly) < 1e-6) {
    const mid = Math.floor(p.length / 2);
    return simplify(p.slice(0, mid + 1), eps).slice(0, -1).concat(simplify(p.slice(mid), eps));
  }
  const [ax, ay] = p[0], [bx, by] = p[p.length - 1];
  const dx = bx - ax, dy = by - ay, len = Math.hypot(dx, dy) || 1;
  let max = 0, idx = 0;
  for (let i = 1; i < p.length - 1; i++) {
    const d = Math.abs(dy * p[i][0] - dx * p[i][1] + bx * ay - by * ax) / len;
    if (d > max) (max = d), (idx = i);
  }
  if (max <= eps) return [p[0], p[p.length - 1]];
  return simplify(p.slice(0, idx + 1), eps).slice(0, -1).concat(simplify(p.slice(idx), eps));
};

const r = (v) => Math.round(v * 10) / 10;
const paths = [];
for (let level = hi - SPACING * 0.5; level > lo; level -= SPACING) {
  for (const line of trace(level)) {
    if (line.length < 4) continue;
    const s = simplify(line, 0.35);
    let d = `M${r(s[0][0])} ${r(s[0][1])}`;
    for (let i = 1; i < s.length; i++) d += `L${r(s[i][0])} ${r(s[i][1])}`;
    paths.push(d);
  }
}

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" fill="none" stroke="#000" stroke-width=".55"><path d="${paths.join("")}"/></svg>\n`;
writeFileSync(new URL("../public/textures/contour-field.svg", import.meta.url), svg);
console.log(`${paths.length} lines, ${(svg.length / 1024).toFixed(0)} KB, ${W}×${H}`);
