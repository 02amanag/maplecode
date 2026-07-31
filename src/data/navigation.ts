export interface NavItem {
  label: string;
  href: string;
  description?: string;
  children?: NavGroup[];
}

export interface NavGroup {
  title: string;
  items: { label: string; href: string; description?: string }[];
}

// Curated menu — deliberately narrower than the page set. Every page in
// src/content/registry.ts still routes and is reachable via listing pages,
// search and the sitemap; the menu only carries what we want to lead with.
export const navigation: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        title: "What we do",
        items: [
          {
            label: "AI Engineering",
            href: "/ai-engineering",
            description: "Models, retrieval and agents that survive production",
          },
          {
            label: "Custom Software Development",
            href: "/custom-software-development",
            description: "Systems built for the team that inherits them",
          },
          {
            label: "Cloud Modernization",
            href: "/cloud-modernization",
            description: "Migration and platform work without a big bang",
          },
          {
            label: "Data Platforms & Analytics",
            href: "/data-platforms",
            description: "Pipelines, warehouses and the reporting on top",
          },
          {
            label: "Quality Engineering",
            href: "/quality-engineering",
            description: "Test strategy, automation and release confidence",
          },
          {
            label: "Security Engineering",
            href: "/security-engineering",
            description: "Threat modelling, hardening and compliance",
          },
        ],
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        title: "Where we work",
        items: [
          { label: "Healthcare", href: "/healthcare" },
          { label: "Financial Services", href: "/financial-services" },
          { label: "Manufacturing", href: "/manufacturing" },
          { label: "Logistics", href: "/logistics" },
          { label: "Public Sector", href: "/government-public-sector" },
          { label: "All industries", href: "/industries" },
        ],
      },
    ],
  },
  {
    label: "Work",
    href: "/case-study",
  },
  {
    label: "Insights",
    href: "/blog",
    children: [
      {
        title: "Reading",
        items: [
          { label: "Blog", href: "/blog" },
          { label: "News", href: "/news" },
        ],
      },
    ],
  },
  { label: "About", href: "/about-us" },
  { label: "Contact", href: "/contact" },
];

export const footerNavigation = {
  services: [
    { label: "AI Engineering", href: "/ai-engineering" },
    { label: "Custom Software Development", href: "/custom-software-development" },
    { label: "Cloud Modernization", href: "/cloud-modernization" },
    { label: "Data Platforms & Analytics", href: "/data-platforms" },
    { label: "Quality Engineering", href: "/quality-engineering" },
    { label: "Security Engineering", href: "/security-engineering" },
  ],
  technologies: [] as { label: string; href: string }[],
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Work", href: "/case-study" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Sitemap", href: "/sitemap.xml" },
  ],
  // TODO: list only offices Maplecode actually operates from.
  offices: [] as { city: string; address: string; phone: string }[],
  social: [] as { label: string; href: string; icon: string }[],
};
