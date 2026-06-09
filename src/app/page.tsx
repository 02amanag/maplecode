import HeroSection from "@/components/home/HeroSection";
import PainPointsSection from "@/components/home/PainPointsSection";
import GovernanceSection from "@/components/home/GovernanceSection";
import ServicesSection from "@/components/home/ServicesSection";
import IndustriesSection from "@/components/home/IndustriesSection";
import StatsSection from "@/components/home/StatsSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import PartnersSection from "@/components/home/PartnersSection";
import { CTABanner } from "@/components/ui/Components";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <PainPointsSection />
      <GovernanceSection />
      <ServicesSection />
      <IndustriesSection />
      <StatsSection />
      <TestimonialsSection />
      <PartnersSection />
      <CTABanner />
    </>
  );
}
