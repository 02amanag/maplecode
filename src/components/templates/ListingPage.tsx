import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Badge from "@/components/ui/Badge";
import Reveal from "@/components/motion/Reveal";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { LinkCard } from "@/components/ui/cards";
import { ArrowUpRight } from "@/components/ui/icons";
import CTASection from "@/components/ui/CTASection";
import { getPageSummaries } from "@/lib/content";
import type { PageType } from "@/types/content";

interface Props {
  type: PageType;
  eyebrow: string;
  title: string;
  intro: string;
  withImages?: boolean;
}

export default function ListingPage({ type, eyebrow, title, intro, withImages }: Props) {
  const items = getPageSummaries(type).sort((a, b) => a.title.localeCompare(b.title));

  return (
    <>
      <section className="relative overflow-hidden pt-32 pb-12 md:pt-40 md:pb-16">
        <div className="container-wide">
          <Reveal>
            <Breadcrumb items={[{ label: eyebrow }]} />
          </Reveal>
          <Reveal delay={0.05} className="mt-8">
            <Badge accent>{eyebrow}</Badge>
          </Reveal>
          <Reveal delay={0.1}>
            <h1 className="mt-6 max-w-4xl text-[length:var(--text-h1)] font-medium leading-[1.02] tracking-[-0.03em] text-ink">
              {title}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink-soft">{intro}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-8 font-mono text-xs uppercase tracking-[0.16em] text-muted">
              {items.length} {items.length === 1 ? "entry" : "entries"}
            </p>
          </Reveal>
        </div>
      </section>

      <section className="section-tight pb-24">
        <div className="container-wide">
          {withImages ? (
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <StaggerItem key={item.slug} className="h-full">
                  <Link href={`/${item.slug}`} className="group block h-full">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-line bg-surface">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 grid place-items-center p-6 text-center font-heading text-lg text-muted">
                          {item.title}
                        </div>
                      )}
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <h3 className="font-medium tracking-tight text-ink">{item.title}</h3>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                    </div>
                  </Link>
                </StaggerItem>
              ))}
            </Stagger>
          ) : (
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <StaggerItem key={item.slug} className="h-full">
                  <LinkCard href={`/${item.slug}`} title={item.title} description={item.description} />
                </StaggerItem>
              ))}
            </Stagger>
          )}
        </div>
      </section>

      <CTASection />
    </>
  );
}
