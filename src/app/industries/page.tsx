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
      title="Eight sectors, and what makes each one awkward."
      intro="Every sector page says what actually constrains engineering there — the interfaces you do not control, the windows you cannot deploy in, the failures that cost real money — and where we would decline the work."
    />
  );
}
