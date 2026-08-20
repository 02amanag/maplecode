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
      title="Nine practices. Most engagements need two."
      intro="We would rather tell you which two than sell you the list. Each page below says what the work involves, how an engagement runs, and when we would decline it."
    />
  );
}
