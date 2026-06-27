// Single source of truth for business identity, contact info, and SEO targets.
// Edit this file to update phone/email/address everywhere on the site at once.

export const siteConfig = {
  name: "Arjun Agnihotri",
  brand: "ARJUN AGNIHOTRI",
  tagline: "Systems That Scale",
  domain: "arjunagnihotri.in",
  url: "https://www.arjunagnihotri.in",
  description:
    "Web development, app development, custom software, and AI automation for businesses in Kanpur, Lucknow, and Delhi. Engineered systems, not just websites.",
  phone: "+91-7007448965",
  phoneDisplay: "+91 70074 48965",
  whatsappNumber: "917007448965",
  email: "arjunagnihotri14a@gmail.com",
  founder: "Arjun Agnihotri",
  social: {
    linkedin: "https://www.linkedin.com/in/arjunagni",
  },
  address: {
    locality: "Kanpur",
    region: "Uttar Pradesh",
    country: "IN",
    postalCode: "208001",
  },
  geo: {
    latitude: 26.4499,
    longitude: 80.3319,
  },
} as const;

export type ServiceArea = {
  slug: string;
  city: string;
  state: string;
  live: boolean;
  blurb: string;
};

// "live: true" cities get full location pages in phase 2.
// "live: false" cities are reserved for the sitemap/internal-linking expansion later.
export const serviceAreas: ServiceArea[] = [
  {
    slug: "kanpur",
    city: "Kanpur",
    state: "Uttar Pradesh",
    live: true,
    blurb: "Home base. Industrial and manufacturing-heavy client base.",
  },
  {
    slug: "lucknow",
    city: "Lucknow",
    state: "Uttar Pradesh",
    live: true,
    blurb: "Government-adjacent business and retail expansion corridor.",
  },
  {
    slug: "delhi",
    city: "Delhi",
    state: "Delhi",
    live: true,
    blurb: "Enterprise and startup clients, higher competition market.",
  },
  {
    slug: "noida",
    city: "Noida",
    state: "Uttar Pradesh",
    live: false,
    blurb: "Tech-corridor SaaS and IT services clients.",
  },
  {
    slug: "bhopal",
    city: "Bhopal",
    state: "Madhya Pradesh",
    live: false,
    blurb: "Emerging industrial and education-sector clients.",
  },
  {
    slug: "gurgaon",
    city: "Gurgaon",
    state: "Haryana",
    live: false,
    blurb: "Corporate HQ and fintech-adjacent clients.",
  },
];

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  keywords: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    name: "Web Development",
    shortName: "Web",
    summary:
      "High-performance, server-rendered websites built on Next.js — engineered for speed, search visibility, and conversion, not just appearance.",
    keywords: ["web developer in kanpur", "website development kanpur"],
  },
  {
    slug: "app-development",
    name: "App Development",
    shortName: "App",
    summary:
      "Native and cross-platform mobile apps for businesses that need real infrastructure on iOS and Android — not a wrapped website.",
    keywords: ["app developer in kanpur", "mobile app development kanpur"],
  },
  {
    slug: "custom-software-solutions",
    name: "Custom Software Solutions",
    shortName: "Software",
    summary:
      "ERP, internal tools, and business-logic systems built around how your operation actually runs, not a generic off-the-shelf workflow.",
    keywords: ["custom software development kanpur", "software company kanpur"],
  },
  {
    slug: "ai-automation",
    name: "AI Automation & AI Solutions",
    shortName: "AI Solutions",
    summary:
      "Practical AI: automated workflows, internal copilots, and document/data pipelines that remove repetitive work from your team's day.",
    keywords: ["ai solutions expert in kanpur", "ai automation agency kanpur"],
  },
  {
    slug: "seo-brand-boost",
    name: "SEO & Brand Boost",
    shortName: "SEO",
    summary:
      "Technical SEO and local search engineering so your business shows up first when nearby customers are searching for what you do.",
    keywords: ["seo agency kanpur", "local seo kanpur"],
  },
  {
    slug: "graphic-design",
    name: "Graphic Design",
    shortName: "Design",
    summary:
      "Logos, brand identity, social media creatives, and print design — visuals that make your business look as serious as the work you actually do.",
    keywords: [
      "graphic design services kanpur",
      "logo design company kanpur",
      "branding agency kanpur",
    ],
  },
];
