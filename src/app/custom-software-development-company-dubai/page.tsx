import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getPage, getBlogIndex } from "@/lib/content";
import PageHero from "@/components/templates/PageHero";
import TrustBar from "@/components/templates/TrustBar";
import SectionRenderer, { type SectionTone } from "@/components/templates/SectionRenderer";
import RelatedPages from "@/components/templates/RelatedPages";
import BlogTeaser from "@/components/templates/BlogTeaser";
import CTASection from "@/components/ui/CTASection";

const SLUG = "custom-software-development-company-dubai";

const toneCycle: SectionTone[] = ["paper", "muted", "paper", "tint"];
const isBlogSection = (h?: string) =>
  !!h && /engineering lab|from the (seasia|maplecode)|latest (insight|blog|article)|(seasia|maplecode) blog/i.test(h);

export async function generateMetadata(): Promise<Metadata> {
  const page = getPage(SLUG);
  if (!page) return {};
  const title = page.metaTitle.replace(/\s*[-|]\s*(Maplecode|Seasia(\s+Infotech)?)\s*$/i, "").trim();
  return {
    title,
    description: page.description,
    alternates: { canonical: `/${SLUG}` },
    openGraph: {
      title,
      description: page.description,
      url: `/${SLUG}`,
      images: page.ogImage ? [page.ogImage] : undefined,
    },
  };
}

export default function DubaiPage() {
  const page = getPage(SLUG);
  if (!page) notFound();

  const heroSrcs = [page.hero.image, page.hero.bgImage, page.ogImage].filter(Boolean) as string[];

  let itemCounter = 0;
  const variants = page.sections.map((s) =>
    (s.items?.length ?? 0) >= 2 ? itemCounter++ % 4 : 0
  );

  const recentPosts = getBlogIndex().slice(0, 5);

  const [provenSection, ...restSections] = page.sections;

  return (
    <>
      <PageHero page={page} />
      <TrustBar />

      {/* ── Dubai Experience — custom branded section ── */}
      <section
        className="relative overflow-hidden bg-cover bg-center bg-no-repeat py-28 md:py-36"
        style={{ backgroundImage: "url('/images/dubaiExperienceBg.svg')" }}
      >
        <div className="container-wide relative z-10 flex flex-col items-center gap-10 lg:flex-row">
          <div className="relative flex w-full justify-center lg:w-1/3">
            <Image
              src="/images/dubaiImg.svg"
              alt="Dubai Leader"
              width={320}
              height={400}
              className="max-w-[280px] lg:max-w-sm"
            />
          </div>
          <div className="w-full lg:w-2/3">
            <h2 className="text-3xl font-semibold leading-tight text-white md:text-4xl">
              Proven Experience <br className="hidden sm:block" />
              Working with Many Dubai Leaders
            </h2>
            {provenSection?.paragraphs?.[0] && (
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90">
                {provenSection.paragraphs[0]}
              </p>
            )}
            {!provenSection?.paragraphs?.[0] && (
              <p className="mt-5 max-w-lg text-base leading-relaxed text-white/90">
                Having worked with some of the most reputed and well-known visionary leaders in
                Dubai, we know what it takes to deliver world-class software development services
                in Dubai!
              </p>
            )}
          </div>
        </div>
      </section>

      {/* ── Remaining page sections ── */}
      {restSections.map((section, i) => {
        const idx = i + 1;
        return isBlogSection(section.heading) ? (
          <BlogTeaser
            key={idx}
            posts={recentPosts}
            heading={section.heading}
            lead={section.paragraphs[0]}
          />
        ) : (
          <SectionRenderer
            key={idx}
            section={section}
            index={idx}
            tone={toneCycle[idx % toneCycle.length]}
            variant={variants[idx]}
            heroSrcs={heroSrcs}
          />
        );
      })}

      <RelatedPages type={page.type} slug={page.slug} />
      <CTASection />
    </>
  );
}
