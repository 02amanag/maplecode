/**
 * Generates the site's original artwork as flat hairline SVGs:
 *
 *   public/generated/blog/<slug>.svg        1600x1000
 *   public/generated/industries/<slug>.svg   900x1125
 *
 * Everything is drawn from the slug — no external source, no stock imagery, no
 * licence to track.
 *
 * Direction: the same hairline language as the BranchRail signature, on bone,
 * drawn in ink with one or two lines lifted into the accent red. No gradients,
 * no blur, no grain (docs/BRAND-UI-REVAMP.md §2.3).
 *
 * Twenty-two composition families, picked for the post's category so the
 * drawing has something to do with the subject — a waveform on a latency post,
 * a ledger on a payments post. Within a category the families are dealt
 * round-robin, so a category never repeats a shape until its pool runs out.
 * The first version had six families and the repetition was obvious.
 *
 *   node scripts/generate-art.mjs
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const BLOG_DIR = new URL("../src/content/blog/", import.meta.url).pathname;
const BLOG_OUT = new URL("../public/generated/blog/", import.meta.url).pathname;
const IND_OUT = new URL("../public/generated/industries/", import.meta.url).pathname;

/* --- palette, mirroring src/app/globals.css --- */
const CANVAS = "#F8F5F0";
const CANVAS_2 = "#EFEAE2";
const INK = "#1C1618";
const ACCENT = "#C4281E";
const RUST = "#C2432C";

/** Deterministic 32-bit hash so a slug always yields the same drawing. */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Seeded PRNG (mulberry32). */
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const n = (v) => Math.round(v * 10) / 10;
const line = (d, stroke, w = 1, opacity = 1) =>
  `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" opacity="${opacity}"/>`;
const dot = (x, y, r, fill, opacity = 1) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${r}" fill="${fill}" opacity="${opacity}"/>`;
const ring = (x, y, r, stroke, w = 1) =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="none" stroke="${stroke}" stroke-width="${w}"/>`;
const box = (x, y, w, h, stroke, opacity = 1, fill = "none") =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" stroke="${stroke}" stroke-width="1" opacity="${opacity}"/>`;

/* ------------------------------------------------------------------ */
/* scaffold and annotation                                             */
/*                                                                     */
/* Drawn under and over every family. The families alone read as single */
/* diagrams; the scaffold gives them the density of a working drawing —  */
/* a measured sheet with marks on it — without adding another colour.    */
/* ------------------------------------------------------------------ */

/** Faint plate: dotted field, registration corners, an edge ladder. */
function scaffold(w, h, rand) {
  const out = [];
  const inset = Math.min(w, h) * 0.045;

  // dotted measuring field
  const gx = w / 34;
  const gy = h / 21;
  for (let c = 1; c < 34; c++) {
    for (let r = 1; r < 21; r++) {
      const major = c % 5 === 0 && r % 5 === 0;
      out.push(dot(c * gx, r * gy, major ? 1.6 : 1.1, INK, major ? 0.26 : 0.15));
    }
  }

  // axis frame — the drawing sits inside a measured field, not on blank paper
  out.push(line(`M${n(w * 0.08)} ${n(h * 0.08)} V${n(h * 0.9)} H${n(w * 0.94)}`, INK, 1, 0.22));
  for (let i = 1; i < 8; i++) {
    const x = w * 0.08 + (i / 8) * w * 0.86;
    out.push(line(`M${n(x)} ${n(h * 0.9)} v6`, INK, 1, 0.2));
  }

  // registration corners
  const arm = Math.min(w, h) * 0.035;
  for (const [cx, cy, sx, sy] of [
    [inset, inset, 1, 1],
    [w - inset, inset, -1, 1],
    [inset, h - inset, 1, -1],
    [w - inset, h - inset, -1, -1],
  ]) {
    out.push(line(`M${n(cx)} ${n(cy + sy * arm)} V${n(cy)} H${n(cx + sx * arm)}`, INK, 1, 0.28));
  }

  // ladder of ticks down one edge, longer every fifth
  const ticks = 22;
  const edgeX = rand() > 0.5 ? w - inset * 1.6 : inset * 1.6;
  for (let i = 0; i <= ticks; i++) {
    const y = h * 0.12 + (i / ticks) * h * 0.76;
    const len = i % 5 === 0 ? 12 : 6;
    out.push(line(`M${n(edgeX)} ${n(y)} h${len}`, INK, 1, i % 5 === 0 ? 0.3 : 0.16));
  }

  return out;
}

/** Working marks laid over the diagram: brackets, leaders, hatch, crosshair. */
function annotations(w, h, rand) {
  const out = [];

  // measurement bracket along the foot
  const bx0 = w * (0.12 + rand() * 0.1);
  const bx1 = bx0 + w * (0.2 + rand() * 0.22);
  const by = h * 0.93;
  out.push(line(`M${n(bx0)} ${n(by - 7)} V${n(by)} H${n(bx1)} V${n(by - 7)}`, INK, 1, 0.35));
  out.push(line(`M${n((bx0 + bx1) / 2)} ${n(by)} v7`, INK, 1, 0.35));

  // a hatched block — the region under consideration
  const hx = w * (0.66 + rand() * 0.16);
  const hy = h * (0.12 + rand() * 0.1);
  const hw = w * 0.1;
  const hh = h * 0.09;
  out.push(box(hx, hy, hw, hh, INK, 0.28));
  for (let i = 0; i < 7; i++) {
    const t = (i + 1) / 8;
    out.push(line(`M${n(hx)} ${n(hy + hh * t)} L${n(hx + hw * t)} ${n(hy)}`, INK, 1, 0.16));
  }

  // leader line to a crosshair
  const cx = w * (0.18 + rand() * 0.16);
  const cy = h * (0.16 + rand() * 0.12);
  out.push(line(`M${n(cx)} ${n(cy)} l${n(w * 0.07)} ${n(-h * 0.05)} h${n(w * 0.06)}`, INK, 1, 0.3));
  out.push(line(`M${n(cx - 7)} ${n(cy)} h14 M${n(cx)} ${n(cy - 7)} v14`, ACCENT, 1, 0.75));
  out.push(ring(cx, cy, 9, ACCENT, 1));

  // a dashed guide across the sheet
  const gy2 = h * (0.28 + rand() * 0.44);
  const dashes = 26;
  for (let i = 0; i < dashes; i++) {
    const x = w * 0.06 + (i / dashes) * w * 0.88;
    out.push(line(`M${n(x)} ${n(gy2)} h${n(w * 0.014)}`, INK, 1, 0.14));
  }

  return out;
}

/* ------------------------------------------------------------------ */
/* composition families                                                */
/* ------------------------------------------------------------------ */

/** A spine that branches, and one branch that merges back. */
function branch(w, h, rand) {
  const out = [];
  const x = w * (0.3 + rand() * 0.12);
  out.push(line(`M${n(x)} ${n(h * 0.06)} V${n(h * 0.94)}`, INK, 1.25, 0.75));
  const count = 4 + Math.floor(rand() * 3);
  for (let i = 0; i < count; i++) {
    const y = h * (0.16 + (i * 0.66) / (count - 1));
    const dir = rand() > 0.3 ? 1 : -1;
    const reach = w * (0.16 + rand() * 0.26) * dir;
    const rise = h * (0.06 + rand() * 0.1) * (rand() > 0.5 ? -1 : 1);
    const hot = i === Math.floor(count / 2);
    out.push(line(
      `M${n(x)} ${n(y)} C${n(x + reach * 0.45)} ${n(y)} ${n(x + reach * 0.7)} ${n(y + rise * 0.6)} ${n(x + reach)} ${n(y + rise)}`,
      hot ? ACCENT : INK, 1, hot ? 1 : 0.5));
    out.push(dot(x, y, 3, hot ? ACCENT : INK));
    out.push(ring(x + reach, y + rise, 2.5, hot ? ACCENT : INK));
  }
  const my = h * 0.72;
  out.push(line(`M${n(x)} ${n(my)} C${n(x + w * 0.14)} ${n(my + h * 0.08)} ${n(x + w * 0.16)} ${n(h * 0.9)} ${n(x)} ${n(h * 0.94)}`, INK, 1, 0.4));
  return out;
}

/** A lattice with a path picked out through it. */
function lattice(w, h, rand) {
  const out = [];
  const cols = 7 + Math.floor(rand() * 4);
  const rows = 5 + Math.floor(rand() * 3);
  const gx = w / (cols + 1);
  const gy = h / (rows + 1);
  for (let c = 1; c <= cols; c++) out.push(line(`M${n(c * gx)} ${n(gy * 0.5)} V${n(h - gy * 0.5)}`, INK, 1, 0.12));
  for (let r = 1; r <= rows; r++) out.push(line(`M${n(gx * 0.5)} ${n(r * gy)} H${n(w - gx * 0.5)}`, INK, 1, 0.12));
  let px = Math.ceil(cols / 3);
  let py = Math.ceil(rows / 2);
  const picks = 3 + Math.floor(rand() * 3);
  for (let i = 0; i < picks; i++) {
    const nx = Math.max(1, Math.min(cols, px + (rand() > 0.5 ? 1 : -1) * (1 + Math.floor(rand() * 2))));
    const ny = Math.max(1, Math.min(rows, py + (rand() > 0.5 ? 1 : -1)));
    out.push(line(`M${n(px * gx)} ${n(py * gy)} H${n(nx * gx)} V${n(ny * gy)}`, i === 1 ? ACCENT : INK, 1.25, i === 1 ? 1 : 0.6));
    out.push(dot(px * gx, py * gy, 3, i === 1 ? ACCENT : INK));
    px = nx; py = ny;
  }
  out.push(ring(px * gx, py * gy, 4, ACCENT));
  return out;
}

/** Nested offset curves — leaf venation read as contour lines. */
function contour(w, h, rand) {
  const out = [];
  const cx = w * (0.5 + (rand() - 0.5) * 0.3);
  const cy = h * (0.5 + (rand() - 0.5) * 0.2);
  const rings = 7 + Math.floor(rand() * 5);
  for (let i = 0; i < rings; i++) {
    const t = i / rings;
    const rx = w * (0.06 + t * 0.4);
    const ry = h * (0.05 + t * 0.36) * (0.7 + rand() * 0.2);
    const hot = i === rings - 3;
    out.push(line(
      `M${n(cx - rx)} ${n(cy)} C${n(cx - rx)} ${n(cy - ry)} ${n(cx + rx)} ${n(cy - ry)} ${n(cx + rx)} ${n(cy)} C${n(cx + rx)} ${n(cy + ry)} ${n(cx - rx)} ${n(cy + ry)} ${n(cx - rx)} ${n(cy)} Z`,
      hot ? ACCENT : INK, 1, hot ? 0.9 : 0.22 + t * 0.2));
  }
  out.push(line(`M${n(cx)} ${n(h * 0.08)} V${n(h * 0.92)}`, INK, 1, 0.5));
  out.push(dot(cx, cy, 3.5, ACCENT));
  return out;
}

/** Strata, cut by one vertical. */
function strata(w, h, rand) {
  const out = [];
  const bands = 6 + Math.floor(rand() * 4);
  const hotBand = 1 + Math.floor(rand() * (bands - 2));
  for (let i = 0; i < bands; i++) {
    const y = h * (0.14 + (i * 0.72) / (bands - 1));
    const inset = w * (0.06 + rand() * 0.22);
    out.push(line(`M${n(inset)} ${n(y)} H${n(w - inset * (0.4 + rand() * 0.8))}`, i === hotBand ? ACCENT : INK, i === hotBand ? 1.25 : 1, i === hotBand ? 1 : 0.28));
    if (i === hotBand) out.push(dot(inset, y, 3, ACCENT));
  }
  const cut = w * (0.55 + rand() * 0.2);
  out.push(line(`M${n(cut)} ${n(h * 0.06)} V${n(h * 0.94)}`, INK, 1, 0.55));
  out.push(ring(cut, h * (0.14 + (hotBand * 0.72) / (bands - 1)), 5, ACCENT));
  return out;
}

/** Arcs around a node — orbits, or a dependency fan. */
function orbit(w, h, rand) {
  const out = [];
  const cx = w * (0.32 + rand() * 0.12);
  const cy = h * 0.5;
  const arcs = 5 + Math.floor(rand() * 4);
  for (let i = 0; i < arcs; i++) {
    const r = Math.min(w, h) * (0.12 + (i * 0.36) / arcs);
    const hot = i === arcs - 2;
    const sweep = 0.6 + rand() * 0.5;
    const a0 = -Math.PI * sweep;
    const a1 = Math.PI * sweep;
    out.push(line(`M${n(cx + r * Math.cos(a0))} ${n(cy + r * Math.sin(a0))} A${n(r)} ${n(r)} 0 ${sweep > 0.5 ? 1 : 0} 1 ${n(cx + r * Math.cos(a1))} ${n(cy + r * Math.sin(a1))}`, hot ? ACCENT : INK, 1, hot ? 0.95 : 0.25));
    out.push(ring(cx + r * Math.cos(a1), cy + r * Math.sin(a1), 2.5, hot ? ACCENT : INK));
  }
  out.push(line(`M${n(cx)} ${n(cy)} H${n(w * 0.94)}`, RUST, 1, 0.35));
  out.push(dot(cx, cy, 4, ACCENT));
  return out;
}

/** A stepped path — a pipeline, or a release moving forward. */
function step(w, h, rand) {
  const out = [];
  const steps = 4 + Math.floor(rand() * 3);
  let x = w * 0.1;
  let y = h * 0.78;
  const dx = (w * 0.8) / steps;
  const dy = (h * 0.5) / steps;
  const pts = [[x, y]];
  for (let i = 0; i < steps; i++) {
    out.push(line(`M${n(x)} ${n(y)} H${n(x + dx)}`, INK, 1, 0.5));
    out.push(line(`M${n(x + dx)} ${n(y)} V${n(y - dy)}`, i === steps - 2 ? ACCENT : INK, 1, i === steps - 2 ? 1 : 0.5));
    x += dx; y -= dy;
    pts.push([x, y]);
  }
  pts.forEach(([px, py], i) => out.push(i === pts.length - 1 ? dot(px, py, 4, ACCENT) : ring(px, py, 2.5, INK)));
  out.push(line(`M${n(w * 0.1)} ${n(h * 0.9)} H${n(w * 0.9)}`, INK, 1, 0.15));
  return out;
}

/** A signal trace with one spike — latency, load, an incident. */
function waveform(w, h, rand) {
  const out = [];
  const mid = h * 0.55;
  const pts = [];
  const steps = 64;
  const spikeAt = Math.floor(steps * (0.55 + rand() * 0.2));
  for (let i = 0; i <= steps; i++) {
    const x = w * 0.06 + (i / steps) * w * 0.88;
    const base = Math.sin(i * 0.42) * h * 0.05 + Math.sin(i * 0.13 + 1.1) * h * 0.03;
    const spike = i === spikeAt ? -h * 0.26 : i === spikeAt + 1 ? -h * 0.14 : 0;
    pts.push([x, mid + base + spike]);
  }
  out.push(line("M" + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join(" L"), INK, 1, 0.6));
  out.push(line(`M${n(w * 0.06)} ${n(mid)} H${n(w * 0.94)}`, INK, 1, 0.15));
  const [sx, sy] = pts[spikeAt];
  out.push(line(`M${n(sx)} ${n(sy)} V${n(mid)}`, ACCENT, 1.25, 0.9));
  out.push(dot(sx, sy, 4, ACCENT));
  out.push(line(`M${n(w * 0.06)} ${n(mid - h * 0.18)} H${n(w * 0.94)}`, ACCENT, 1, 0.3));
  return out;
}

/** A distribution, with the tail called out. */
function histogram(w, h, rand) {
  const out = [];
  const bars = 16 + Math.floor(rand() * 8);
  const bw = (w * 0.84) / bars;
  const base = h * 0.84;
  const hotAt = bars - 2 - Math.floor(rand() * 3);
  for (let i = 0; i < bars; i++) {
    const t = i / (bars - 1);
    const bell = Math.exp(-Math.pow((t - 0.36) * 3.2, 2));
    const bh = h * 0.6 * bell + h * 0.02;
    const x = w * 0.08 + i * bw;
    out.push(box(x, base - bh, bw * 0.72, bh, i === hotAt ? ACCENT : INK, i === hotAt ? 1 : 0.32));
  }
  out.push(line(`M${n(w * 0.06)} ${n(base)} H${n(w * 0.94)}`, INK, 1, 0.4));
  out.push(line(`M${n(w * 0.08 + hotAt * bw + bw * 0.36)} ${n(base - h * 0.72)} V${n(base)}`, ACCENT, 1, 0.35));
  return out;
}

/** Points, a trend, and the outliers that matter. */
function scatter(w, h, rand) {
  const out = [];
  out.push(line(`M${n(w * 0.1)} ${n(h * 0.12)} V${n(h * 0.86)} H${n(w * 0.92)}`, INK, 1, 0.35));
  const count = 34 + Math.floor(rand() * 16);
  const outliers = [];
  for (let i = 0; i < count; i++) {
    const t = rand();
    const x = w * (0.14 + t * 0.72);
    const drift = h * (0.74 - t * 0.44);
    const y = drift + (rand() - 0.5) * h * 0.16;
    const far = Math.abs(y - drift) > h * 0.062;
    if (far && outliers.length < 3) outliers.push([x, y]);
    out.push(dot(x, y, 2.5, far ? ACCENT : INK, far ? 0.9 : 0.32));
  }
  out.push(line(`M${n(w * 0.13)} ${n(h * 0.76)} L${n(w * 0.88)} ${n(h * 0.3)}`, INK, 1, 0.5));
  outliers.forEach(([x, y]) => out.push(ring(x, y, 8, ACCENT)));
  return out;
}

/** A queue of work, with one item in flight. */
function queue(w, h, rand) {
  const out = [];
  const cells = 7 + Math.floor(rand() * 3);
  const cw = (w * 0.8) / cells;
  const y = h * 0.44;
  const ch = h * 0.14;
  const hot = 1 + Math.floor(rand() * (cells - 2));
  for (let i = 0; i < cells; i++) {
    const x = w * 0.1 + i * cw;
    out.push(box(x, y, cw * 0.8, ch, i === hot ? ACCENT : INK, i === hot ? 1 : 0.3));
    if (i < cells - 1) out.push(line(`M${n(x + cw * 0.8)} ${n(y + ch / 2)} H${n(x + cw)}`, INK, 1, 0.25));
  }
  const hx = w * 0.1 + hot * cw + cw * 0.4;
  out.push(line(`M${n(hx)} ${n(y)} V${n(h * 0.22)}`, ACCENT, 1, 0.5));
  out.push(dot(hx, h * 0.22, 3.5, ACCENT));
  out.push(line(`M${n(w * 0.1)} ${n(y + ch + h * 0.1)} H${n(w * 0.9)}`, INK, 1, 0.15));
  return out;
}

/** A topology — nodes, edges, and the hub everything leans on. */
function network(w, h, rand) {
  const out = [];
  const count = 9 + Math.floor(rand() * 4);
  const pts = [];
  for (let i = 0; i < count; i++) {
    const a = (i / count) * Math.PI * 2 + rand() * 0.3;
    const r = Math.min(w, h) * (0.18 + rand() * 0.24);
    pts.push([w * 0.5 + Math.cos(a) * r * 1.5, h * 0.5 + Math.sin(a) * r]);
  }
  const hub = Math.floor(rand() * count);
  pts.forEach(([x, y], i) => {
    const to = (i + 1 + Math.floor(rand() * 2)) % count;
    out.push(line(`M${n(x)} ${n(y)} L${n(pts[to][0])} ${n(pts[to][1])}`, INK, 1, 0.18));
    if (i !== hub) {
      out.push(line(`M${n(x)} ${n(y)} L${n(pts[hub][0])} ${n(pts[hub][1])}`, i % 3 === 0 ? ACCENT : INK, 1, i % 3 === 0 ? 0.5 : 0.14));
    }
  });
  pts.forEach(([x, y], i) => out.push(i === hub ? dot(x, y, 5, ACCENT) : ring(x, y, 3, INK)));
  return out;
}

/** Stacked plates — an architecture in layers. */
function layers(w, h, rand) {
  const out = [];
  const count = 4 + Math.floor(rand() * 2);
  const hot = Math.floor(rand() * count);
  const skew = w * 0.09;
  for (let i = 0; i < count; i++) {
    const y = h * 0.26 + i * h * 0.13;
    const x = w * 0.28;
    const pw = w * 0.4;
    const c = i === hot ? ACCENT : INK;
    const o = i === hot ? 1 : 0.32;
    out.push(line(`M${n(x)} ${n(y)} L${n(x + pw)} ${n(y - h * 0.05)} L${n(x + pw + skew)} ${n(y + h * 0.02)} L${n(x + skew)} ${n(y + h * 0.07)} Z`, c, 1, o));
    if (i === hot) out.push(line(`M${n(x + pw + skew + 14)} ${n(y + h * 0.02)} H${n(w * 0.9)}`, ACCENT, 1, 0.4));
  }
  out.push(line(`M${n(w * 0.24)} ${n(h * 0.88)} H${n(w * 0.82)}`, INK, 1, 0.15));
  return out;
}

/** Flows splitting between lanes — traffic, spend, a migration. */
function flow(w, h, rand) {
  const out = [];
  const lanes = 4 + Math.floor(rand() * 2);
  const x0 = w * 0.12;
  const x1 = w * 0.88;
  const hot = Math.floor(rand() * lanes);
  for (let i = 0; i < lanes; i++) {
    const y0 = h * (0.42 + (i - lanes / 2) * 0.02);
    const y1 = h * (0.18 + (i * 0.62) / (lanes - 1));
    out.push(line(`M${n(x0)} ${n(y0)} C${n(w * 0.45)} ${n(y0)} ${n(w * 0.55)} ${n(y1)} ${n(x1)} ${n(y1)}`, i === hot ? ACCENT : INK, i === hot ? 1.5 : 1, i === hot ? 0.95 : 0.28));
    out.push(ring(x1, y1, 2.5, i === hot ? ACCENT : INK));
  }
  out.push(dot(x0, h * 0.42, 4.5, INK, 0.7));
  return out;
}

/** A timeline with a shaded window — an incident, or a release train. */
function timeline(w, h, rand) {
  const out = [];
  const y = h * 0.52;
  out.push(line(`M${n(w * 0.06)} ${n(y)} H${n(w * 0.94)}`, INK, 1.25, 0.5));
  const marks = 9 + Math.floor(rand() * 4);
  const hot = 2 + Math.floor(rand() * (marks - 4));
  for (let i = 0; i < marks; i++) {
    const x = w * 0.08 + (i / (marks - 1)) * w * 0.84;
    const tall = i === hot || i === hot + 1;
    out.push(line(`M${n(x)} ${n(y - (tall ? h * 0.12 : h * 0.04))} V${n(y)}`, tall ? ACCENT : INK, 1, tall ? 0.9 : 0.3));
    if (tall) out.push(dot(x, y - h * 0.12, 3.5, ACCENT));
  }
  const xa = w * 0.08 + (hot / (marks - 1)) * w * 0.84;
  const xb = w * 0.08 + ((hot + 1) / (marks - 1)) * w * 0.84;
  out.push(box(xa, y + h * 0.03, xb - xa, h * 0.1, ACCENT, 0.45));

  // a load register under the axis, so the window has something to sit against
  const cells = 30;
  const cw = (w * 0.84) / cells;
  for (let i = 0; i < cells; i++) {
    const x = w * 0.08 + i * cw;
    const t = i / cells;
    const load = 0.25 + Math.abs(Math.sin(t * 5.4 + 0.6)) * 0.7;
    const bh = h * 0.1 * load;
    const inWindow = x >= xa && x <= xb;
    out.push(line(`M${n(x + cw * 0.4)} ${n(y + h * 0.2)} v${n(-bh)}`, inWindow ? ACCENT : INK, cw * 0.45, inWindow ? 0.5 : 0.22));
  }
  out.push(line(`M${n(w * 0.08)} ${n(y + h * 0.2)} H${n(w * 0.92)}`, INK, 1, 0.3));

  // a second register of smaller events above
  for (let i = 0; i < 18; i++) {
    const x = w * 0.09 + (i / 18) * w * 0.82;
    out.push(line(`M${n(x)} ${n(y - h * 0.3)} v${n(h * 0.03)}`, INK, 1, i % 4 === 0 ? 0.34 : 0.16));
  }
  out.push(line(`M${n(w * 0.08)} ${n(y - h * 0.3)} H${n(w * 0.92)}`, INK, 1, 0.18));
  return out;
}

/** Right-angle traces and vias — infrastructure, wiring, routing. */
function circuit(w, h, rand) {
  const out = [];
  const tracks = 5 + Math.floor(rand() * 3);
  for (let i = 0; i < tracks; i++) {
    const y = h * (0.18 + (i * 0.64) / (tracks - 1));
    const bend = w * (0.3 + rand() * 0.4);
    const drop = y + (rand() > 0.5 ? 1 : -1) * h * 0.08;
    const hot = i === Math.floor(tracks / 2);
    out.push(line(`M${n(w * 0.06)} ${n(y)} H${n(bend)} L${n(bend + h * 0.05)} ${n(drop)} H${n(w * 0.94)}`, hot ? ACCENT : INK, 1, hot ? 0.95 : 0.3));
    out.push(ring(bend, y, 3, hot ? ACCENT : INK));
    out.push(dot(w * 0.94, drop, 2.5, hot ? ACCENT : INK, hot ? 1 : 0.4));
  }
  return out;
}

/** A polar plot — competing constraints, and the shape of a tradeoff. */
function radar(w, h, rand) {
  const out = [];
  const cx = w * 0.5;
  const cy = h * 0.5;
  const R = Math.min(w, h) * 0.36;
  const axes = 6;
  for (let k = 1; k <= 3; k++) {
    const pts = [];
    for (let i = 0; i <= axes; i++) {
      const a = (i / axes) * Math.PI * 2 - Math.PI / 2;
      pts.push(`${n(cx + Math.cos(a) * R * (k / 3))} ${n(cy + Math.sin(a) * R * (k / 3))}`);
    }
    out.push(line("M" + pts.join(" L") + " Z", INK, 1, 0.14));
  }
  const shape = [];
  for (let i = 0; i <= axes; i++) {
    const a = (i / axes) * Math.PI * 2 - Math.PI / 2;
    const v = 0.35 + rand() * 0.6;
    out.push(line(`M${n(cx)} ${n(cy)} L${n(cx + Math.cos(a) * R)} ${n(cy + Math.sin(a) * R)}`, INK, 1, 0.16));
    shape.push(`${n(cx + Math.cos(a) * R * v)} ${n(cy + Math.sin(a) * R * v)}`);
  }
  out.push(line("M" + shape.join(" L") + " Z", ACCENT, 1.25, 0.9));
  out.push(dot(cx, cy, 3, ACCENT));
  return out;
}

/** A funnel — filtering, triage, qualification. */
function funnel(w, h, rand) {
  const out = [];
  const stages = 4 + Math.floor(rand() * 2);
  const hot = 1 + Math.floor(rand() * (stages - 1));
  for (let i = 0; i < stages; i++) {
    const t = i / stages;
    const half = w * (0.34 - t * 0.24);
    const y = h * (0.2 + (i * 0.6) / stages);
    const nextHalf = w * (0.34 - ((i + 1) / stages) * 0.24);
    const y2 = h * (0.2 + ((i + 1) * 0.6) / stages);
    const c = i === hot ? ACCENT : INK;
    const o = i === hot ? 0.95 : 0.3;
    out.push(line(`M${n(w * 0.5 - half)} ${n(y)} L${n(w * 0.5 - nextHalf)} ${n(y2)}`, c, 1, o));
    out.push(line(`M${n(w * 0.5 + half)} ${n(y)} L${n(w * 0.5 + nextHalf)} ${n(y2)}`, c, 1, o));
    out.push(line(`M${n(w * 0.5 - half)} ${n(y)} H${n(w * 0.5 + half)}`, INK, 1, 0.18));

    // what survives each stage, and what is dropped at the side
    const kept = Math.max(3, Math.round(16 * (1 - t) * (0.7 + rand() * 0.3)));
    for (let k = 0; k < kept; k++) {
      const kx = w * 0.5 - half * 0.86 + (k / Math.max(1, kept - 1)) * half * 1.72;
      out.push(dot(kx, y + h * 0.035, 2.2, i === hot ? ACCENT : INK, i === hot ? 0.8 : 0.3));
    }
    const dropped = 2 + Math.floor(rand() * 3);
    for (let d = 0; d < dropped; d++) {
      const dy = y + h * 0.02 + d * h * 0.022;
      out.push(line(`M${n(w * 0.5 + half + w * 0.02)} ${n(dy)} h${n(w * 0.03 + rand() * w * 0.04)}`, INK, 1, 0.22));
    }
    // stage rule out to the margin
    out.push(line(`M${n(w * 0.5 - half - w * 0.02)} ${n(y)} H${n(w * 0.1)}`, INK, 1, 0.12));
  }
  out.push(dot(w * 0.5, h * 0.82, 4, ACCENT));
  out.push(line(`M${n(w * 0.5)} ${n(h * 0.82)} V${n(h * 0.89)}`, ACCENT, 1, 0.45));
  return out;
}

/** A coverage matrix — what is tested, and the hole in it. */
function matrix(w, h, rand) {
  const out = [];
  const cols = 12;
  const rows = 7;
  const cw = (w * 0.76) / cols;
  const ch = (h * 0.6) / rows;
  const holeC = 2 + Math.floor(rand() * (cols - 5));
  const holeR = 1 + Math.floor(rand() * (rows - 3));
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      const x = w * 0.12 + c * cw;
      const y = h * 0.2 + r * ch;
      const isHole = c >= holeC && c <= holeC + 1 && r >= holeR && r <= holeR + 1;
      out.push(box(x, y, cw * 0.82, ch * 0.82, isHole ? ACCENT : INK, isHole ? 1 : 0.12 + rand() * 0.22));
    }
  }
  out.push(line(`M${n(w * 0.12)} ${n(h * 0.86)} H${n(w * 0.88)}`, INK, 1, 0.2));
  return out;
}

/** A logarithmic spiral — compounding, scale, a cost curve. */
function spiral(w, h, rand) {
  const out = [];
  const cx = w * 0.46;
  const cy = h * 0.5;
  const turns = 3.4 + rand();
  const pts = [];
  const steps = 220;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * turns * Math.PI * 2;
    const r = Math.min(w, h) * 0.03 * Math.exp(0.19 * t);
    if (r > Math.min(w, h) * 0.46) break;
    pts.push([cx + Math.cos(t) * r * 1.4, cy + Math.sin(t) * r]);
  }
  out.push(line("M" + pts.map(([x, y]) => `${n(x)} ${n(y)}`).join(" L"), INK, 1, 0.55));
  const markAt = Math.floor(pts.length * 0.72);
  out.push(line("M" + pts.slice(markAt).map(([x, y]) => `${n(x)} ${n(y)}`).join(" L"), ACCENT, 1.5, 0.95));
  out.push(dot(cx, cy, 3, INK, 0.6));
  if (pts[markAt]) out.push(ring(pts[markAt][0], pts[markAt][1], 6, ACCENT));
  return out;
}

/** A dendrogram — decisions, dependencies, a file tree. */
function tree(w, h, rand) {
  const out = [];
  const rootX = w * 0.12;
  const rootY = h * 0.5;
  out.push(dot(rootX, rootY, 4, INK, 0.7));
  const levels = 3;
  let nodes = [[rootX, rootY]];
  const hotPath = Math.floor(rand() * 2);
  for (let l = 0; l < levels; l++) {
    const next = [];
    const dx = w * 0.24;
    const spread = h * (0.34 / (l + 1));
    nodes.forEach(([x, y], idx) => {
      const kids = l === levels - 1 ? 1 : 2;
      for (let k = 0; k < kids; k++) {
        const ny = kids === 1 ? y : y + (k === 0 ? -spread : spread);
        const nx = x + dx;
        const hot = l === 0 && idx === 0 && k === hotPath;
        out.push(line(`M${n(x)} ${n(y)} C${n(x + dx * 0.5)} ${n(y)} ${n(x + dx * 0.5)} ${n(ny)} ${n(nx)} ${n(ny)}`, hot ? ACCENT : INK, 1, hot ? 0.9 : 0.28));
        out.push(l === levels - 1 ? ring(nx, ny, 2.5, INK) : dot(nx, ny, 3, INK, 0.5));
        next.push([nx, ny]);
      }
    });
    nodes = next.slice(0, 6);
  }
  return out;
}

/** A ledger — ruled rows, a column of figures, one correction. */
function ledger(w, h, rand) {
  const out = [];
  const rows = 9 + Math.floor(rand() * 3);
  const hot = 2 + Math.floor(rand() * (rows - 4));
  for (let i = 0; i < rows; i++) {
    const y = h * (0.18 + (i * 0.64) / (rows - 1));
    out.push(line(`M${n(w * 0.1)} ${n(y)} H${n(w * 0.9)}`, INK, 1, i === hot ? 0.5 : 0.14));
    const barW = w * (0.06 + rand() * 0.2);
    out.push(line(`M${n(w * 0.14)} ${n(y - h * 0.018)} H${n(w * 0.14 + barW)}`, i === hot ? ACCENT : INK, i === hot ? 1.5 : 1, i === hot ? 1 : 0.3));
    const figW = w * (0.03 + rand() * 0.06);
    out.push(line(`M${n(w * 0.86 - figW)} ${n(y - h * 0.018)} H${n(w * 0.86)}`, i === hot ? ACCENT : INK, 1, i === hot ? 0.9 : 0.25));
  }
  out.push(line(`M${n(w * 0.72)} ${n(h * 0.14)} V${n(h * 0.86)}`, INK, 1, 0.2));
  return out;
}

/** Two paths that diverge — a decision, and the road not taken. */
function fork(w, h, rand) {
  const out = [];
  const y = h * 0.5;
  const split = w * (0.34 + rand() * 0.1);
  out.push(line(`M${n(w * 0.06)} ${n(y)} H${n(split)}`, INK, 1.5, 0.6));
  out.push(dot(split, y, 5, ACCENT));
  const upEnd = h * (0.2 + rand() * 0.08);
  const downEnd = h * (0.78 - rand() * 0.08);
  out.push(line(`M${n(split)} ${n(y)} C${n(split + w * 0.16)} ${n(y)} ${n(split + w * 0.24)} ${n(upEnd)} ${n(w * 0.94)} ${n(upEnd)}`, ACCENT, 1.5, 0.95));
  out.push(line(`M${n(split)} ${n(y)} C${n(split + w * 0.16)} ${n(y)} ${n(split + w * 0.24)} ${n(downEnd)} ${n(w * 0.94)} ${n(downEnd)}`, INK, 1, 0.25));
  out.push(dot(w * 0.94, upEnd, 4, ACCENT));
  out.push(ring(w * 0.94, downEnd, 3, INK));
  for (let i = 0; i < 5; i++) {
    out.push(line(`M${n(w * (0.56 + i * 0.07))} ${n(downEnd - h * 0.02)} v${n(h * 0.04)}`, INK, 1, 0.12));
  }
  return out;
}

const FAMILIES = {
  branch, lattice, contour, strata, orbit, step,
  waveform, histogram, scatter, queue, network, layers,
  flow, timeline, circuit, radar, funnel, matrix, spiral, tree, ledger, fork,
};
const ALL = Object.keys(FAMILIES);

/**
 * Which shapes suit which subject. A latency post gets a trace, a payments post
 * gets a ledger. An unknown category draws from the whole set.
 */
const BY_CATEGORY = {
  "AI Engineering": ["network", "scatter", "funnel", "spiral", "queue", "matrix", "radar", "tree"],
  "Engineering Strategy": ["fork", "tree", "step", "radar", "histogram", "layers", "lattice"],
  Security: ["circuit", "matrix", "lattice", "network", "branch"],
  "Financial Services": ["ledger", "histogram", "timeline", "scatter", "funnel"],
  Healthcare: ["waveform", "contour", "matrix", "orbit", "ledger"],
  Modernization: ["layers", "strata", "branch", "flow", "step"],
  Mobility: ["timeline", "waveform", "circuit", "spiral", "queue"],
  Telecom: ["queue", "circuit", "network", "waveform", "flow"],
  Education: ["funnel", "histogram", "tree", "contour", "orbit"],
};

function draw(slug, w, h, familyName) {
  const seed = hash(slug);
  const rand = rng(seed);
  const family = FAMILIES[familyName] ?? branch;
  const ground = seed % 4 === 0 ? CANVAS_2 : CANVAS;

  const mirror = rand() > 0.5;
  const tilt = (rand() - 0.5) * 5;
  const scale = 0.9 + rand() * 0.16;
  const tx = (rand() - 0.5) * w * 0.05;
  const ty = (rand() - 0.5) * h * 0.05;
  const transform = [
    `translate(${n(w / 2 + tx)} ${n(h / 2 + ty)})`,
    `rotate(${n(tilt)})`,
    `scale(${mirror ? -scale : scale} ${scale})`,
    `translate(${n(-w / 2)} ${n(-h / 2)})`,
  ].join(" ");

  // A ghost of the same motif sits underneath, slightly smaller and offset —
  // the construction pass under the finished line. Drawn from a fresh PRNG on
  // the same seed so it is the identical shape, never a second random one.
  const ghost = family(w, h, rng(seed))
    .join("\n        ")
    .replace(/opacity="([\d.]+)"/g, (_, o) => `opacity="${n(Number(o) * 0.3)}"`);

  // The scaffold stays faint; the drawn motif is lifted so it reads as the
  // finished line rather than another construction mark.
  const drawn = family(w, h, rand)
    .join("\n      ")
    .replace(/opacity="([\d.]+)"/g, (_, o) => `opacity="${n(Math.min(1, Number(o) * 1.55))}"`);

  const body = [
    ...scaffold(w, h, rand),
    `<g opacity="0.85" transform="translate(${n(w * 0.035)} ${n(-h * 0.028)}) scale(0.94) translate(${n(w * 0.03)} ${n(h * 0.03)})">
        ${ghost}
      </g>`,
    drawn,
    ...annotations(w, h, rand),
  ].join("\n      ");
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-hidden="true">
  <rect width="${w}" height="${h}" fill="${ground}"/>
  <g transform="${transform}">
    <g stroke-linecap="round" stroke-linejoin="round">
      ${body}
    </g>
  </g>
  <rect x="0.5" y="0.5" width="${w - 1}" height="${h - 1}" fill="none" stroke="${INK}" stroke-opacity="0.1"/>
</svg>
`;
}

/* ------------------------------------------------------------------ */

const blogFiles = readdirSync(BLOG_DIR).filter((f) => f.endsWith(".json"));
const posts = blogFiles
  .map((f) => {
    const d = JSON.parse(readFileSync(join(BLOG_DIR, f), "utf8"));
    return { file: f, slug: d.slug ?? f.replace(/\.json$/, ""), category: d.category ?? "" };
  })
  .sort((a, b) => a.slug.localeCompare(b.slug));

rmSync(BLOG_OUT, { recursive: true, force: true });
mkdirSync(BLOG_OUT, { recursive: true });

const cursor = {};
const used = {};
for (const { slug, category } of posts) {
  const pool = BY_CATEGORY[category] ?? ALL;
  const i = cursor[category] ?? hash(category || slug) % pool.length;
  const name = pool[i % pool.length];
  cursor[category] = i + 1;
  used[name] = (used[name] ?? 0) + 1;
  writeFileSync(join(BLOG_OUT, `${slug}.svg`), draw(slug, 1600, 1000, name));
}

const INDUSTRY_FAMILY = {
  healthcare: "waveform",
  "financial-services": "ledger",
  manufacturing: "circuit",
  logistics: "flow",
  "retail-ecommerce": "histogram",
  telecom: "network",
  edtech: "funnel",
  "government-public-sector": "lattice",
};
rmSync(IND_OUT, { recursive: true, force: true });
mkdirSync(IND_OUT, { recursive: true });
for (const [slug, family] of Object.entries(INDUSTRY_FAMILY)) {
  writeFileSync(join(IND_OUT, `${slug}.svg`), draw(slug, 900, 1125, family));
}

let repointed = 0;
for (const { file, slug } of posts) {
  const path = join(BLOG_DIR, file);
  const post = JSON.parse(readFileSync(path, "utf8"));
  const want = `/generated/blog/${slug}.svg`;
  if (post.heroImage !== want) {
    post.heroImage = want;
    writeFileSync(path, JSON.stringify(post, null, 2) + "\n");
    repointed++;
  }
}

console.log(`blog art: ${posts.length}   industry art: ${Object.keys(INDUSTRY_FAMILY).length}   repointed: ${repointed}`);
console.log(`families used: ${Object.keys(used).length} of ${ALL.length}`);
console.log("  " + Object.entries(used).sort((a, b) => b[1] - a[1]).map(([k, v]) => `${k}:${v}`).join("  "));
