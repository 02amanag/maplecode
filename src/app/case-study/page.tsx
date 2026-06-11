import type { Metadata } from "next";
import ListingPage from "@/components/templates/ListingPage";

export const metadata: Metadata = {
  title: "Work & Case Studies",
  description:
    "Products and platforms Maplecode has shipped — across healthcare, fintech, mobility, real estate, EdTech and more.",
  alternates: { canonical: "/case-study" },
};

export default function CaseStudyPage() {
  return (
    <ListingPage
      type="case-study"
      eyebrow="Work"
      title="Products and platforms we've shipped."
      intro="A selection of engagements where strategy, design and engineering came together to ship real outcomes."
      withImages
    />
  );
}
