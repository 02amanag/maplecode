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

// Keep in step with src/content/registry.ts — every href here must resolve.
export const navigation: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        title: "Engineering",
        items: [
          { label: "AI Engineering", href: "/ai-engineering" },
          { label: "Custom Software Development", href: "/custom-software-development" },
          { label: "Cloud Modernization", href: "/cloud-modernization" },
          { label: "Data Platforms & Analytics", href: "/data-platforms" },
          { label: "Quality Engineering", href: "/quality-engineering" },
          { label: "Security Engineering", href: "/security-engineering" },
        ],
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        title: "Sectors",
        items: [
          { label: "Healthcare", href: "/healthcare" },
          { label: "Financial Services", href: "/financial-services" },
        ],
      },
    ],
  },
  { label: "Blog", href: "/blog" },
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
    { label: "Healthcare", href: "/healthcare" },
    { label: "Financial Services", href: "/financial-services" },
    { label: "Blog", href: "/blog" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
  ],
  // TODO: list only offices Maplecode actually operates from.
  offices: [] as { city: string; address: string; phone: string }[],
  social: [] as { label: string; href: string; icon: string }[],
};
