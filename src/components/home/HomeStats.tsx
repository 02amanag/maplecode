import StatsRow from "@/components/ui/Stats";
import { homeStats } from "@/data/home";

export default function HomeStats() {
  if (homeStats.length === 0) return null;
  return (
    <section className="surface-dark-deep relative overflow-hidden">
      <div className="container-wide relative z-10 py-16 lg:py-20">
        <StatsRow stats={homeStats} invert />
      </div>
    </section>
  );
}
