import Image from "next/image";
import { cn } from "@/lib/utils";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import Accordion from "@/components/ui/Accordion";
import LogoWall from "@/components/ui/LogoWall";
import { Button } from "@/components/ui/Button";
import { Check, ArrowUpRight } from "@/components/ui/icons";
import { serviceIconList } from "@/components/ui/ServiceIcons";
import type { ContentSection } from "@/types/content";

export type SectionTone = "paper" | "muted" | "tint";

const toneBg: Record<SectionTone, string> = {
  paper: "bg-mesh-subtle",
  muted: "bg-section-warm",
  tint: "bg-section-tint",
};

interface Props {
  section: ContentSection;
  index: number;
  tone: SectionTone;
  /** Layout variant for item-card sections (0–3), rotated by PageTemplate. */
  variant: number;
  heroSrcs: string[];
}

function indexLabel(i: number) {
  return String(i + 1).padStart(2, "0");
}

export default function SectionRenderer({ section, index, tone, variant, heroSrcs }: Props) {
  if (section.kind === "faq" && section.faqs?.length) {
    return (
      <section className={cn("section", toneBg[tone])}>
        <div className="container-wide grid gap-x-12 gap-y-10 lg:grid-cols-12">
          <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="eyebrow">FAQ</span>
              <h2 className="mt-5 text-[length:var(--text-h2)] font-medium tracking-tight text-ink">
                {section.heading || "Frequently asked questions"}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-8">
            <Reveal>
              <Accordion items={section.faqs} />
            </Reveal>
          </div>
        </div>
      </section>
    );
  }

  // Grouped logos — "Tools & Platforms We Work With" (Cloud / Model Providers / …)
  if (section.kind === "logos" && section.groups?.length) {
    return (
      <section className={cn("section", toneBg[tone])}>
        <div className="container-wide">
          {section.heading && (
            <Reveal className="mb-12 max-w-2xl">
              <span className="section-index">{indexLabel(index)}</span>
              <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
                {section.heading}
              </h2>
            </Reveal>
          )}
          <Stagger className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {section.groups.map((group) => (
              <StaggerItem key={group.label} className="border-t border-line pt-5">
                <h3 className="mb-5 flex items-center gap-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-accent">
                  {group.label}
                </h3>
                <div className="flex flex-col gap-2.5">
                  {group.logos.map((logo, i) => (
                    <div
                      key={i}
                      className="group flex items-center gap-3 rounded-xl border border-line bg-surface px-4 py-3 transition-colors hover:border-accent/40"
                    >
                      <span className="relative h-10 w-10 shrink-0">
                        <Image src={logo.src} alt={logo.alt || group.label} fill sizes="40px" className="object-contain" />
                      </span>
                      {logo.alt && (
                        <span className="truncate text-sm font-medium text-ink">{logo.alt}</span>
                      )}
                    </div>
                  ))}
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    );
  }

  if (section.kind === "logos" && section.images.length) {
    const labeled = section.images.filter(
      (im) => im.alt && im.alt.length > 1 && !/^(client|partner|logo)/i.test(im.alt)
    );
    const useGrid = labeled.length >= Math.max(4, section.images.length * 0.4);

    if (useGrid) {
      return (
        <section className="section bg-tint">
          <div className="container-wide">
            {section.heading && (
              <Reveal className="mb-12 max-w-2xl">
                <span className="section-index">{indexLabel(index)}</span>
                <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
                  {section.heading}
                </h2>
              </Reveal>
            )}
            <Stagger className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {section.images.map((im, i) => (
                <StaggerItem key={i}>
                  <div className="group flex items-center gap-4 rounded-xl border border-line bg-surface px-5 py-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:shadow-[0_10px_30px_-12px_rgba(51,123,255,0.35)]">
                    <span className="relative h-9 w-24 shrink-0 overflow-hidden">
                      <Image src={im.src} alt={im.alt} fill sizes="96px" className="object-contain scale-125" />
                    </span>
                    <span className="truncate text-sm font-medium text-ink">{im.alt}</span>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </section>
      );
    }

    return (
      <section className={cn("section-tight", toneBg[tone])}>
        <div className="container-wide">
          {section.heading && (
            <Reveal className="mb-10 text-center">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
                {section.heading}
              </p>
            </Reveal>
          )}
        </div>
        <LogoWall logos={section.images} reverse={index % 2 === 1} />
      </section>
    );
  }

  if (section.kind === "cta") {
    return (
      <section className={cn("section", toneBg[tone])}>
        <div className="container-narrow text-center">
          <Reveal>
            {section.heading && (
              <h2 className="text-[length:var(--text-h2)] font-medium tracking-tight text-ink">
                {section.heading}
              </h2>
            )}
            {section.paragraphs[0] && (
              <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-ink-soft">
                {section.paragraphs[0]}
              </p>
            )}
            <div className="mt-8 flex justify-center">
              <Button href="/contact" size="lg" arrow>
                Talk to an expert
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  /* ----- structured item cards — rotated through 4 distinct layouts ----- */
  if (section.items && section.items.length >= 2) {
    const items = section.items;
    const lead = section.paragraphs[0];
    const idx = indexLabel(index);

    const lightHeading = (
      <Reveal className="mb-12 max-w-2xl">
        {section.heading && (
          <>
            <span className="section-index">{idx}</span>
            <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
              {section.heading}
            </h2>
          </>
        )}
        {lead && <p className="mt-5 text-lg leading-relaxed text-ink-soft">{lead}</p>}
      </Reveal>
    );

    // Variant 2 — dark feature cards (high-contrast moment)
    if (variant === 2) {
      return (
        <section className="bg-ink-glow grain relative overflow-hidden">
          <div className="container-wide relative z-10 py-24 lg:py-32">
            <Reveal className="mb-12 max-w-2xl">
              {section.heading && (
                <>
                  <span className="section-index text-paper/50">{idx}</span>
                  <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-paper">
                    {section.heading}
                  </h2>
                </>
              )}
              {lead && <p className="mt-5 text-lg leading-relaxed text-paper/65">{lead}</p>}
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it, i) => {
                const Icon = serviceIconList[i % serviceIconList.length];
                return (
                  <Reveal key={i} delay={Math.min(i * 0.05, 0.25)} className="h-full">
                    <div className="flex h-full flex-col rounded-2xl border border-paper/10 bg-white/3 p-7 transition-colors hover:border-accent/40">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.06]">
                        <Icon className="h-6 w-6" />
                      </span>
                      <h3 className="mt-6 text-lg font-medium tracking-tight text-paper">{it.title}</h3>
                      {it.text && <p className="mt-2.5 text-sm leading-relaxed text-paper/60">{it.text}</p>}
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      );
    }

    // Variant 1 — editorial sticky heading + numbered list
    if (variant === 1) {
      return (
        <section className={cn("section relative", toneBg[tone])}>
          <div className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-accent/6 blur-3xl" />
          <div className="container-wide relative grid gap-x-12 gap-y-10 lg:grid-cols-12">
            <div className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start">
              <Reveal>
                {section.heading && (
                  <>
                    <span className="section-index">{idx}</span>
                    <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
                      {section.heading}
                    </h2>
                  </>
                )}
                {lead && <p className="mt-5 leading-relaxed text-ink-soft">{lead}</p>}
              </Reveal>
            </div>
            <div className="border-t border-line lg:col-span-8">
              {items.map((it, i) => (
                <Reveal key={i} delay={Math.min(i * 0.05, 0.25)}>
                  <div className="group flex items-start gap-6 border-b border-line py-7">
                    <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent-soft font-mono text-xs text-accent ring-1 ring-accent/20">
                      {indexLabel(i)}
                    </span>
                    <div className="flex-1">
                      <h3 className="text-xl font-medium tracking-tight text-ink transition-colors group-hover:text-accent">
                        {it.title}
                      </h3>
                      {it.text && <p className="mt-2 leading-relaxed text-ink-soft">{it.text}</p>}
                    </div>
                    <ArrowUpRight className="mt-1 h-5 w-5 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      );
    }

    // Variant 3 — numbered step cards
    if (variant === 3) {
      return (
        <section className={cn("section relative overflow-hidden", toneBg[tone])}>
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-accent/8 blur-3xl" />
          <div className="container-wide relative">
            {lightHeading}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it, i) => (
                <Reveal key={i} delay={Math.min(i * 0.05, 0.25)} className="h-full">
                  <div className="group flex h-full flex-col rounded-2xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_24px_60px_-20px_rgba(51,123,255,0.25)]">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent font-mono text-xs font-bold text-white">
                        {indexLabel(i)}
                      </span>
                      <div className="h-px flex-1 bg-linear-to-r from-accent/30 to-transparent" />
                    </div>
                    <h3 className="text-lg font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">{it.title}</h3>
                    {it.text && <p className="mt-3 text-sm leading-relaxed text-ink-soft">{it.text}</p>}
                    <div className="mt-auto pt-5">
                      <ArrowUpRight className="h-4 w-4 text-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      );
    }

    // Variant 0 — icon card grid with gradient background
    const allNoText = items.every((it) => !it.text);
    return (
      <section className="section relative overflow-hidden bg-linear-to-br from-paper via-accent-tint/60 to-paper">
        <div className="pointer-events-none absolute -left-40 -top-40 h-128 w-lg rounded-full bg-accent/7 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 h-112 w-md rounded-full bg-accent-2/6 blur-3xl" />
        <div className="container-wide relative">
          {lightHeading}
          {allNoText ? (
            /* compact link-row cards when items have no body text */
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it, i) => {
                const Icon = serviceIconList[i % serviceIconList.length];
                return (
                  <Reveal key={i} delay={Math.min(i * 0.04, 0.2)}>
                    <div className="group flex items-center gap-4 rounded-xl border border-accent/10 bg-white px-5 py-4 shadow-[0_1px_6px_rgba(51,123,255,0.06)] transition-all duration-200 hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-[0_12px_32px_-12px_rgba(51,123,255,0.25)]">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-accent-soft ring-1 ring-accent/20">
                        <Icon className="h-5 w-5 text-accent" />
                      </span>
                      <h3 className="flex-1 text-[0.9rem] font-medium leading-snug tracking-tight text-ink transition-colors group-hover:text-accent">{it.title}</h3>
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-muted opacity-0 transition-all duration-200 group-hover:translate-x-0.5 group-hover:opacity-100 group-hover:text-accent" />
                    </div>
                  </Reveal>
                );
              })}
            </div>
          ) : (
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it, i) => {
                const Icon = serviceIconList[i % serviceIconList.length];
                return (
                  <Reveal key={i} delay={Math.min(i * 0.06, 0.3)} className="h-full">
                    <div className="group flex h-full flex-col rounded-2xl border border-accent/10 bg-linear-to-br from-white to-[#f4f8ff] p-7 shadow-[0_2px_12px_rgba(51,123,255,0.06)] transition-all duration-300 hover:-translate-y-1 hover:border-accent/35 hover:shadow-[0_20px_50px_-20px_rgba(51,123,255,0.35)]">
                      <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft ring-1 ring-accent/20">
                        <Icon className="h-6 w-6 text-accent" />
                      </span>
                      <h3 className="mt-6 text-lg font-medium leading-snug tracking-tight text-ink">{it.title}</h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-ink-soft">{it.text}</p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          )}
        </div>
      </section>
    );
  }

  /* ----- generic ----- */
  const [intro, ...rest] = section.paragraphs;
  const bullets = section.bullets;
  const hasBullets = bullets.length >= 2;
  const avgLen = hasBullets
    ? bullets.reduce((a, b) => a + b.length, 0) / bullets.length
    : 0;
  const shortBullets = hasBullets && avgLen < 64;
  const photos = section.images
    .filter((im) => /\.(webp|png|jpe?g)$/i.test(im.src) && !heroSrcs.includes(im.src))
    .slice(0, 4);

  // Skip sections with no body content — a lone heading adds nothing.
  if (!intro && rest.length === 0 && !hasBullets && !photos.length) return null;

  const hasText = !!intro || rest.length > 0;
  // Paragraph-only sections read best as a two-column editorial block;
  // anything with cards/photos/lists renders full-width to avoid empty columns.
  const editorial = !!section.heading && hasText && !hasBullets && !photos.length;

  if (editorial) {
    return (
      <section className={cn("section", toneBg[tone])}>
        <div className="container-wide grid gap-x-12 gap-y-8 lg:grid-cols-12">
          <div className="lg:col-span-5 lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <span className="section-index">{indexLabel(index)}</span>
              <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
                {section.heading}
              </h2>
            </Reveal>
          </div>
          <div className="lg:col-span-7">
            {intro && (
              <Reveal>
                <p className="text-lg leading-relaxed text-ink-soft">{intro}</p>
              </Reveal>
            )}
            {rest.length > 0 && (
              <Reveal className="mt-5 space-y-4">
                {rest.map((p, i) => (
                  <p key={i} className="leading-relaxed text-ink-soft">{p}</p>
                ))}
              </Reveal>
            )}
          </div>
        </div>
      </section>
    );
  }

  /* ----- single photo: image + content side-by-side ----- */
  if (photos.length === 1 && (section.heading || hasText || hasBullets)) {
    const imgRight = index % 2 === 0;
    const photoEl = (
      <Reveal delay={0.08} className="lg:w-1/2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
          <Image
            src={photos[0].src}
            alt={photos[0].alt || section.heading || "Visual"}
            fill
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        </div>
      </Reveal>
    );
    const textEl = (
      <div className="flex flex-col justify-center lg:w-1/2">
        {section.heading && (
          <Reveal>
            <span className="section-index">{indexLabel(index)}</span>
            <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
              {section.heading}
            </h2>
          </Reveal>
        )}
        {intro && (
          <Reveal className={cn(section.heading && "mt-5")}>
            <p className="text-lg leading-relaxed text-ink-soft">{intro}</p>
          </Reveal>
        )}
        {rest.length > 0 && (
          <Reveal className="mt-5 space-y-4">
            {rest.map((p, i) => (
              <p key={i} className="leading-relaxed text-ink-soft">{p}</p>
            ))}
          </Reveal>
        )}
        {hasBullets && shortBullets && (
          <Stagger className="mt-8 grid gap-3 sm:grid-cols-2">
            {bullets.map((b, i) => {
              const Icon = serviceIconList[i % serviceIconList.length];
              return (
                <StaggerItem key={i}>
                  <div className="group flex h-full items-start gap-3 rounded-2xl border border-accent/10 bg-linear-to-br from-white to-[#f4f8ff] p-5 shadow-[0_2px_10px_rgba(51,123,255,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_18px_40px_-20px_rgba(51,123,255,0.3)]">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-accent-soft ring-1 ring-accent/20">
                      <Icon className="h-5 w-5 text-accent" />
                    </span>
                    <p className="font-heading text-[0.9rem] font-medium leading-snug tracking-tight text-ink">
                      {b}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        )}
        {hasBullets && !shortBullets && (
          <Stagger className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {bullets.map((b, i) => (
              <StaggerItem key={i} className="flex gap-3">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <p className="leading-relaxed text-ink-soft">{b}</p>
              </StaggerItem>
            ))}
          </Stagger>
        )}
      </div>
    );
    return (
      <section className={cn("section", toneBg[tone])}>
        <div className="container-wide flex flex-col gap-10 lg:flex-row lg:items-center lg:gap-14">
          {imgRight ? textEl : photoEl}
          {imgRight ? photoEl : textEl}
        </div>
      </section>
    );
  }

  return (
    <section className={cn("section", toneBg[tone])}>
      <div className="container-wide">
        {(section.heading || hasText) && (
          <Reveal className="mb-12 max-w-3xl">
            {section.heading && (
              <>
                <span className="section-index">{indexLabel(index)}</span>
                <h2 className="mt-4 text-[length:var(--text-h2)] font-medium leading-tight tracking-tight text-ink">
                  {section.heading}
                </h2>
              </>
            )}
            {intro && (
              <p className={cn("text-lg leading-relaxed text-ink-soft", section.heading && "mt-5")}>
                {intro}
              </p>
            )}
            {rest.length > 0 && (
              <div className="mt-5 space-y-4">
                {rest.map((p, i) => (
                  <p key={i} className="leading-relaxed text-ink-soft">{p}</p>
                ))}
              </div>
            )}
          </Reveal>
        )}

        {hasBullets && shortBullets && (
          <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {bullets.map((b, i) => {
              const Icon = serviceIconList[i % serviceIconList.length];
              return (
                <StaggerItem key={i}>
                  <div className="group flex h-full items-start gap-4 rounded-2xl border border-accent/10 bg-linear-to-br from-white to-[#f4f8ff] p-6 shadow-[0_2px_10px_rgba(51,123,255,0.05)] transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/35 hover:shadow-[0_18px_40px_-20px_rgba(51,123,255,0.3)]">
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent-soft ring-1 ring-accent/20">
                      <Icon className="h-5 w-5 text-accent" />
                    </span>
                    <p className="font-heading text-[0.95rem] font-medium leading-snug tracking-tight text-ink">
                      {b}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </Stagger>
        )}

        {hasBullets && !shortBullets && (
          <Stagger className="grid max-w-4xl gap-x-10 gap-y-4 sm:grid-cols-2">
            {bullets.map((b, i) => (
              <StaggerItem key={i} className="flex gap-3.5">
                <Check className="mt-1 h-4 w-4 shrink-0 text-accent" />
                <p className="leading-relaxed text-ink-soft">{b}</p>
              </StaggerItem>
            ))}
          </Stagger>
        )}

        {photos.length > 1 && (
          <div
            className={cn(
              "mt-10 grid gap-5",
              photos.length === 2
                ? "sm:grid-cols-2"
                : "sm:grid-cols-2 lg:grid-cols-3"
            )}
          >
            {photos.map((im, i) => (
              <Reveal key={i} delay={i * 0.06}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
                  <Image
                    src={im.src}
                    alt={im.alt || section.heading || "Visual"}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
