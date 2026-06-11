import StatsRow from "@/components/ui/Stats";
import { homeStats } from "@/data/home";

export default function HomeStats() {
  return (
    <section className="bg-ink-glow grain relative overflow-hidden">
      <div className="container-wide relative z-10 py-16 lg:py-20">
        <StatsRow stats={homeStats} invert />
      </div>
    </section>
  );
}
