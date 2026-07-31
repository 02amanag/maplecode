/**
 * One-time content extraction for the Seasia revamp.
 *
 * Parses the wget extraction (../www.seasiainfotech.com) into faithful, typed
 * JSON that drives the templated pages. Output is committed to src/content.
 *
 *   node scripts/extract.mjs
 */
import { parse } from "node-html-parser";
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, rmSync } from "node:fs";
import { join, basename } from "node:path";

const SRC = new URL("../../www.seasiainfotech.com/", import.meta.url).pathname;
const OUT = new URL("../src/content/", import.meta.url).pathname;
const PUBLIC = new URL("../public/", import.meta.url).pathname;

/** True if a local asset path resolves to a real file in public/ (externals pass through). */
function assetOk(p) {
  if (!p) return false;
  if (!p.startsWith("/")) return true; // external — leave for the browser
  try {
    return existsSync(join(PUBLIC, decodeURIComponent(p)));
  } catch {
    return false;
  }
}

/* ----------------------------- type sets ----------------------------- */
const SET = {
  technology: new Set([
    "amazon-web-services", "microsoft-tech", "cloud-computing-solutions",
    "java-development-services", "python-development-services",
    "react-native-development-services", ".net-development-services",
    "node-js-development-services", "php-development-services",
    "javascript-development-services", "ruby-on-rails-ror-development-services",
    "ai-ml-services", "blockchain-application-experts", "web3-development-services",
    "data-science-consulting-services", "open-source",
    "database-development-services", "power-bi-tableau-visualization",
    "microsoft", "ai-ml-services",
  ]),
  industry: new Set([
    "healthcare-software-development", "bfsi-software-development",
    "manufacturing-software-development", "education-software-development",
    "telecom-software-development", "ecommerce-software-development",
    "government-public-sector", "real-estate-software-solutions",
    "communication-media-technology", "travel-hospitality-software-development",
    "logistics-software-development", "electric-vehicle-software-development",
    "fintech-software-development",
    // short-name alias pages (duplicate content kept faithfully)
    "bfsi", "healthcare", "edtech", "communication-media", "manufacturing",
    "logistics", "telecom", "fintech", "realestate", "retail-ecommerce",
    "travel-hospitality", "electric-vehicle-software", "healthcare-it-services",
  ]),
  accelerator: new Set([
    "ai-coachx", "moboraptor", "raptorvista", "bugbot", "devopsgenie", "infralens",
    "ai-inspectx", "intelliextract", "prodacker", "revizoboard", "leadsportal",
    "inventory-management", "real-erp", "infrasecure",
  ]),
  company: new Set([
    "about-us", "engagement-models", "seasia-agile-model",
    "custom-software-development-company-dubai",
    "software-development-company-california", "contact", "partnership",
    "testimonials",
  ]),
  legal: new Set(["privacy-policy", "terms-conditions", "cookie-policy"]),
  service: new Set([
    "ai-cognitive-technology", "artificial-intelligence-consulting",
    "machine-learning-model-development", "nlp-and-computer-vision-development",
    "generative-ai", "agentic-ai", "large-language-model-development",
    "retrieval-augmented-generation", "prompt-engineering-services",
    "ai-chatbot-development-experts", "rpa-solutions",
    "cloud-modernization-services", "cloud-migration-services",
    "cloud-native-applications", "cloud-computing-services",
    "cloud-security-compliance", "infrastructure-services", "devops-services",
    "platform-engineering", "application-services",
    "mobile-app-development-services", "web-development-services",
    "software-development-services", "ios-app-development",
    "android-app-development", "cross-platform-mobile-app-development",
    "api-first-development-services", "microservices-headless-cms-development",
    "low-code-no-code-development", "digital-commerce-services",
    "cyber-security-services", "data-analytics-services",
    "digital-transformation-services", "quality-engineering-services",
    "managed-it-services", "maintenance-services", "it-consulting-services",
    "ui-ux-design-services",
    // sub-services & aliases that exist as their own pages
    "ai-threat-detection", "big-data", "bpm-automation",
    "cloud-security-posture-management", "data-warehouse-services",
    "dataops-services", "document-processing-services",
    "predictive-analytics-services", "iam-solutions",
    "penetration-testing-services", "security-testing-services",
    "iot-development-services", "it-outsourcing", "it-support",
    "sustainable-it-solutions", "zoho-crm-automation-services",
    "system-design-architecture", "enterprise-architecture",
    "machine-learning-services", "digital-marketing-transformation",
    "banking-consulting-services", "artificial-intelligence",
    "automation-testing-services", "bi-data-analytics", "ai-software-testing-services",
    "cloud-computing-services", "chatbot-experts",
  ]),
  caseStudy: new Set([
    "ai-learning-management-system", "ai-legal-document-management-software",
    "ai-powered-journaling-platform-development", "ai-powered-video-creation-tool",
    "ai-sales-intelligence-platform-development", "better-fleet-platform",
    "bike-riding-app", "bsa-drone-application", "cardio-app-development",
    "child-care-management-software", "coworking-space-web-development",
    "creator-monetization-platform-development", "custom-jdbc-driver-development",
    "disaster-management-software", "dmv-software", "election-management-software",
    "elocations-real-estate-app", "enterprise-communication-app-development",
    "enterprise-data-sync-development", "enterprise-tiger", "escooter-app-development",
    "event-booking-app", "gifting-app-development", "healthcare-app",
    "hospital-management-software", "legal-community-platform-development",
    "lms-development-teachercool",
    "luxury-furniture-website-development-ateliers-london",
    "mental-health-app-development", "mesusu-app-security-assessment",
    "mindfulness-app-development", "online-gis-mapping-software",
    "online-law-library-software", "online-uniform-builder-tool",
    "orchestro-ai-llm-chatbot", "rate-my-coach-web-development",
    "real-estate-erp-software", "realesta-ai-real-estate-investment-platform",
    "salon-booking-app", "screen-damage-detection",
    "solar-and-battery-management-app-development",
    "swrahan-astrology-numerology-platform", "trackninja-motorsport-app",
    "virtual-dressing-room-app", "vocabulary-builder-app", "gaming-app-development",
    "health-benefits-management-software", "wellness-booking-app", "releasaurs",
  ]),
};

/** Slugs with dedicated routes or listing/index pages (not rendered by [slug]). */
const SKIP = new Set([
  "index", "blog", "news", "case-study", "sitemap", "404", "feed",
  "thought-leadership", "industries", "services", "technologies",
  "accelerators", "portfolio", "software-and-platforms",
]);

/* ----------------------------- helpers ----------------------------- */
const ASSET_DIRS = ["images", "uploads", "revamp", "shapes", "favicon_io"];

function clean(s = "") {
  return s.replace(/ /g, " ").replace(/\s+/g, " ").trim();
}

function tryDecode(s) {
  try {
    return decodeURIComponent(s);
  } catch {
    return s;
  }
}

function normAsset(src = "") {
  if (!src) return "";
  src = src.trim();
  // unwrap Next.js image optimizer URLs → the real underlying asset
  if (/_next\/image/.test(src) || /%2Fimage|%3Furl=/.test(src)) {
    const dec = tryDecode(src);
    const m = dec.match(/[?&]url=([^&]+)/);
    if (m) src = tryDecode(m[1]);
  }
  // localize the original domain / dev hosts — we host these assets ourselves
  src = src.replace(/^https?:\/\/(www\.)?seasiainfotech\.com/i, "");
  src = src.replace(/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?/i, "");
  // any other absolute URL whose path points at our asset dirs → localize
  const abs = src.match(/^https?:\/\/[^/]+(\/(?:images|uploads|revamp|shapes|favicon_io|_next)\/.*)$/i);
  if (abs) src = abs[1];
  if (!src) return "";
  if (/^(https?:)?\/\//.test(src) || src.startsWith("data:")) return src;
  src = src.replace(/^\.?\//, "");
  const first = src.split("/")[0];
  if (ASSET_DIRS.includes(first) || src === "logo.svg" || src.endsWith(".svg") || src.endsWith(".webp") || src.endsWith(".png") || src.endsWith(".jpg") || src.endsWith(".jpeg")) {
    return "/" + src;
  }
  return src.startsWith("/") ? src : "/" + src;
}

function bgImageOf(el) {
  const cls = el.getAttribute("class") || "";
  const m = cls.match(/bg-\[url\((['"]?)(.*?)\1\)\]/);
  if (m) return normAsset(m[2]);
  const style = el.getAttribute("style") || "";
  const sm = style.match(/url\((['"]?)(.*?)\1\)/);
  if (sm) return normAsset(sm[2]);
  return undefined;
}

function imagesOf(el, cap = 14) {
  const seen = new Set();
  const out = [];
  for (const img of el.querySelectorAll("img")) {
    let src = img.getAttribute("src") || img.getAttribute("data-src") || "";
    src = normAsset(src);
    if (!src || src.startsWith("data:") || seen.has(src) || !assetOk(src)) continue;
    seen.add(src);
    out.push({ src, alt: clean(img.getAttribute("alt") || "") });
    if (out.length >= cap) break;
  }
  return out;
}

function paragraphsOf(el, cap = 16) {
  const out = [];
  for (const p of el.querySelectorAll("p")) {
    const t = clean(p.text);
    if (t.length > 1 && !out.includes(t)) out.push(t);
    if (out.length >= cap) break;
  }
  return out;
}

function bulletsOf(el, cap = 40) {
  const out = [];
  for (const li of el.querySelectorAll("li")) {
    const t = clean(li.text);
    if (t.length > 1 && t.length < 400 && !out.includes(t)) out.push(t);
    if (out.length >= cap) break;
  }
  return out;
}

/** Grouped logos: find the container whose children are each {sub-heading + logos}. */
function groupsOf(sec) {
  for (const c of sec.querySelectorAll("div")) {
    const kids = c.childNodes.filter((n) => n.nodeType === 1);
    if (kids.length < 2) continue;
    const groupKids = kids.filter(
      (k) => k.querySelector("h3, h4, h5, h6") && k.querySelectorAll("img").length > 0
    );
    const imgKids = kids.filter((k) => k.querySelectorAll("img").length > 0);
    if (groupKids.length >= 2 && groupKids.length === imgKids.length) {
      const out = [];
      const seen = new Set();
      for (const k of groupKids) {
        const label = clean(k.querySelector("h3, h4, h5, h6").text);
        if (!label || label.length > 40 || seen.has(label)) continue;
        const logos = imagesOf(k, 10);
        if (logos.length) {
          seen.add(label);
          out.push({ label, logos });
        }
      }
      if (out.length >= 2) return out;
    }
  }
  return [];
}

/** Structured sub-cards: heading-like elements (h3–h6) paired with their description. */
function itemsOf(sec, headingEl) {
  const out = [];
  const seen = new Set();
  for (const h of sec.querySelectorAll("h3, h4, h5, h6")) {
    if (h === headingEl) continue;
    const title = clean(h.text);
    if (!title || title.length > 90 || /\?$/.test(title) || seen.has(title)) continue;
    let desc = "";
    let n = h.nextElementSibling;
    let guard = 0;
    while (n && guard++ < 3) {
      const tag = (n.rawTagName || "").toLowerCase();
      if (["h2", "h3", "h4", "h5", "h6"].includes(tag)) break;
      const t = clean(n.text);
      if (t.length > 3) { desc = t; break; }
      n = n.nextElementSibling;
    }
    seen.add(title);
    out.push({ title, text: desc.slice(0, 360) });
  }
  return out;
}

function topLevelSections(main) {
  return main.querySelectorAll("section").filter((s) => {
    let p = s.parentNode;
    while (p && p !== main) {
      if (p.rawTagName === "section") return false;
      p = p.parentNode;
    }
    return true;
  });
}

function classifyKind(heading, paragraphs, bullets, images) {
  const h = (heading || "").toLowerCase();
  if (/frequently asked|faqs?\b/.test(h)) return "faq";
  if (/^(let|let.s|ready|talk to|get started|contact us|book a|schedule|start your|build the future|partner with)/.test(h)) return "cta";
  if (/partner|trusted by|certif|accredit|recognition|award/.test(h) && images.length >= 3) return "logos";
  if (images.length >= 4 && paragraphs.length <= 1 && bullets.length === 0) return "logos";
  return "generic";
}

function parseFaqs(section) {
  const items = [];
  for (const btn of section.querySelectorAll("button")) {
    const q = clean(btn.text);
    if (!q || !/\?$/.test(q)) continue;
    const ans = btn.nextElementSibling;
    const a = ans ? clean(ans.text) : "";
    if (q) items.push({ q, a });
  }
  // fallback: question-like headings followed by paragraphs
  if (items.length === 0) {
    const kids = section.querySelectorAll("h3, h4, summary, dt");
    for (const k of kids) {
      const q = clean(k.text);
      if (/\?$/.test(q)) {
        const a = clean(k.nextElementSibling?.text || "");
        items.push({ q, a });
      }
    }
  }
  return items;
}

function meta(root, name, attr = "name") {
  const el = root.querySelector(`meta[${attr}="${name}"]`);
  return el ? el.getAttribute("content") || "" : "";
}

/* ----------------------------- page extractor ----------------------------- */
function extractPage(html, slug, type) {
  const root = parse(html);
  root.querySelectorAll("script, style, noscript").forEach((n) => n.remove());

  const metaTitle = clean(root.querySelector("title")?.text || "");
  const description = clean(meta(root, "description") || meta(root, "og:description", "property"));
  const canonical = root.querySelector('link[rel="canonical"]')?.getAttribute("href") || "";
  const ogRaw = normAsset(meta(root, "og:image", "property"));
  const ogImage = assetOk(ogRaw) ? ogRaw : "";

  const main = root.querySelector("main") || root.querySelector("body");
  const sections = topLevelSections(main);

  // hero = first section with an h1 (fallback first section)
  let heroSec = sections.find((s) => s.querySelector("h1")) || sections[0];
  const h1 = heroSec?.querySelector("h1");
  const title = clean(h1?.text || metaTitle.replace(/\s*[-|]\s*Seasia.*/i, ""));
  const heroLead = heroSec ? paragraphsOf(heroSec, 3) : [];
  const heroImgs = heroSec ? imagesOf(heroSec, 2) : [];
  const heroBg = heroSec ? bgImageOf(heroSec) : undefined;
  // Skip decorative chrome (corners, shapes, blobs) — prefer a real visual,
  // falling back to the page's og:image (usually the product/representative shot).
  const decorative = /corner|shape|dots|ellipse|blur|circle|gradient|bgimage|banner-?home|^bg[-.]|-bg\./i;
  const heroImg =
    heroImgs.map((im) => im.src).find((src) => !decorative.test(src.split("/").pop())) ||
    ogImage ||
    undefined;
  const hero = {
    title,
    lead: heroLead,
    bgImage: assetOk(heroBg) ? heroBg : undefined,
    image: heroImg,
  };

  const outSections = [];
  for (const sec of sections) {
    if (sec === heroSec) continue;
    const headingEl = sec.querySelector("h2") || sec.querySelector("h3");
    const heading = clean(headingEl?.text || "");
    const paragraphs = paragraphsOf(sec);
    const bullets = bulletsOf(sec);
    const images = imagesOf(sec);
    const bgImage = bgImageOf(sec);
    if (!heading && paragraphs.length === 0 && bullets.length === 0 && images.length === 0) continue;
    const kind = classifyKind(heading, paragraphs, bullets, images);
    const block = { kind, heading: heading || undefined, paragraphs, bullets, images, bgImage };
    if (kind === "faq") {
      block.faqs = parseFaqs(sec);
      block.paragraphs = [];
      block.bullets = [];
    } else if (kind === "generic") {
      const items = itemsOf(sec, headingEl).filter((it) => it.text);
      if (items.length >= 2) {
        block.items = items;
        const used = new Set([...items.map((i) => i.text), ...items.map((i) => i.title)]);
        block.paragraphs = paragraphs.filter((p) => !used.has(p));
        block.bullets = bullets.filter((b) => !used.has(b));
      }
    } else if (kind === "logos") {
      const groups = groupsOf(sec);
      if (groups.length >= 2) block.groups = groups;
    }
    outSections.push(block);
  }

  return { slug, type, title, metaTitle, description, canonical, ogImage, hero, sections: outSections };
}

/* ----------------------------- blog extractor ----------------------------- */
const KEEP_TAGS = new Set([
  "p", "h2", "h3", "h4", "h5", "ul", "ol", "li", "a", "img", "strong", "em",
  "b", "i", "blockquote", "table", "thead", "tbody", "tr", "th", "td", "br",
  "figure", "figcaption", "code", "pre", "hr",
]);
const KEEP_ATTRS = new Set(["href", "src", "alt", "colspan", "rowspan", "datetime"]);

function sanitizeBody(article) {
  // drop obvious non-article chrome
  article
    .querySelectorAll(
      "nav, header, footer, aside, form, button, iframe, [class*=related], [class*=share], [class*=social], [class*=author-box], [class*=newsletter], [class*=subscribe], [class*=sidebar], [class*=breadcrumb], [class*=comment], [class*=cta]"
    )
    .forEach((n) => n.remove());

  for (const el of article.querySelectorAll("*")) {
    const tag = el.rawTagName?.toLowerCase();
    if (!tag) continue;
    if (!KEEP_TAGS.has(tag)) {
      // unwrap: replace element with its inner content
      el.replaceWith(...el.childNodes);
      continue;
    }
    for (const attr of Object.keys(el.attributes)) {
      if (!KEEP_ATTRS.has(attr)) el.removeAttribute(attr);
    }
    if (tag === "img") {
      el.setAttribute("src", normAsset(el.getAttribute("src") || ""));
      el.setAttribute("loading", "lazy");
    }
    if (tag === "a") {
      let href = el.getAttribute("href") || "";
      if (/seasiainfotech\.com/.test(href)) href = href.replace(/https?:\/\/(www\.)?seasiainfotech\.com/, "");
      href = href.replace(/\.html(?=$|[#?])/, "");
      if (href === "") href = "#";
      el.setAttribute("href", href);
    }
  }
  return article.innerHTML.replace(/\s+\n/g, "\n").trim();
}

function extractBlog(html, slug) {
  const root = parse(html);
  root.querySelectorAll("script, style, noscript").forEach((n) => n.remove());
  const metaTitle = clean(root.querySelector("title")?.text || "");
  const description = clean(meta(root, "description") || meta(root, "og:description", "property"));
  const title = clean(root.querySelector("h1")?.text || metaTitle.replace(/\s*[-|]\s*Seasia.*/i, ""));
  const heroRaw = normAsset(meta(root, "og:image", "property"));
  const heroImage = assetOk(heroRaw) ? heroRaw : "";
  const date =
    meta(root, "article:published_time", "property") ||
    root.querySelector("time")?.getAttribute("datetime") ||
    "";
  const category = meta(root, "article:section", "property") || "";
  const author = meta(root, "author") || meta(root, "article:author", "property") || "Seasia Infotech";

  const article =
    root.querySelector("article") ||
    root.querySelector("main") ||
    root.querySelector("body");
  // remove the leading h1 (template renders title) to avoid duplication
  article.querySelector("h1")?.remove();
  const bodyHtml = sanitizeBody(article);
  const words = clean(article.text).split(/\s+/).length;
  const readingTime = Math.max(1, Math.round(words / 200));

  return { slug, title, description, date: date || undefined, category: category || undefined, author, heroImage: heroImage || undefined, readingTime, bodyHtml };
}

/* ----------------------------- type resolution ----------------------------- */
const TYPE_ALIAS = { caseStudy: "case-study" };
function resolveType(slug, html) {
  for (const [type, set] of Object.entries(SET)) {
    if (set.has(slug)) return TYPE_ALIAS[type] || type;
  }
  // tightened structural heuristic: needs a project framing + a delivery section
  if (/business challenge/i.test(html) && /(features delivered|tech stack & tooling|solution delivered|the solution)/i.test(html)) {
    return "case-study";
  }
  if (/(services|development|solutions|consulting)$/.test(slug)) return "service";
  return "generic";
}

/* ----------------------------- run ----------------------------- */
function reset(dir) {
  if (existsSync(dir)) rmSync(dir, { recursive: true, force: true });
  mkdirSync(dir, { recursive: true });
}

function main() {
  reset(join(OUT, "pages"));
  reset(join(OUT, "blog"));
  reset(join(OUT, "news"));

  const registry = [];
  const counts = {};

  // root-level marketing pages
  for (const file of readdirSync(SRC)) {
    if (!file.endsWith(".html") || file.includes("?")) continue;
    const slug = basename(file, ".html");
    if (SKIP.has(slug)) continue;
    const html = readFileSync(join(SRC, file), "utf8");
    const type = resolveType(slug, html);
    let page;
    try {
      page = extractPage(html, slug, type);
    } catch (e) {
      console.warn("skip page", slug, e.message);
      continue;
    }
    if (!page.title) continue;
    writeFileSync(join(OUT, "pages", slug + ".json"), JSON.stringify(page));
    registry.push({ slug, type });
    counts[type] = (counts[type] || 0) + 1;
  }

  // Collect {slug, file} for a content dir: top-level <slug>.html + <slug>/index.html.
  // Top-level files win on slug collision.
  function collectPosts(dir) {
    const map = new Map();
    if (!existsSync(dir)) return map;
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isFile() && entry.name.endsWith(".html") && !entry.name.includes("?")) {
        const slug = basename(entry.name, ".html");
        if (slug === "index") continue;
        map.set(slug, join(dir, entry.name)); // top-level: set/override
      }
    }
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        const idx = join(dir, entry.name, "index.html");
        if (existsSync(idx) && !map.has(entry.name)) map.set(entry.name, idx);
      }
    }
    return map;
  }

  // blogs
  const blogIndex = [];
  for (const [slug, file] of collectPosts(join(SRC, "blog"))) {
    if (slug === "blog" || /^page$|^\d+$/.test(slug)) continue;
    try {
      const post = extractBlog(readFileSync(file, "utf8"), slug);
      if (!post.title || post.bodyHtml.length < 200) continue;
      writeFileSync(join(OUT, "blog", slug + ".json"), JSON.stringify(post));
      blogIndex.push({ slug: post.slug, title: post.title, description: post.description, date: post.date, category: post.category, heroImage: post.heroImage, readingTime: post.readingTime });
    } catch (e) {
      console.warn("skip blog", slug, e.message);
    }
  }

  // news
  const newsIndex = [];
  for (const [slug, file] of collectPosts(join(SRC, "news"))) {
    if (slug === "news") continue;
    try {
      const post = extractBlog(readFileSync(file, "utf8"), slug);
      if (!post.title) continue;
      writeFileSync(join(OUT, "news", slug + ".json"), JSON.stringify(post));
      newsIndex.push({ slug: post.slug, title: post.title, description: post.description, date: post.date, heroImage: post.heroImage, readingTime: post.readingTime });
    } catch (e) {
      console.warn("skip news", slug, e.message);
    }
  }

  registry.sort((a, b) => a.slug.localeCompare(b.slug));
  blogIndex.sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  writeFileSync(
    join(OUT, "registry.ts"),
    `// AUTO-GENERATED by scripts/extract.mjs — do not edit.\n` +
      `import type { RegistryEntry } from "@/types/content";\n\n` +
      `export const registry: RegistryEntry[] = ${JSON.stringify(registry, null, 0)};\n\n` +
      `export const registryBySlug: Record<string, RegistryEntry> = Object.fromEntries(registry.map((e) => [e.slug, e]));\n`
  );
  writeFileSync(join(OUT, "blog-index.json"), JSON.stringify(blogIndex, null, 0));
  writeFileSync(join(OUT, "news-index.json"), JSON.stringify(newsIndex, null, 0));

  console.log("\n=== extraction complete ===");
  console.log("pages by type:", counts);
  console.log("total pages:", registry.length, "| blogs:", blogIndex.length, "| news:", newsIndex.length);
}

main();
