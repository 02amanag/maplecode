import type { Metadata } from "next";
import ListingPage from "@/components/templates/ListingPage";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Industry-specific software engineering for healthcare, BFSI, manufacturing, EdTech, telecom, retail, government and more.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <ListingPage
      type="industry"
      eyebrow="Industries"
      title="Domain depth across the verticals that matter."
      intro="Industry context engineered into every build — compliance, workflows and outcomes that fit your sector."
    />
  );
}
