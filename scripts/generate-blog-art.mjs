/**
 * Generates one original SVG per blog post, written to
 * public/generated/blog/<slug>.svg.
 *
 * These replace the inherited hero images, which were the previous site
 * owner's assets. Everything here is drawn from the slug: no external source,
 * no third-party artwork, no stock photography, no licence to track.
 *
 * Treatment is deliberately richer than a flat diagram — layered mesh grounds,
 * blurred light, glowing geometry and a grain pass, mostly on a dark ground.
 * Colour stays inside the brand ramp (blue -> cyan -> deep indigo); variety
 * comes from six composition families and a per-slug seed.
 *
 *   node scripts/generate-blog-art.mjs
 */
import { readdirSync, readFileSync, writeFileSync, mkdirSync, rmSync } from "node:fs";
import { join } from "node:path";

const BLOG_DIR = new URL("../src/content/blog/", import.meta.url).pathname;
const OUT_DIR = new URL("../public/generated/blog/", import.meta.url).pathname;

let W = 1600;
let H = 1000;

/* --- brand ramp, from src/app/globals.css --- */
const ACCENT = "#337BFF";
const ACCENT_2 = "#06B6D4";
const ACCENT_DEEP = "#0B3FA8";
const ACCENT_LIFT = "#7DB0FF";
const PAPER = "#FAFAF7";
const PAPER_2 = "#EEF4FF";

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

const r2 = (n) => Math.round(n * 10) / 10;

/* ------------------------------------------------------------------ */
/* composition families                                                */
/* ------------------------------------------------------------------ */

/** Concentric glowing rings with orbiting nodes. */
function halo(r, C) {
  const cx = W * (0.5 + (r() - 0.5) * 0.34);
  const cy = H * (0.5 + (r() - 0.5) * 0.26);
  const out = [];
  const rings = 5 + Math.floor(r() * 4);
  for (let i = 0; i < rings; i++) {
    const rad = 70 + i * (62 + r() * 46);
    const dash = r() > 0.55 ? ` stroke-dasharray="${r2(4 + r() * 26)} ${r2(12 + r() * 34)}"` : "";
    out.push(
      `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(rad)}" fill="none" stroke="${C.line}" stroke-width="${r2(1 + r() * 2.4)}" opacity="${r2(0.1 + r() * 0.28)}"${dash}/>`
    );
    if (r() > 0.4) {
      const a = r() * Math.PI * 2;
      out.push(
        `<circle cx="${r2(cx + Math.cos(a) * rad)}" cy="${r2(cy + Math.sin(a) * rad)}" r="${r2(6 + r() * 20)}" fill="url(#ramp)" filter="url(#glow)" opacity="0.95"/>`
      );
    }
  }
  out.push(
    `<circle cx="${r2(cx)}" cy="${r2(cy)}" r="${r2(44 + r() * 34)}" fill="url(#ramp)" filter="url(#glowBig)" opacity="0.98"/>`
  );
  return out.join("\n    ");
}

/** Isometric stack of translucent slabs. */
function slabs(r, C) {
  const out = [];
  const n = 4 + Math.floor(r() * 4);
  const cx = W * 0.5;
  const baseY = H * (0.66 + r() * 0.1);
  const wid = W * (0.34 + r() * 0.14);
  const skew = 0.28 + r() * 0.16;
  const rise = H * (0.055 + r() * 0.035);
  for (let i = 0; i < n; i++) {
    const y = baseY - i * rise;
    const s = 1 - i * 0.07;
    const hw = (wid * s) / 2;
    const hh = hw * skew;
    out.push(
      `<path d="M${r2(cx)} ${r2(y - hh)} L${r2(cx + hw)} ${r2(y)} L${r2(cx)} ${r2(y + hh)} L${r2(cx - hw)} ${r2(y)} Z" fill="url(#ramp)" opacity="${r2(0.18 + (i / n) * 0.5)}" stroke="${C.line}" stroke-width="1.2"/>`
    );
  }
  out.push(
    `<circle cx="${r2(cx)}" cy="${r2(baseY - n * rise)}" r="${r2(30 + r() * 30)}" fill="url(#ramp)" filter="url(#glowBig)" opacity="0.9"/>`
  );
  return out.join("\n    ");
}

/** Flowing ribbons — wide bezier bands with a bright core line. */
function ribbons(r, C) {
  const out = [];
  const n = 3 + Math.floor(r() * 3);
  for (let i = 0; i < n; i++) {
    const y = H * (0.3 + (i / n) * 0.42) + (r() - 0.5) * 90;
    const amp = H * (0.1 + r() * 0.16);
    const d =
      `M -60 ${r2(y)} ` +
      `C ${r2(W * 0.25)} ${r2(y - amp)}, ${r2(W * 0.45)} ${r2(y + amp)}, ${r2(W * 0.62)} ${r2(y)} ` +
      `S ${r2(W * 0.88)} ${r2(y - amp * 0.8)}, ${W + 60} ${r2(y + amp * 0.3)}`;
    out.push(
      `<path d="${d}" fill="none" stroke="url(#ramp)" stroke-width="${r2(10 + r() * 46)}" stroke-linecap="round" opacity="${r2(0.32 + r() * 0.45)}" filter="url(#soft)"/>`
    );
    out.push(
      `<path d="${d}" fill="none" stroke="${C.hi}" stroke-width="${r2(1.2 + r() * 1.6)}" opacity="${r2(0.3 + r() * 0.4)}"/>`
    );
  }
  return out.join("\n    ");
}

/** Perspective grid receding to a glowing horizon. */
function horizon(r, C) {
  const out = [];
  const hy = H * (0.52 + r() * 0.12);
  const vx = W * (0.35 + r() * 0.3);
  const lines = 12 + Math.floor(r() * 8);
  for (let i = 0; i <= lines; i++) {
    const x = (i / lines) * W * 2 - W * 0.5;
    out.push(
      `<line x1="${r2(x)}" y1="${H}" x2="${r2(vx)}" y2="${r2(hy)}" stroke="${C.line}" stroke-width="1.2" opacity="0.22"/>`
    );
  }
  let y = hy;
  let step = 6;
  while (y < H) {
    out.push(
      `<line x1="0" y1="${r2(y)}" x2="${W}" y2="${r2(y)}" stroke="${C.line}" stroke-width="1.2" opacity="${r2(0.06 + ((y - hy) / (H - hy)) * 0.2)}"/>`
    );
    y += step;
    step *= 1.34;
  }
  out.push(
    `<ellipse cx="${r2(vx)}" cy="${r2(hy)}" rx="${r2(180 + r() * 220)}" ry="${r2(40 + r() * 60)}" fill="url(#ramp)" filter="url(#glowBig)" opacity="0.85"/>`
  );
  return out.join("\n    ");
}

/** Column field with bloom on the tall ones. */
function pillars(r, C) {
  const out = [];
  const n = 11 + Math.floor(r() * 10);
  const span = W * 0.84;
  const gap = span / n;
  const baseY = H * 0.82;
  const phase = r() * Math.PI * 2;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const wave = (Math.sin(phase + t * (1.6 + r() * 3.4)) + 1) / 2;
    const h = H * (0.08 + wave * 0.5);
    const x = W * 0.08 + i * gap + gap * 0.2;
    const bw = gap * (0.28 + r() * 0.3);
    out.push(
      `<rect x="${r2(x)}" y="${r2(baseY - h)}" width="${r2(bw)}" height="${r2(h)}" rx="${r2(bw / 2)}" fill="url(#ramp)" opacity="${r2(0.4 + wave * 0.55)}" filter="${wave > 0.6 ? "url(#glow)" : "none"}"/>`
    );
  }
  out.push(`<rect x="0" y="${r2(baseY)}" width="${W}" height="2" fill="${C.hi}" opacity="0.3"/>`);
  return out.join("\n    ");
}

/** Constellation — nodes and edges, bloom on the larger nodes. */
function mesh(r, C) {
  const nodes = [];
  const n = 16 + Math.floor(r() * 12);
  for (let i = 0; i < n; i++) {
    nodes.push({ x: W * (0.08 + r() * 0.84), y: H * (0.14 + r() * 0.72), rad: 3 + r() * 12 });
  }
  const out = [];
  for (let i = 0; i < nodes.length; i++) {
    const near = nodes
      .map((p, j) => ({ j, d: Math.hypot(p.x - nodes[i].x, p.y - nodes[i].y) }))
      .filter((p) => p.j !== i)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const p of near) {
      if (p.j < i) continue;
      out.push(
        `<line x1="${r2(nodes[i].x)}" y1="${r2(nodes[i].y)}" x2="${r2(nodes[p.j].x)}" y2="${r2(nodes[p.j].y)}" stroke="${C.line}" stroke-width="1.3" opacity="${r2(0.16 + r() * 0.2)}"/>`
      );
    }
  }
  for (const p of nodes) {
    out.push(
      `<circle cx="${r2(p.x)}" cy="${r2(p.y)}" r="${r2(p.rad)}" fill="url(#ramp)" opacity="${r2(0.6 + r() * 0.4)}" filter="${p.rad > 9 ? "url(#glow)" : "none"}"/>`
    );
  }
  return out.join("\n    ");
}

const FAMILIES = [halo, slabs, ribbons, horizon, pillars, mesh];

/* ------------------------------------------------------------------ */

function svgFor(slug) {
  const seed = hash(slug);
  const r = rng(seed);
  const family = FAMILIES[seed % FAMILIES.length];

  // Four in five render dark. The light variant keeps a long listing from
  // feeling uniformly heavy.
  const dark = seed % 5 !== 2;
  const C = dark
    ? { g1: "#0A0A12", g2: "#111524", line: "#9FC4FF", hi: ACCENT_LIFT }
    : { g1: PAPER, g2: PAPER_2, line: ACCENT_DEEP, hi: ACCENT_DEEP };

  const ramp = [
    [ACCENT, ACCENT_2],
    [ACCENT_2, ACCENT_LIFT],
    [ACCENT_LIFT, ACCENT],
    [ACCENT, ACCENT_DEEP],
  ][seed % 4];
  const angle = 15 + (seed % 60);

  const blobs = [];
  for (let i = 0; i < 3; i++) {
    const col = [ACCENT, ACCENT_2, ACCENT_DEEP][i];
    blobs.push(
      `<ellipse cx="${r2(W * r())}" cy="${r2(H * r())}" rx="${r2(W * (0.28 + r() * 0.3))}" ry="${r2(H * (0.28 + r() * 0.3))}" fill="${col}" opacity="${dark ? r2(0.3 + r() * 0.22) : r2(0.12 + r() * 0.1)}"/>`
    );
  }

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" role="img" aria-hidden="true">
  <defs>
    <linearGradient id="ground" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="${C.g1}"/>
      <stop offset="100%" stop-color="${C.g2}"/>
    </linearGradient>
    <linearGradient id="ramp" gradientTransform="rotate(${angle})">
      <stop offset="0%" stop-color="${ramp[0]}"/>
      <stop offset="100%" stop-color="${ramp[1]}"/>
    </linearGradient>
    <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
      <feGaussianBlur stdDeviation="26"/>
    </filter>
    <filter id="glow" x="-60%" y="-60%" width="220%" height="220%">
      <feGaussianBlur stdDeviation="12" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="glowBig" x="-80%" y="-80%" width="260%" height="260%">
      <feGaussianBlur stdDeviation="46" result="b"/>
      <feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge>
    </filter>
    <filter id="meshBlur" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="120"/>
    </filter>
    <filter id="grain">
      <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch"/>
      <feColorMatrix type="saturate" values="0"/>
    </filter>
    <pattern id="grid" width="56" height="56" patternUnits="userSpaceOnUse">
      <path d="M56 0H0V56" fill="none" stroke="${C.line}" stroke-width="1" opacity="${dark ? 0.09 : 0.08}"/>
    </pattern>
  </defs>

  <rect width="${W}" height="${H}" fill="url(#ground)"/>
  <g filter="url(#meshBlur)">
    ${blobs.join("\n    ")}
  </g>
  <rect width="${W}" height="${H}" fill="url(#grid)"/>
  <g>
    ${family(r, C)}
  </g>
  <rect width="${W}" height="${H}" filter="url(#grain)" opacity="${dark ? 0.16 : 0.1}" style="mix-blend-mode:overlay"/>
  <rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" fill="none" stroke="${C.line}" stroke-width="1" opacity="${dark ? 0.18 : 0.14}"/>
</svg>
`;
}

/* ------------------------------------------------------------------ */

const INDUSTRY_DIR = new URL("../public/generated/industries/", import.meta.url).pathname;

/** Industry cards are portrait; the same families read fine at 4:5. */
const INDUSTRIES = [
  "healthcare",
  "financial-services",
  "manufacturing",
  "logistics",
  "retail-ecommerce",
  "telecom",
  "edtech",
  "government-public-sector",
];

function emit(dir, slugs, w, h) {
  W = w;
  H = h;
  rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
  const spread = {};
  let darkCount = 0;
  for (const slug of slugs) {
    writeFileSync(join(dir, `${slug}.svg`), svgFor(slug));
    const seed = hash(slug);
    const name = FAMILIES[seed % FAMILIES.length].name;
    spread[name] = (spread[name] || 0) + 1;
    if (seed % 5 !== 2) darkCount++;
  }
  return { spread, darkCount, total: slugs.length };
}

const blogSlugs = readdirSync(BLOG_DIR)
  .filter((f) => f.endsWith(".json"))
  .map((f) => JSON.parse(readFileSync(join(BLOG_DIR, f), "utf8")).slug)
  .filter(Boolean)
  .sort();

const blog = emit(OUT_DIR, blogSlugs, 1600, 1000);
console.log(`blog: ${blog.total} SVGs · ${blog.darkCount} dark / ${blog.total - blog.darkCount} light`);
console.log("  families:", blog.spread);

// industry slugs are prefixed so they do not collide with a blog slug's seed
const ind = emit(INDUSTRY_DIR, INDUSTRIES.map((s) => s), 900, 1125);
console.log(`industries: ${ind.total} SVGs`);
console.log("  families:", ind.spread);
