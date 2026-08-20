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
      title="What we build with, and when we would not."
      intro="Each page says plainly where the technology earns its place and where it is the wrong choice. A technology page that only advocates is an advertisement."
    />
  );
}
