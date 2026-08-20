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

// Curated menu — deliberately narrower than the page set, and named the way we
// talk rather than with the generic Services / Industries / Insights triad every
// agency ships. Every page in src/content/registry.ts still routes and stays
// reachable through the listing pages.
export const navigation: NavItem[] = [
  {
    label: "What we do",
    href: "/services",
    children: [
      {
        title: "Practices",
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
            description: "Test strategy, automation, and a rollback you have rehearsed",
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
    label: "Sectors",
    href: "/industries",
    children: [
      {
        title: "Where we have depth",
        items: [
          { label: "Healthcare", href: "/healthcare" },
          { label: "Financial Services", href: "/financial-services" },
          { label: "Manufacturing", href: "/manufacturing" },
          { label: "Logistics", href: "/logistics" },
          { label: "Public Sector", href: "/government-public-sector" },
          { label: "Every sector", href: "/industries" },
        ],
      },
    ],
  },
  { label: "Writing", href: "/blog" },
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
    { label: "About", href: "/about-us" },
    { label: "Writing", href: "/blog" },
    { label: "How we engage", href: "/engagement-models" },
    { label: "Contact", href: "/contact" },
  ],
  // Privacy, terms, cookie policy and the sitemap were all withdrawn. Add
  // entries back only when counsel has supplied originals.
  legal: [] as { label: string; href: string }[],
  // Supplied by the owner 2026-08-18. Phone numbers are not published yet;
  // the renderers treat `phone` as optional.
  offices: [
    {
      city: "USA",
      locality: "Emeryville",
      address: "5822 Horton Street, Suite 101, Emeryville, CA 94608, USA",
      phone: "",
    },
    {
      city: "UAE",
      locality: "Dubai",
      address: "Meydan Grandstand, 2nd Floor, Nad Al Sheba, Dubai, U.A.E.",
      phone: "",
    },
    {
      city: "UK",
      locality: "London",
      address: "67 Hackney Rd, London E2 8ET, UK",
      phone: "",
    },
    {
      city: "Canada",
      locality: "Edmonton",
      address: "17009, 102 Ave NW, Edmonton, AB T5s 1K7, Canada",
      phone: "",
    },
    {
      city: "Australia",
      locality: "Parramatta",
      address: "Suite 4010, 10 Hassall St, Parramatta, NSW 2150, Australia",
      phone: "",
    },
  ] as { city: string; locality: string; address: string; phone: string }[],
  social: [] as { label: string; href: string; icon: string }[],
};
