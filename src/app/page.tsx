import Hero from "@/components/home/Hero";
import LogoStrip from "@/components/home/LogoStrip";
import HomeStats from "@/components/home/HomeStats";
import Services from "@/components/home/Services";
import Approach from "@/components/home/Approach";
import Industries from "@/components/home/Industries";
import TechStrip from "@/components/home/TechStrip";
import FeaturedWork from "@/components/home/FeaturedWork";
import BlogTeaser from "@/components/templates/BlogTeaser";
import CTASection from "@/components/ui/CTASection";
import { getBlogIndex } from "@/lib/content";

// Scroll rhythm — dark, light, dark, light, tint, light, dark.
// docs/BRAND-UI-REVAMP.md §2.
export default function HomePage() {
  const posts = getBlogIndex().slice(0, 5);
  return (
    <>
      <Hero />
      <LogoStrip />
      <HomeStats />
      <Services />
      <Approach />
      <Industries />
      <TechStrip />
      <FeaturedWork />
      <BlogTeaser
        posts={posts}
        heading="What we are working out in the open"
        lead="Notes from the work — written when we learn something, not on a content calendar."
      />
      <CTASection />
    </>
  );
}
