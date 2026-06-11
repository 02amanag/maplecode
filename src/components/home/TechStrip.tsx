import LogoWall from "@/components/ui/LogoWall";
import SectionHeading from "@/components/ui/SectionHeading";
import { techLogos } from "@/data/home";

export default function TechStrip() {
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
      <LogoWall logos={techLogos} />
      <div className="mt-6">
        <LogoWall logos={[...techLogos].reverse()} reverse />
      </div>
    </section>
  );
}
