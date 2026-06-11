import Reveal from "@/components/motion/Reveal";

const items = [
  { label: "Process maturity", value: "CMMI Level 5", accent: true },
  { label: "Information security", value: "ISO 27001", accent: false },
  { label: "Industry experience", value: "25+ years", accent: false },
  { label: "Global clients served", value: "600+", accent: false },
];

export default function TrustBar() {
  return (
    <section className="border-y border-line bg-surface">
      <div className="container-wide">
        <Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-line">
            {items.map((it, i) => (
              <div
                key={it.label}
                className={`group px-4 py-8 lg:px-8 ${i < 2 ? "border-b border-line lg:border-b-0" : ""}`}
              >
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.16em] text-muted">
                  {it.label}
                </p>
                <p
                  className="mt-2 font-heading text-2xl font-semibold tracking-tight"
                  style={
                    it.accent
                      ? { background: "linear-gradient(90deg, #337bff, #06b6d4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }
                      : undefined
                  }
                >
                  {it.value}
                </p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
