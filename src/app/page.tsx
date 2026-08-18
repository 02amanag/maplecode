import Hero from "@/components/home/Hero";
import LogoStrip from "@/components/home/LogoStrip";
import HomeStats from "@/components/home/HomeStats";
import Services from "@/components/home/Services";
import TechStrip from "@/components/home/TechStrip";
import WhyMaplecode from "@/components/home/WhyMaplecode";
import Industries from "@/components/home/Industries";
import FeaturedWork from "@/components/home/FeaturedWork";
import ClientVoices from "@/components/home/ClientVoices";
import CTASection from "@/components/ui/CTASection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoStrip />
      <HomeStats />
      <Services />
      <TechStrip />
      <WhyMaplecode />
      <Industries />
      <FeaturedWork />
      <ClientVoices />
      <CTASection />
    </>
  );
}
