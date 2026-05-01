export const site = {
  name: "USTechie",
  tagline:
    "USTechie is a global technology consulting firm that helps enterprises design, build, and operate cloud, data, AI, and cybersecurity systems at scale with resilience, compliance, and performance.",
  footerBlurb:
    "Global technology consulting for Fortune 500 enterprises, governments, and regulated industries.",
  email: "hr@ustechie.com",
  phone: "+1 (678) 603-8174",
  address: "1643 Summerwoods Cir, Griffin, GA 30224",
} as const;

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export const mainNav: NavItem[] = [
  { label: "Services", href: "/services", description: "Capabilities & outcomes" },
  { label: "Technologies", href: "/technologies", description: "Platforms & depth" },
  { label: "Industries", href: "/industries", description: "Sector expertise" },
  { label: "Case studies", href: "/case-studies", description: "Proof in production" },
  { label: "Partners", href: "/partners", description: "Alliance ecosystem" },
  { label: "Insights", href: "/insights", description: "Research & frameworks" },
  { label: "Careers", href: "/careers", description: "Join the firm" },
  { label: "About", href: "/about", description: "Who we are" },
  { label: "Contact", href: "/contact", description: "Engage with us" },
];

export const footerColumns: { title: string; links: NavItem[] }[] = [
  {
    title: "Capabilities",
    links: [
      { label: "Cloud & platform", href: "/capabilities/cloud-platform" },
      { label: "Data & AI", href: "/capabilities/data-ai" },
      { label: "Cybersecurity", href: "/capabilities/cybersecurity" },
      { label: "Product & experience", href: "/capabilities/product-experience" },
    ],
  },
  {
    title: "Technologies",
    links: [
      { label: "Cloud & infrastructure", href: "/technologies/cloud-infrastructure" },
      { label: "Data & AI", href: "/technologies/data-ai" },
      { label: "Delivery & security", href: "/technologies/delivery-security" },
      { label: "Observability", href: "/technologies/observability" },
      { label: "Integration & APIs", href: "/technologies/integration-apis" },
      { label: "Enterprise systems", href: "/technologies/enterprise-systems" },
    ],
  },
  {
    title: "Industries",
    links: [
      { label: "Financial services", href: "/industries/financial-services" },
      { label: "Healthcare & life sciences", href: "/industries/healthcare-life-sciences" },
      { label: "Technology & media", href: "/industries/technology-media" },
      { label: "Public sector", href: "/industries/public-sector" },
      { label: "Retail & e-commerce", href: "/industries/retail-ecommerce" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Leadership", href: "/leadership" },
      { label: "Global delivery", href: "/global-delivery" },
      { label: "Methodology", href: "/methodology" },
      { label: "Trust center", href: "/trust" },
      { label: "Careers", href: "/careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Resource hub", href: "/resources" },
      { label: "Case studies", href: "/case-studies" },
      { label: "Partners", href: "/partners" },
      { label: "Insights", href: "/insights" },
      { label: "Responsible AI", href: "/insights/responsible-ai-at-scale" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/legal/privacy" },
      { label: "Terms of use", href: "/legal/terms" },
      { label: "Cookie notice", href: "/legal/cookies" },
    ],
  },
];
