import LogoWall from "@/components/ui/LogoWall";
import Reveal from "@/components/motion/Reveal";
import { clientLogos } from "@/data/home";

export default function LogoStrip() {
  if (clientLogos.length === 0) return null;
  return (
    <section className="section-tight border-y border-line">
      <div className="container-wide">
        <Reveal className="mb-10 text-center">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            Trusted by enterprises &amp; public institutions worldwide
          </p>
        </Reveal>
      </div>
      <LogoWall logos={clientLogos} />
    </section>
  );
}
