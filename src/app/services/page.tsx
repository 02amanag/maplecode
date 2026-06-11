import type { Metadata } from "next";
import ListingPage from "@/components/templates/ListingPage";

export const metadata: Metadata = {
  title: "Services",
  description:
    "End-to-end engineering services — AI, cloud, cybersecurity, data, digital transformation, quality engineering and managed IT.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <ListingPage
      type="service"
      eyebrow="Services"
      title="Engineering services for every layer of the enterprise."
      intro="From AI and cloud to security, data and managed IT — capabilities that span the full delivery lifecycle, governed end to end."
    />
  );
}
