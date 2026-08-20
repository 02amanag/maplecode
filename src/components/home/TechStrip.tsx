import Marquee from "@/components/ui/Marquee";
import Reveal from "@/components/motion/Reveal";
import { techLogos, type TechLogo } from "@/data/tech-logos";

/**
 * Logos are drawn from path data rather than loaded as files — see
 * scripts/build-tech-logos.mjs for the source and the licence. Four entries
 * carry no mark, because those rights holders asked for theirs not to be
 * redistributed. This strip is marks only, so those are skipped.
 *
 * Marks render in their own brand colours, at the owner's request (2026-08-21).
 * They sit slightly held back and come to full strength on hover, so the band
 * reads as one strip rather than as twenty-one competing logos.
 */
function TechItem({ logo }: { logo: TechLogo }) {
  if (!logo.path) return null;
  return (
    <div title={logo.name} className="mx-7 flex h-16 shrink-0 items-center md:mx-10">
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-label={logo.name}
        className="h-9 w-9 opacity-80 transition-opacity duration-300 hover:opacity-100 md:h-10 md:w-10"
        style={{ fill: logo.hex ?? "currentColor" }}
      >
        <path d={logo.path} />
      </svg>
    </div>
  );
}

function Lane({ logos, reverse = false }: { logos: TechLogo[]; reverse?: boolean }) {
  return (
    <div className="relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-linear-to-r from-accent-tint to-transparent md:w-32" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-linear-to-l from-accent-tint to-transparent md:w-32" />
      <Marquee reverse={reverse}>
        {logos.map((logo, i) => (
          <TechItem key={`${logo.name}-${i}`} logo={logo} />
        ))}
      </Marquee>
    </div>
  );
}

export default function TechStrip() {
  const marks = techLogos.filter((l) => l.path);
  const half = Math.ceil(marks.length / 2);
  return (
    <section className="section-tight surface-accent-tint overflow-hidden">
      <div className="container-wide">
        <Reveal className="mb-10 flex flex-col gap-3 md:flex-row md:items-baseline md:justify-between">
          <span className="label">The stack</span>
          <p className="max-w-xl text-[0.95rem] leading-relaxed text-ink-soft">
            Twenty-one technologies, one team. We pick from this list; we do not
            add to it for the sake of a proposal.
          </p>
        </Reveal>
      </div>
      <Lane logos={marks.slice(0, half)} />
      <div className="mt-1">
        <Lane logos={marks.slice(half)} reverse />
      </div>
    </section>
  );
}
