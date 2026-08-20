import Link from "next/link";
import { Button } from "@/components/ui/Button";
import BranchRail from "@/components/brand/BranchRail";

/**
 * The hero renders as plain server-rendered markup. Its entrance is the `.rise`
 * CSS animation rather than a JavaScript one, so the most important content on
 * the site is visible even if hydration fails or scripting is off — and it is
 * not a client component for the sake of a fade.
 *
 * Three commitments, not three statistics. Everything here is something
 * Maplecode controls and can be held to (docs/BRAND-UI-REVAMP.md §4; the
 * confirmed-facts table in docs/HANDOFF.md is why there are no numbers).
 */
const commitments = [
  {
    term: "No bench",
    line: "The people who scope the work write the code. Nobody is staffed on to fill a seat.",
  },
  {
    term: "No lock-in",
    line: "Your accounts, your repositories, and no framework of ours you would keep paying for.",
  },
  {
    term: "Handover with a date",
    line: "Agreed at the start. Your engineers ship a real change before the engagement closes.",
  },
];

const practices = [
  { label: "AI Engineering", href: "/ai-engineering" },
  { label: "Cloud Modernization", href: "/cloud-modernization" },
  { label: "Custom Software", href: "/custom-software-development" },
  { label: "Data Platforms", href: "/data-platforms" },
  { label: "Quality Engineering", href: "/quality-engineering" },
];

const delay = (d: number) => ({ "--d": `${d}s` }) as React.CSSProperties;

export default function Hero() {
  return (
    <section className="wash-hero relative overflow-hidden border-b border-line">
      <div className="container-wide relative pt-32 md:pt-40">
        <div className="grid gap-14 lg:grid-cols-[1fr_330px] lg:gap-16">
          <div className="max-w-3xl">
            <span className="label rise block" style={delay(0)}>
              Engineering partner
            </span>

            <h1 className="display mt-8">
              <span className="rise block" style={delay(0.08)}>
                Software that
              </span>
              <span className="rise block" style={delay(0.16)}>
                outlives the
              </span>
              <span className="rise block" style={delay(0.24)}>
                <span className="text-grad">engagement.</span>
              </span>
            </h1>

            <p
              className="rise mt-10 max-w-xl text-[1.15rem] leading-relaxed text-ink-soft"
              style={delay(0.36)}
            >
              We build systems and modernize the ones you already run, then hand
              them back with the runbooks, the decision records and a local setup
              that works on the first try. The measure of the engagement is whether
              your engineers ship the next change without us.
            </p>

            <div className="rise mt-11 flex flex-wrap items-center gap-4" style={delay(0.46)}>
              <Button href="/contact" size="lg" arrow>
                Start a conversation
              </Button>
              <Button href="/engagement-models" variant="outline" size="lg">
                How we work
              </Button>
            </div>

            <dl
              className="rise mt-16 grid gap-x-10 gap-y-6 border-t border-line pt-8 sm:grid-cols-3"
              style={delay(0.58)}
            >
              {commitments.map((c) => (
                <div key={c.term}>
                  <dt className="flex items-center gap-2.5">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                    <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink">
                      {c.term}
                    </span>
                  </dt>
                  <dd className="mt-2.5 text-[0.9rem] leading-relaxed text-ink-soft">{c.line}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* The rail, drawn as a commit graph. The page's one moving element. */}
          <div className="relative hidden lg:block">
            <div className="absolute inset-y-0 right-0 w-[330px]">
              <BranchRail labelled />
            </div>
          </div>
        </div>

        {/* practice index — a way into the site that is not a second CTA */}
        <nav
          aria-label="Practices"
          className="rise mt-16 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line py-6"
          style={delay(0.68)}
        >
          <span className="font-mono text-[0.7rem] uppercase tracking-[0.16em] text-muted">
            Practices
          </span>
          {practices.map((p) => (
            <Link
              key={p.href}
              href={p.href}
              className="link-underline text-[0.92rem] text-ink-soft transition-colors hover:text-ink"
            >
              {p.label}
            </Link>
          ))}
          <Link
            href="/services"
            className="link-underline font-mono text-[0.72rem] uppercase tracking-[0.14em] text-accent-ink"
          >
            All nine
          </Link>
        </nav>
      </div>
    </section>
  );
}
