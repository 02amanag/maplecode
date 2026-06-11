import type { Metadata } from "next";
import ListingPage from "@/components/templates/ListingPage";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "The platforms, languages and frameworks we engineer with — AWS, Azure, Java, Python, React, .NET, Node.js, blockchain and more.",
  alternates: { canonical: "/technologies" },
};

export default function TechnologiesPage() {
  return (
    <ListingPage
      type="technology"
      eyebrow="Technologies"
      title="The stack we build on, mastered."
      intro="Deep, certified expertise across cloud platforms, languages, frameworks and emerging technology."
    />
  );
}
