/**
 * Generates one original abstract SVG per blog post, written to
 * public/generated/blog/<slug>.svg.
 *
 * These replace the inherited hero images, which were the previous site
 * owner's assets. Everything here is drawn from the slug: no external
 * source, no third-party artwork, no stock photography.
 *
 * The output stays inside the design system deliberately — warm paper
 * ground, hairline rules, the single brand accent ramp. Variety comes from
 * four compositions and a per-slug seed, not from extra colours.
 *
 *   node scripts/generate-blog-art.mjs
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const BLOG_DIR = new URL("../src/content/blog/", import.meta.url).pathname;
const OUT_DIR = new URL("../public/generated/blog/", import.meta.url).pathname;

const W = 1600;
const H = 1000;

/* --- design tokens, mirrored from src/app/globals.css --- */
const PAPER = "#FAFAF7";
const PAPER_2 = "#F2F1EC";
const INK = "#0E0E10";
const ACCENT = "#337BFF";
const ACCENT_2 = "#06B6D4";
const ACCENT_INK = "#0B3FA8";

/** Deterministic 32-bit hash of a string. */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Seeded PRNG (mulberry32) so a slug always yields the same artwork. */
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

const round = (n) => Math.round(n * 100) / 100;

/* ------------------------------------------------------------------ */
/* compositions                                                        */
/* ------------------------------------------------------------------ */

/** Horizontal strata — sedimentary bands of varying weight. */
function strata(r) {
  const parts = [];
  const bands = 7 + Math.floor(r() * 4);
  let y = H * (0.18 + r() * 0.1);
  for (let i = 0; i < bands; i++) {
    const h = 6 + r() * 54;
    const x = W * (0.05 + r() * 0.12);
    const w = W * (0.5 + r() * 0.42) - x * 0.4;
    const solid = r() > 0.62;
    parts.push(
      solid
        ? `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${round(h / 2)}" fill="url(#ramp)" opacity="${round(0.5 + r() * 0.45)}"/>`
        : `<rect x="${round(x)}" y="${round(y)}" width="${round(w)}" height="${round(h)}" rx="${round(h / 2)}" fill="none" stroke="${ACCENT_INK}" stroke-width="1.5" opacity="0.32"/>`
    );
    y += h + 14 + r() * 46;
    if (y > H * 0.9) break;
  }
  return parts.join("\n    ");
}

/** Concentric arcs, offset from centre — an orbit diagram stripped of labels. */
function orbit(r) {
  const cx = W * (0.56 + r() * 0.2);
  const cy = H * (0.44 + r() * 0.16);
  const parts = [];
  const rings = 5 + Math.floor(r() * 4);
  for (let i = 0; i < rings; i++) {
    const rad = 90 + i * (58 + r() * 40);
    const dash = r() > 0.5 ? ` stroke-dasharray="${round(6 + r() * 20)} ${round(10 + r() * 26)}"` : "";
    parts.push(
      `<circle cx="${round(cx)}" cy="${round(cy)}" r="${round(rad)}" fill="none" stroke="${ACCENT_INK}" stroke-width="${round(1 + r() * 1.6)}" opacity="${round(0.14 + r() * 0.2)}"${dash}/>`
    );
    if (r() > 0.45) {
      const a = r() * Math.PI * 2;
      parts.push(
        `<circle cx="${round(cx + Math.cos(a) * rad)}" cy="${round(cy + Math.sin(a) * rad)}" r="${round(7 + r() * 16)}" fill="url(#ramp)" opacity="${round(0.6 + r() * 0.4)}"/>`
      );
    }
  }
  parts.push(
    `<circle cx="${round(cx)}" cy="${round(cy)}" r="${round(34 + r() * 26)}" fill="url(#ramp)" opacity="0.9"/>`
  );
  return parts.join("\n    ");
}

/** Node-and-edge lattice — nodes on a jittered grid, nearest neighbours joined. */
function lattice(r) {
  const cols = 5 + Math.floor(r() * 3);
  const rows = 3 + Math.floor(r() * 2);
  const nodes = [];
  for (let c = 0; c < cols; c++) {
    for (let row = 0; row < rows; row++) {
      if (r() > 0.82) continue;
      nodes.push({
        x: W * (0.12 + (c / (cols - 1)) * 0.76) + (r() - 0.5) * 70,
        y: H * (0.2 + (row / (rows - 1)) * 0.6) + (r() - 0.5) * 70,
        rad: 5 + r() * 15,
      });
    }
  }
  const edges = [];
  for (let i = 0; i < nodes.length; i++) {
    const near = nodes
      .map((n, j) => ({ j, d: Math.hypot(n.x - nodes[i].x, n.y - nodes[i].y) }))
      .filter((n) => n.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const n of near) {
      if (n.j < i) continue;
      edges.push(
        `<line x1="${round(nodes[i].x)}" y1="${round(nodes[i].y)}" x2="${round(nodes[n.j].x)}" y2="${round(nodes[n.j].y)}" stroke="${ACCENT_INK}" stroke-width="1.4" opacity="0.22"/>`
      );
    }
  }
  const dots = nodes.map(
    (n) =>
      `<circle cx="${round(n.x)}" cy="${round(n.y)}" r="${round(n.rad)}" fill="url(#ramp)" opacity="${round(0.55 + r() * 0.45)}"/>`
  );
  return [...edges, ...dots].join("\n    ");
}

/** Vertical ridge — a bar field reading as a distribution. */
function ridge(r) {
  const bars = 16 + Math.floor(r() * 12);
  const gap = 10;
  const span = W * 0.76;
  const bw = (span - gap * (bars - 1)) / bars;
  const baseY = H * 0.78;
  const parts = [];
  let phase = r() * Math.PI * 2;
  for (let i = 0; i < bars; i++) {
    const t = i / (bars - 1);
    const wave = (Math.sin(phase + t * (2.2 + r() * 3)) + 1) / 2;
    const h = H * (0.07 + wave * 0.46) * (0.6 + r() * 0.5);
    const x = W * 0.12 + i * (bw + gap);
    const solid = wave > 0.42;
    parts.push(
      solid
        ? `<rect x="${round(x)}" y="${round(baseY - h)}" width="${round(bw)}" height="${round(h)}" rx="${round(bw / 2)}" fill="url(#ramp)" opacity="${round(0.5 + wave * 0.5)}"/>`
        : `<rect x="${round(x)}" y="${round(baseY - h)}" width="${round(bw)}" height="${round(h)}" rx="${round(bw / 2)}" fill="none" stroke="${ACCENT_INK}" stroke-width="1.5" opacity="0.3"/>`
    );
  }
  parts.push(
    `<line x1="${round(W * 0.08)}" y1="${round(baseY + 24)}" x2="${round(W * 0.92)}" y2="${round(baseY + 24)}" stroke="${INK}" stroke-width="1.5" opacity="0.14"/>`
  );
  return parts.join("\n    ");
}

const COMPOSITIONS = [strata, orbit, lattice, ridge];

function svgFor(slug) {
  const seed = hash(slug);
  const r = rng(seed);
  const composition = COMPOSITIONS[seed % COMPOSITIONS.length];
  // rotate the accent ramp a little per slug, staying inside the brand pair
  const a1 = seed % 3 === 0 ? ACCENT_2 : ACCENT;
  const a2 = seed % 3 === 0 ? ACCENT : ACCENT_2;
  const angle = 20 + (seed % 50);

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="ground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${PAPER}"/>
      <stop offset="100%" stop-color="${PAPER_2}"/>
    </linearGradient>
    <linearGradient id="ramp" gradientTransform="rotate(${angle})">
      <stop offset="0%" stop-color="${a1}"/>
      <stop offset="100%" stop-color="${a2}"/>
    </linearGradient>
    <pattern id="grid" width="64" height="64" patternUnits="userSpaceOnUse">
      <path d="M64 0H0V64" fill="none" stroke="${INK}" stroke-width="1" opacity="0.07"/>
    </pattern>
  </defs>
  <rect width="${W}" height="${H}" fill="url(#ground)"/>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <g>
    ${composition(r)}
  </g>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" fill="none" stroke="${INK}" stroke-width="1.5" opacity="0.10"/>
</svg>
`;
}

/* ------------------------------------------------------------------ */

rmSync(OUT_DIR, { recursive: true, force: true });
mkdirSync(OUT_DIR, { recursive: true });

const slugs = readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(BLOG_DIR, f), "utf8")).slug)
  .filter(Boolean)
  .sort();

const spread = {};
for (const slug of slugs) {
  writeFileSync(join(OUT_DIR, `${slug}.svg`), svgFor(slug));
  const name = COMPOSITIONS[hash(slug) % COMPOSITIONS.length].name;
  spread[name] = (spread[name] || 0) + 1;
}

console.log(`wrote ${slugs.length} SVGs to public/generated/blog/`);
console.log("composition spread:", spread);
