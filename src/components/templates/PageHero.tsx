import Breadcrumb from "@/components/ui/Breadcrumb";
import { Button } from "@/components/ui/Button";
import BranchRail from "@/components/brand/BranchRail";
import type { PageContent } from "@/types/content";
import { typeMeta } from "@/lib/page-meta";

/**
 * Page hero. Type only, plus the rail. The previous version stacked two blurred
 * colour blobs, a masked grid and a gradient rule — that was the inherited
 * visual language (docs/BRAND-UI-REVAMP.md §1).
 */
export default function PageHero({ page }: { page: PageContent }) {
  const meta = typeMeta[page.type];
  const crumbs = [
    ...(meta.parent ? [{ label: meta.parent.label, href: meta.parent.href }] : []),
    { label: page.title },
  ];
  const lead = page.hero.lead[0];

  return (
    <section className="wash-top relative overflow-hidden border-b border-line pt-32 pb-16 md:pt-40 md:pb-20">
      <div className="container-wide relative">
        <div className="grid gap-12 lg:grid-cols-[1fr_180px]">
          <div className="max-w-3xl">
            <div className="rise">
              <Breadcrumb items={crumbs} />
            </div>

            <div className="rise" style={{ "--d": "0.06s" } as React.CSSProperties}>
              {meta.label && <span className="label mt-9 block">{meta.label}</span>}
              <h1 className="mt-6 text-[length:var(--text-h1)]">{page.title}</h1>
            </div>

            {lead && (
              <div className="rise" style={{ "--d": "0.12s" } as React.CSSProperties}>
                <p className="mt-8 max-w-2xl text-[1.1rem] leading-relaxed text-ink-soft">
                  {lead}
                </p>
              </div>
            )}

            <div className="rise" style={{ "--d": "0.18s" } as React.CSSProperties}>
              <div className="mt-10 flex flex-wrap gap-4">
                <Button href="/contact" size="lg" arrow>
                  Start a conversation
                </Button>
                {meta.parent && (
                  <Button href={meta.parent.href} variant="outline" size="lg">
                    {meta.parent.label}
                  </Button>
                )}
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="absolute inset-y-0 right-0 w-[180px] opacity-80">
              <BranchRail />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
