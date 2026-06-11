import type { Metadata } from "next";
import ListingPage from "@/components/templates/ListingPage";

export const metadata: Metadata = {
  title: "Accelerators",
  description:
    "Maplecode's AI-powered products and accelerators — pre-built platforms that compress delivery timelines and de-risk releases.",
  alternates: { canonical: "/accelerators" },
};

export default function AcceleratorsPage() {
  return (
    <ListingPage
      type="accelerator"
      eyebrow="Accelerators"
      title="Products that compress the path to production."
      intro="A growing suite of AI-powered accelerators — from coaching and inspection to DevOps and data extraction — built from years of delivery."
    />
  );
}
