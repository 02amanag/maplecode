import Marquee from "@/components/ui/Marquee";
import SectionHeading from "@/components/ui/SectionHeading";
import { techLogos, type TechLogo } from "@/data/tech-logos";

/**
 * Logos are drawn from path data rather than loaded as files — see
 * scripts/build-tech-logos.mjs for the source and the licence. Four entries
 * carry no mark, because those rights holders asked for theirs not to be
 * redistributed; they show their name instead.
 */
function TechItem({ logo }: { logo: TechLogo }) {
  return (
    <div className="mx-6 flex h-20 shrink-0 items-center gap-3 md:mx-8">
      {logo.path ? (
        <svg
          viewBox="0 0 24 24"
          aria-hidden
          className="h-8 w-8 shrink-0 opacity-90 transition-opacity duration-300 hover:opacity-100 md:h-9 md:w-9"
          style={{ fill: logo.hex ?? "currentColor" }}
        >
          <path d={logo.path} />
        </svg>
      ) : (
        <span aria-hidden className="h-1.5 w-1.5 shrink-0 rounded-full bg-line-strong" />
      )}
      <span className="whitespace-nowrap font-heading text-lg font-medium tracking-tight text-ink-soft md:text-xl">
        {logo.name}
      </span>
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
  const half = Math.ceil(techLogos.length / 2);
  return (
    <section className="section bg-tint">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Our stack"
          title={
            <>
              Built with a <span className="text-gradient-brand">modern, proven</span> technology stack.
            </>
          }
          intro="From AI frameworks to cloud-native platforms — we engineer with the tools that scale."
          align="center"
          className="mb-14"
        />
      </div>
      <Lane logos={techLogos.slice(0, half)} />
      <div className="mt-2">
        <Lane logos={techLogos.slice(half)} reverse />
      </div>
    </section>
  );
}
