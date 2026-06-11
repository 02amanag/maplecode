import Link from "next/link";
import Image from "next/image";
import SectionHeading from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/motion/Stagger";
import { ArrowUpRight } from "@/components/ui/icons";
import { homeIndustries } from "@/data/home";

export default function Industries() {
  return (
    <section className="section">
      <div className="container-wide">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Industries"
            index="03"
            title={
              <>
                Domain depth across the{" "}
                <span className="text-gradient-brand">verticals that matter.</span>
              </>
            }
            className="max-w-2xl"
          />
          <Link href="/industries" className="link-underline self-start font-mono text-sm text-ink md:self-end">
            All industries
          </Link>
        </div>

        <Stagger className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {homeIndustries.map((ind) => (
            <StaggerItem key={ind.name} className="h-full">
              <Link
                href={ind.href}
                className="group relative block aspect-[4/5] overflow-hidden rounded-2xl border border-line"
              >
                {ind.image ? (
                  <Image
                    src={ind.image}
                    alt={ind.name}
                    fill
                    sizes="(max-width:768px) 50vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="bg-brand-gradient absolute inset-0" />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-4">
                  <span className="font-heading text-lg font-medium leading-tight text-white">
                    {ind.name}
                  </span>
                  <ArrowUpRight className="h-5 w-5 shrink-0 text-white/80 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
