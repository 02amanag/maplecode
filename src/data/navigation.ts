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

export const navigation: NavItem[] = [
  {
    label: "Services",
    href: "/services",
    children: [
      {
        title: "AI, Data & Cognitive",
        items: [
          { label: "AI & Cognitive Technology", href: "/ai-cognitive-technology" },
          { label: "AI Consulting", href: "/artificial-intelligence-consulting" },
          { label: "Machine Learning", href: "/machine-learning-model-development" },
          { label: "NLP & Computer Vision", href: "/nlp-and-computer-vision-development" },
          { label: "Generative AI", href: "/generative-ai" },
          { label: "Agentic AI", href: "/agentic-ai" },
          { label: "LLM Development", href: "/large-language-model-development" },
          { label: "RAG Solutions", href: "/retrieval-augmented-generation" },
          { label: "Prompt Engineering", href: "/prompt-engineering-services" },
          { label: "AI Chatbot Development", href: "/ai-chatbot-development-experts" },
          { label: "Intelligent RPA", href: "/rpa-solutions" },
        ],
      },
      {
        title: "Cloud & Infrastructure",
        items: [
          { label: "Cloud Modernization", href: "/cloud-modernization-services" },
          { label: "Cloud Migration", href: "/cloud-migration-services" },
          { label: "Cloud Native Apps", href: "/cloud-native-applications" },
          { label: "Cloud Computing", href: "/cloud-computing-services" },
          { label: "Cloud Security & Compliance", href: "/cloud-security-compliance" },
          { label: "Infrastructure Services", href: "/infrastructure-services" },
          { label: "DevOps Services", href: "/devops-services" },
          { label: "Platform Engineering", href: "/platform-engineering" },
        ],
      },
      {
        title: "Enterprise Development",
        items: [
          { label: "Application Services", href: "/application-services" },
          { label: "Mobile App Development", href: "/mobile-app-development-services" },
          { label: "Web Development", href: "/web-development-services" },
          { label: "Software Development", href: "/software-development-services" },
          { label: "iOS Development", href: "/ios-app-development" },
          { label: "Android Development", href: "/android-app-development" },
          { label: "Cross-Platform Apps", href: "/cross-platform-mobile-app-development" },
          { label: "API-First Development", href: "/api-first-development-services" },
          { label: "Microservices & Headless CMS", href: "/microservices-headless-cms-development" },
          { label: "Low-Code / No-Code", href: "/low-code-no-code-development" },
          { label: "Digital Commerce", href: "/digital-commerce-services" },
        ],
      },
      {
        title: "More Services",
        items: [
          { label: "Cybersecurity Services", href: "/cyber-security-services" },
          { label: "Data Analytics & BI", href: "/data-analytics-services" },
          { label: "Digital Transformation", href: "/digital-transformation-services" },
          { label: "Quality Engineering", href: "/quality-engineering-services" },
          { label: "Managed IT Services", href: "/managed-it-services" },
          { label: "Maintenance Services", href: "/maintenance-services" },
          { label: "IT Consulting", href: "/it-consulting-services" },
          { label: "UI/UX Design", href: "/ui-ux-design-services" },
        ],
      },
    ],
  },
  {
    label: "Technologies",
    href: "/technologies",
    children: [
      {
        title: "Cloud Platforms",
        items: [
          { label: "AWS", href: "/amazon-web-services" },
          { label: "Microsoft Technologies", href: "/microsoft-tech" },
          { label: "Cloud Solutions", href: "/cloud-computing-solutions" },
        ],
      },
      {
        title: "Languages & Frameworks",
        items: [
          { label: "Java", href: "/java-development-services" },
          { label: "Python", href: "/python-development-services" },
          { label: "React / React Native", href: "/react-native-development-services" },
          { label: ".NET", href: "/.net-development-services" },
          { label: "Node.js", href: "/node-js-development-services" },
          { label: "PHP", href: "/php-development-services" },
          { label: "JavaScript", href: "/javascript-development-services" },
          { label: "Ruby on Rails", href: "/ruby-on-rails-ror-development-services" },
        ],
      },
      {
        title: "Emerging Tech",
        items: [
          { label: "AI / ML", href: "/ai-ml-services" },
          { label: "Blockchain", href: "/blockchain-application-experts" },
          { label: "Web3", href: "/web3-development-services" },
          { label: "Data Science", href: "/data-science-consulting-services" },
          { label: "Open Source", href: "/open-source" },
          { label: "Database Development", href: "/database-development-services" },
          { label: "Power BI / Tableau", href: "/power-bi-tableau-visualization" },
        ],
      },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      {
        title: "Industries We Serve",
        items: [
          { label: "Healthcare", href: "/healthcare-software-development" },
          { label: "BFSI", href: "/bfsi-software-development" },
          { label: "Manufacturing", href: "/manufacturing-software-development" },
          { label: "EdTech", href: "/education-software-development" },
          { label: "Telecom", href: "/telecom-software-development" },
          { label: "Retail & E-commerce", href: "/ecommerce-software-development" },
          { label: "Government", href: "/government-public-sector" },
          { label: "Real Estate", href: "/real-estate-software-solutions" },
          { label: "Communication & Media", href: "/communication-media-technology" },
          { label: "Travel & Hospitality", href: "/travel-hospitality-software-development" },
          { label: "Logistics", href: "/logistics-software-development" },
          { label: "Electric Vehicle", href: "/electric-vehicle-software-development" },
          { label: "Fintech", href: "/fintech-software-development" },
        ],
      },
    ],
  },
  {
    label: "Portfolio",
    href: "/case-study",
    children: [
      {
        title: "Featured Case Studies",
        items: [
          { label: "All Case Studies", href: "/case-study" },
          { label: "AI Learning Management", href: "/ai-learning-management-system" },
          { label: "Healthcare App", href: "/healthcare-app" },
          { label: "Fleet Management", href: "/better-fleet-platform" },
          { label: "E-scooter App", href: "/escooter-app-development" },
          { label: "Election Management", href: "/election-management-software" },
        ],
      },
    ],
  },
  {
    label: "Accelerators",
    href: "/accelerators",
    children: [
      {
        title: "AI-Powered Products",
        items: [
          { label: "AI-CoachX", href: "/ai-coachx" },
          { label: "MoboRaptor", href: "/moboraptor" },
          { label: "RaptorVista", href: "/raptorvista" },
          { label: "BugBot", href: "/bugbot" },
          { label: "DevOpsGenie", href: "/devopsgenie" },
          { label: "InfraLens", href: "/infralens" },
          { label: "AI-InspectX", href: "/ai-inspectx" },
          { label: "IntelliExtract", href: "/intelliextract" },
          { label: "Prodacker", href: "/prodacker" },
          { label: "RevizoBoard", href: "/revizoboard" },
          { label: "Leads Portal", href: "/leadsportal" },
          { label: "Inventory Management", href: "/inventory-management" },
          { label: "Real ERP", href: "/real-erp" },
          { label: "InfraSecure", href: "/infrasecure" },
        ],
      },
    ],
  },
  {
    label: "Resources",
    href: "/resources",
    children: [
      {
        title: "Insights & More",
        items: [
          { label: "Tech Partnership", href: "/partnership" },
          { label: "News", href: "/news" },
          { label: "Blog", href: "/blog" },
          { label: "Thought Leadership", href: "/thought-leadership" },
          { label: "Client Testimonial", href: "/testimonials" },
        ],
      },
    ],
  },
  {
    label: "About",
    href: "/about-us",
    children: [
      {
        title: "Company",
        items: [
          { label: "About Us", href: "/about-us" },
          { label: "Engagement Models", href: "/engagement-models" },
          { label: "Agile Model", href: "/seasia-agile-model" },
          { label: "Dubai Office", href: "/custom-software-development-company-dubai" },
          { label: "California Office", href: "/software-development-company-california" },
          { label: "Contact Us", href: "/contact" },
        ],
      },
    ],
  },
];

export const footerNavigation = {
  services: [
    { label: "AI & Cognitive Tech", href: "/ai-cognitive-technology" },
    { label: "Cloud Modernization", href: "/cloud-modernization-services" },
    { label: "Cybersecurity", href: "/cyber-security-services" },
    { label: "Data Analytics", href: "/data-analytics-services" },
    { label: "Digital Transformation", href: "/digital-transformation-services" },
    { label: "Application Services", href: "/application-services" },
    { label: "Quality Engineering", href: "/quality-engineering-services" },
    { label: "Managed IT", href: "/managed-it-services" },
  ],
  technologies: [
    { label: "AWS", href: "/amazon-web-services" },
    { label: "Java", href: "/java-development-services" },
    { label: "Python", href: "/python-development-services" },
    { label: "React", href: "/react-native-development-services" },
    { label: ".NET", href: "/.net-development-services" },
    { label: "Node.js", href: "/node-js-development-services" },
    { label: "Blockchain", href: "/blockchain-application-experts" },
  ],
  company: [
    { label: "About Us", href: "/about-us" },
    { label: "Case Studies", href: "/case-study" },
    { label: "Blog", href: "/blog" },
    { label: "News", href: "/news" },
    { label: "Partnerships", href: "/partnership" },
    { label: "Contact Us", href: "/contact" },
  ],
  legal: [
    { label: "Privacy Policy", href: "/privacy-policy" },
    { label: "Terms & Conditions", href: "/terms-conditions" },
    { label: "Cookie Policy", href: "/cookie-policy" },
    { label: "Sitemap", href: "/sitemap" },
  ],
  offices: [
    {
      city: "🇦🇺 Australia",
      address: "Suite 4004, 11 Hassal St Parramatta, NSW 2150",
      phone: "",
    },
    {
      city: "🇦🇪 UAE",
      address: "Meydan Grandstand, 6th Floor, NAD Ai Sheba, Dubai, U.A.E",
      phone: "+971-50-362-3498",
    },
    {
      city: "🇬🇧 United Kingdom",
      address: "97 Hackney Rd London E2 BET",
      phone: "",
    },
    {
      city: "🇨🇦 Canada",
      address: "17010, 103 Ave NW, Edmonton, AB T5S 1K7",
      phone: "",
    },
    {
      city: "🇺🇸 United States",
      address: "5858 Horton Street, Suite 101 Emeryville, CA 94608",
      phone: "+1-909-503-4535",
    },
    {
      city: "🇮🇳 India (Development Office)",
      address: "C-136, Industrial Area, Phase 8, Chandigarh, 160071",
      phone: "+91-172-5088522",
    },
  ],
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/seasiainfotech/", icon: "linkedin" },
    { label: "Twitter", href: "https://twitter.com/SeasiaInfotech", icon: "twitter" },
    { label: "Facebook", href: "https://www.facebook.com/SeasiaInfotech", icon: "facebook" },
    { label: "Instagram", href: "https://www.instagram.com/seasiainfotech/", icon: "instagram" },
    { label: "YouTube", href: "https://www.youtube.com/@SeasiaInfotech", icon: "youtube" },
  ],
};
