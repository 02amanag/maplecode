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
    label: "Insights",
    href: "/blog",
    children: [
      {
        title: "Reading",
        items: [
          { label: "Blog", href: "/blog" },
          { label: "Resources", href: "/resources" },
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
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  // Privacy, terms, cookie policy and the sitemap were all withdrawn. Add
  // entries back only when counsel has supplied originals.
  legal: [] as { label: string; href: string }[],
  // Supplied by the owner 2026-08-18. Phone numbers are not published yet;
  // the renderers treat `phone` as optional.
  offices: [
    {
      city: "USA",
      address: "5822 Horton Street, Suite 101, Emeryville, CA 94608, USA",
      phone: "",
    },
    {
      city: "UAE",
      address: "Meydan Grandstand, 2nd Floor, Nad Al Sheba, Dubai, U.A.E.",
      phone: "",
    },
    {
      city: "UK",
      address: "67 Hackney Rd, London E2 8ET, UK",
      phone: "",
    },
    {
      city: "Canada",
      address: "17009, 102 Ave NW, Edmonton, AB T5s 1K7, Canada",
      phone: "",
    },
    {
      city: "Australia",
      address: "Suite 4010, 10 Hassall St, Parramatta, NSW 2150, Australia",
      phone: "",
    },
  ] as { city: string; address: string; phone: string }[],
  social: [] as { label: string; href: string; icon: string }[],
};
