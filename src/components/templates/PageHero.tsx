import Image from "next/image";
import ParallaxImage from "@/components/motion/ParallaxImage";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import Reveal from "@/components/motion/Reveal";
import type { PageContent } from "@/types/content";
import { typeMeta } from "@/lib/page-meta";

// TODO: add only certifications Maplecode actually holds. Empty hides the strip.
const CERTS: { label: string }[] = [];

function CheckIcon() {
  return (
    <svg className="h-3.5 w-3.5 shrink-0 text-accent" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden>
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
    </svg>
  );
}

export default function PageHero({ page }: { page: PageContent }) {
  const meta = typeMeta[page.type];
  const crumbs = [
    ...(meta.parent ? [{ label: meta.parent.label, href: meta.parent.href }] : []),
    { label: page.title },
  ];
  const lead = page.hero.lead[0];

  return (
    <section className="bg-mesh relative overflow-hidden pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="animate-float pointer-events-none absolute -left-32 -top-24 h-[30rem] w-[30rem] rounded-full bg-accent/15 blur-[130px]" />
      <div
        className="animate-float pointer-events-none absolute -right-24 top-8 h-96 w-96 rounded-full bg-accent-2/15 blur-[120px]"
        style={{ animationDelay: "2.5s" }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          backgroundImage:
            "linear-gradient(var(--color-line) 1px, transparent 1px), linear-gradient(90deg, var(--color-line) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
          maskImage: "radial-gradient(ellipse 85% 65% at 50% 0%, black, transparent 78%)",
          WebkitMaskImage: "radial-gradient(ellipse 85% 65% at 50% 0%, black, transparent 78%)",
        }}
      />
      {page.hero.bgImage && (
        <div className="pointer-events-none absolute inset-y-0 right-0 w-1/2 overflow-hidden opacity-80">
          <Image
            src={page.hero.bgImage}
            alt=""
            fill
            sizes="50vw"
            className="object-contain object-right"
            priority
          />
        </div>
      )}
      <div className="container-wide relative z-10">
        <Reveal>
          <Breadcrumb items={crumbs} />
        </Reveal>

        {meta.label && (
          <Reveal delay={0.05} className="mt-8">
            <Badge accent>{meta.label}</Badge>
          </Reveal>
        )}

        <Reveal delay={0.1}>
          <h1 className="mt-6 max-w-4xl text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
            {page.title}
          </h1>
          {/* gradient accent rule */}
          <div className="mt-4 h-1 w-14 rounded-full" style={{ background: "linear-gradient(90deg, #337bff, #06b6d4)" }} />
        </Reveal>

        {lead && (
          <Reveal delay={0.16}>
            <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ink-soft">{lead}</p>
          </Reveal>
        )}

        <Reveal delay={0.22}>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/contact" size="lg" arrow>
              Talk to an expert
            </Button>
            {meta.parent && (
              <Button href={meta.parent.href} variant="outline" size="lg">
                {meta.parent.label}
              </Button>
            )}
          </div>
        </Reveal>

        {/* Trust certifications strip */}
        {CERTS.length > 0 && (
        <Reveal delay={0.28}>
          <div className="mt-8 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-7">
            <span className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">Certified &amp; trusted</span>
            <div className="hidden h-3 w-px bg-line sm:block" />
            {CERTS.map((c) => (
              <span key={c.label} className="flex items-center gap-1.5">
                <CheckIcon />
                <span className="text-sm font-medium text-ink-soft">{c.label}</span>
              </span>
            ))}
          </div>
        </Reveal>
        )}

        {page.hero.image && (
          <Reveal delay={0.34}>
            <ParallaxImage
              src={page.hero.image}
              alt={page.title}
              priority
              className="mt-16 aspect-[16/8] rounded-3xl border border-line bg-surface"
            />
          </Reveal>
        )}
      </div>
    </section>
  );
}
