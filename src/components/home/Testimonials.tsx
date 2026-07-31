import SectionHeading from "@/components/ui/SectionHeading";
import TestimonialSlider from "@/components/ui/TestimonialSlider";
import { homeTestimonials } from "@/data/home";

export default function Testimonials() {
  if (homeTestimonials.length === 0) return null;
  return (
    <section className="section">
      <div className="container-wide">
        <SectionHeading
          eyebrow="Testimonials"
          index="05"
          title="What leaders say after shipping with us."
          className="mb-14 max-w-2xl"
        />
        <TestimonialSlider items={homeTestimonials} />
      </div>
    </section>
  );
}
