import Image from "next/image";
import Accordion from "@/components/ui/Accordion";
import LogoWall from "@/components/ui/LogoWall";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { BranchGlyph, BranchNode } from "@/components/brand/BranchRail";
import { cn } from "@/lib/utils";
import type { ContentSection } from "@/types/content";

/**
 * Section archetypes — docs/BRAND-UI-REVAMP.md §2.4.
 *
 * The old renderer had four variants of the same card grid, which is why every
 * page read as four identical text blocks. Each archetype here has a different
 * shape, a different ground and a different reason to exist; `PageTemplate`
 * picks one per section from the section's content and enforces the rotation
 * rules (no repeat in a row, at most one dark slab, sequence numbers only where
 * the order actually means something).
 */
export type Archetype =
  | "slab"
  | "split-sticky"
  | "ledger"
  | "quilt"
  | "spec-panel"
  | "statement"
  | "prose"
  | "figure"
  | "logos"
  | "faq";

export interface SectionProps {
  section: ContentSection;
  index: number;
  archetype: Archetype;
  /** Hero images, so a section never repeats one that is already on the page. */
  heroSrcs?: string[];
}

const seq = (i: number) => String(i + 1).padStart(2, "0");

/* ---------------------------------------------------------------- heading */

function Heading({
  section,
  invert = false,
  className,
}: {
  section: ContentSection;
  invert?: boolean;
  className?: string;
}) {
  if (!section.heading) return null;
  return (
    <h2 className={cn("text-[length:var(--text-h2)]", invert && "text-canvas", className)}>
      {section.heading}
    </h2>
  );
}

function Paragraphs({
  items,
  invert = false,
  className,
}: {
  items: string[];
  invert?: boolean;
  className?: string;
}) {
  if (!items.length) return null;
  return (
    <div className={cn("space-y-5", className)}>
      {items.map((p, i) => (
        <p
          key={i}
          className={cn("leading-relaxed", invert ? "text-canvas/70" : "text-ink-soft")}
        >
          {p}
        </p>
      ))}
    </div>
  );
}

/* -------------------------------------------------------------- archetypes */

/** One statement on the oxblood anchor. At most one per page. */
function Slab({ section }: { section: ContentSection }) {
  return (
    <section className="section surface-dark on-dark wash-dark relative">
      <span className="side-label left-6 top-24 text-canvas/40">Limits</span>
      <div className="container-wide">
        <Reveal className="max-w-3xl">
          <BranchGlyph className="mb-9 opacity-70" />
          <Heading section={section} invert />
          <Paragraphs items={section.paragraphs.slice(0, 2)} invert className="mt-7 max-w-2xl" />
        </Reveal>
        {section.bullets.length > 0 && (
          <Stagger className="mt-12 grid gap-x-10 gap-y-4 border-t border-line-dark pt-8 md:grid-cols-2">
            {section.bullets.map((b, i) => (
              <StaggerItem key={i}>
                <p className="flex gap-4 text-canvas/75">
                  <span className="mt-3 h-px w-5 shrink-0 bg-accent-bright" />
                  <span>{b}</span>
                </p>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    </section>
  );
}

/** Heading holds position while its items scroll past. */
function SplitSticky({ section }: { section: ContentSection }) {
  const items = section.items ?? [];
  return (
    <section className="section wash-left relative">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Reveal>
              <Heading section={section} />
              <Paragraphs items={section.paragraphs.slice(0, 1)} className="mt-6" />
            </Reveal>
          </div>
          <Stagger className="border-t border-line">
            {items.map((item) => (
              <StaggerItem key={item.title}>
                <div className="border-b border-line py-7">
                  <h3 className="font-display text-[length:var(--text-h3)] leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-2xl leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/** A real sequence. The only archetype besides the rail that may be numbered. */
function Ledger({ section }: { section: ContentSection }) {
  const items = section.items ?? [];
  return (
    <section className="section surface-canvas-2">
      <div className="container-wide">
        <Reveal className="max-w-2xl">
          <Heading section={section} />
          <Paragraphs items={section.paragraphs.slice(0, 1)} className="mt-6" />
        </Reveal>
        <Stagger className="mt-12 border-t border-line-strong">
          {items.map((item, i) => (
            <StaggerItem key={item.title}>
              <div className="grid gap-3 border-b border-line py-7 md:grid-cols-[3rem_minmax(0,18rem)_1fr] md:gap-8">
                <span className="seq md:pt-2">{seq(i)}</span>
                <h3 className="font-display text-[1.25rem] leading-tight text-ink">
                  {item.title}
                </h3>
                <p className="leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Steps on the rail — the signature, used where the order is the point. */
function RailSteps({ section }: { section: ContentSection }) {
  const items = section.items ?? [];
  return (
    <section className="section surface-accent-tint grid-faint relative">
      <span className="side-label left-6 top-24">Sequence</span>
      <div className="container-wide">
        <Reveal className="max-w-2xl">
          <Heading section={section} />
          <Paragraphs items={section.paragraphs.slice(0, 1)} className="mt-6" />
        </Reveal>
        <Stagger className="mt-14 max-w-3xl">
          {items.map((item, i) => (
            <StaggerItem key={item.title}>
              <div className="flex gap-6">
                <div className="flex flex-col items-center">
                  <BranchNode className="bg-accent-tint" />
                  {i < items.length - 1 && <span className="w-px flex-1 bg-accent-ink/30" />}
                </div>
                <div className="pb-10">
                  <span className="seq">{seq(i)}</span>
                  <h3 className="mt-2 font-display text-[length:var(--text-h3)] leading-tight text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-xl leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

/** Items of unequal weight: the first gets the room, the rest sit beside it. */
function Quilt({ section }: { section: ContentSection }) {
  const items = section.items ?? [];
  const [first, ...rest] = items;
  if (!first) return null;
  return (
    <section className="section wash-right">
      <div className="container-wide">
        <Reveal className="max-w-2xl">
          <Heading section={section} />
          <Paragraphs items={section.paragraphs.slice(0, 1)} className="mt-6" />
        </Reveal>

        <div className="mt-12 grid gap-px border border-line bg-line md:grid-cols-3">
          <Reveal className="md:col-span-1 md:row-span-2">
            <div className="flex h-full flex-col justify-between bg-surface p-8">
              <div>
                <h3 className="font-display text-[length:var(--text-h3)] leading-tight text-ink">
                  {first.title}
                </h3>
                <p className="mt-4 leading-relaxed text-ink-soft">{first.text}</p>
              </div>
              <span className="mt-8 h-px w-10 bg-accent-ink" />
            </div>
          </Reveal>
          {rest.map((item) => (
            <Reveal key={item.title}>
              <div className="h-full bg-surface p-7 transition-colors duration-300 hover:bg-canvas">
                <h3 className="font-display text-[1.15rem] leading-snug text-ink">
                  {item.title}
                </h3>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink-soft">{item.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/** Facts as key/value pairs. Reads as a spec sheet, not as marketing. */
function SpecPanel({ section }: { section: ContentSection }) {
  const items = section.items ?? [];
  return (
    <section className="section surface-canvas-2 wash-corners">
      <div className="container-wide">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,22rem)_1fr] lg:gap-20">
          <Reveal>
            <Heading section={section} />
            <Paragraphs items={section.paragraphs.slice(0, 1)} className="mt-6" />
          </Reveal>
          <Stagger className="grid gap-x-12 gap-y-px sm:grid-cols-2">
            {items.map((item) => (
              <StaggerItem key={item.title}>
                <div className="border-b border-line py-5">
                  <p className="font-mono text-[0.7rem] uppercase tracking-[0.14em] text-accent-ink">
                    {item.title}
                  </p>
                  <p className="mt-2 leading-relaxed text-ink-soft">{item.text}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

/** One sentence worth isolating, set in the display italic. */
function Statement({ section }: { section: ContentSection }) {
  const [first, ...rest] = section.paragraphs;
  return (
    <section className="section-tight wash-top border-y border-line">
      <div className="container-wide">
        <Reveal className="max-w-4xl py-8">
          {section.heading && <span className="label">{section.heading}</span>}
          <p className="statement mt-7">{first}</p>
          <Paragraphs items={rest.slice(0, 1)} className="mt-7 max-w-2xl" />
        </Reveal>
      </div>
    </section>
  );
}

/** Fallback: paragraphs and a bullet list, set as an article column. */
function Prose({ section }: { section: ContentSection }) {
  return (
    <section className="section wash-right relative">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-20">
          <Reveal>
            <Heading section={section} />
          </Reveal>
          <Reveal>
            <Paragraphs items={section.paragraphs} className="max-w-2xl" />
            {section.bullets.length > 0 && (
              <ul className="mt-8 max-w-2xl border-t border-line">
                {section.bullets.map((b, i) => (
                  <li key={i} className="flex gap-4 border-b border-line py-4 text-ink-soft">
                    <span className="mt-3 h-px w-5 shrink-0 bg-accent-ink" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/** Generated art with a caption. Plate, not a cropped photograph. */
function Figure({ section, heroSrcs = [] }: { section: ContentSection; heroSrcs?: string[] }) {
  const image = section.images.find((img) => !heroSrcs.includes(img.src));
  if (!image) return <Prose section={section} />;
  return (
    <section className="section surface-canvas-2">
      <div className="container-wide">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal>
            <Heading section={section} />
            <Paragraphs items={section.paragraphs} className="mt-6" />
          </Reveal>
          <Reveal>
            <figure>
              <div className="relative aspect-4/3 overflow-hidden rounded-[3px] border border-line bg-surface">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              {image.alt && (
                <figcaption className="mt-3 font-mono text-[0.72rem] uppercase tracking-[0.12em] text-muted">
                  {image.alt}
                </figcaption>
              )}
            </figure>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Logos({ section }: { section: ContentSection }) {
  const groups = section.groups ?? [];
  return (
    <section className="section-tight surface-accent-tint overflow-hidden">
      <div className="container-wide">
        <Reveal className="mb-10">
          {section.heading && <span className="label">{section.heading}</span>}
        </Reveal>
      </div>
      {groups.length > 0
        ? groups.map((g, i) => (
            <div key={g.label} className={i > 0 ? "mt-2" : undefined}>
              <LogoWall logos={g.logos} reverse={i % 2 === 1} />
            </div>
          ))
        : section.images.length > 0 && <LogoWall logos={section.images} />}
    </section>
  );
}

function Faq({ section }: { section: ContentSection }) {
  return (
    <section className="section wash-top relative">
      <div className="container-wide">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,20rem)_1fr] lg:gap-20">
          <Reveal>
            <span className="label">FAQ</span>
            <Heading section={section} className="mt-6" />
          </Reveal>
          <Reveal>
            <Accordion items={section.faqs ?? []} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ router */

export default function SectionRenderer({ section, archetype, heroSrcs }: SectionProps) {
  switch (archetype) {
    case "faq":
      return section.faqs?.length ? <Faq section={section} /> : null;
    case "logos":
      return <Logos section={section} />;
    case "slab":
      return <Slab section={section} />;
    case "split-sticky":
      return <SplitSticky section={section} />;
    case "ledger":
      return section.heading && /process|how we (work|engage)|steps|phases|engagement/i.test(section.heading) ? (
        <RailSteps section={section} />
      ) : (
        <Ledger section={section} />
      );
    case "quilt":
      return <Quilt section={section} />;
    case "spec-panel":
      return <SpecPanel section={section} />;
    case "statement":
      return <Statement section={section} />;
    case "figure":
      return <Figure section={section} heroSrcs={heroSrcs} />;
    default:
      return <Prose section={section} />;
  }
}
