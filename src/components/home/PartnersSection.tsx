"use client";

import { SectionHeading, PartnersMarquee, RevealOnScroll } from "@/components/ui/Components";

const partners = [
  "AWS", "Microsoft", "Google Cloud", "Salesforce", "Oracle",
  "SAP", "IBM", "Adobe", "Zoho", "HubSpot",
  "ServiceNow", "Atlassian", "GitHub", "Docker", "Kubernetes",
];

export default function PartnersSection() {
  return (
    <section className="py-20 lg:py-28 bg-midnight">
      <div className="container-wide mx-auto px-4 mb-12">
        <RevealOnScroll>
          <SectionHeading
            tag="Partnerships & Certifications"
            title="Trusted Technology Partners"
            description="Strategic alliances with global technology leaders to deliver best-in-class solutions."
          />
        </RevealOnScroll>
      </div>
      <PartnersMarquee partners={partners} />
    </section>
  );
}
