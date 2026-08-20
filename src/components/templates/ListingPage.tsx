import Link from "next/link";
import Image from "next/image";
import Breadcrumb from "@/components/ui/Breadcrumb";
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
      <section className="wash-top border-b border-line pt-32 pb-14 md:pt-40 md:pb-18">
        <div className="container-wide">
          <div className="rise">
            <Breadcrumb items={[{ label: eyebrow }]} />
          </div>
          <div className="rise" style={{ "--d": "0.06s" } as React.CSSProperties}>
            <span className="label mt-9 block">{eyebrow}</span>
            <h1 className="mt-6 max-w-4xl text-[length:var(--text-h1)]">{title}</h1>
          </div>
          <div className="rise" style={{ "--d": "0.12s" } as React.CSSProperties}>
            <p className="mt-8 max-w-2xl text-[1.1rem] leading-relaxed text-ink-soft">{intro}</p>
          </div>
          <div className="rise" style={{ "--d": "0.18s" } as React.CSSProperties}>
            <p className="mt-10 font-mono text-[0.72rem] uppercase tracking-[0.16em] text-muted">
              {items.length} {items.length === 1 ? "entry" : "entries"}
            </p>
          </div>
        </div>
      </section>

      <section className="section wash-corners relative">
        <div className="container-wide">
          {withImages ? (
            <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => (
                <StaggerItem key={item.slug} className="h-full">
                  <Link href={`/${item.slug}`} className="group block h-full">
                    <div className="relative aspect-[4/3] overflow-hidden rounded-[4px] border border-line bg-surface">
                      {item.image ? (
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      ) : (
                        <div className="absolute inset-0 grid place-items-center p-6 text-center font-display text-lg text-muted">
                          {item.title}
                        </div>
                      )}
                    </div>
                    <div className="mt-4 flex items-start justify-between gap-3">
                      <h3 className="font-medium tracking-tight text-ink">{item.title}</h3>
                      <ArrowUpRight className="mt-0.5 h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent-ink" />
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
