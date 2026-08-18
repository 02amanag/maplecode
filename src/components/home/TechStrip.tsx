import Marquee from "@/components/ui/Marquee";
import SectionHeading from "@/components/ui/SectionHeading";
import { techLogos, type TechLogo } from "@/data/tech-logos";

/**
 * Logos are drawn from path data rather than loaded as files — see
 * scripts/build-tech-logos.mjs for the source and the licence. Four entries
 * carry no mark, because those rights holders asked for theirs not to be
 * redistributed. This strip is marks only, so those are skipped.
 */
function TechItem({ logo }: { logo: TechLogo }) {
  if (!logo.path) return null;
  return (
    <div
      title={logo.name}
      className="mx-7 flex h-20 shrink-0 items-center md:mx-10"
    >
      <svg
        viewBox="0 0 24 24"
        role="img"
        aria-label={logo.name}
        className="h-10 w-10 opacity-85 transition-opacity duration-300 hover:opacity-100 md:h-12 md:w-12"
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
  // Logos only. The four entries with no redistributable mark (Java, AWS,
  // Azure, OpenAI) are omitted here rather than shown as bare text.
  const marks = techLogos.filter((l) => l.path);
  const half = Math.ceil(marks.length / 2);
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
      <Lane logos={marks.slice(0, half)} />
      <div className="mt-2">
        <Lane logos={marks.slice(half)} reverse />
      </div>
    </section>
  );
}
