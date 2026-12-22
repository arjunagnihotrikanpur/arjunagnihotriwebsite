// Single source of truth for business identity, contact info, and SEO targets.
// Edit this file to update phone/email/address everywhere on the site at once.

import type { ServiceMeta } from "@/content/types";
import { extraServicesA } from "@/content/services-extra-a";
import { extraServicesB } from "@/content/services-extra-b";

export const siteConfig = {
  name: "Arjun Agnihotri",
  brand: "ARJUN AGNIHOTRI",
  // Shown in the header. Change here if you pick a company name later.
  displayName: "Arjun Agnihotri",
  tagline: "Websites & Apps for Indian Businesses",
  domain: "arjunagnihotri.in",
  url: "https://www.arjunagnihotri.in",
  description:
    "Website development, mobile app development and custom software for businesses in Kanpur, Delhi and across India. Fixed prices, simple process, direct talk with the developer.",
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
  // Honest numbers only. Update these as your work grows.
  stats: {
    websitesBuilt: "20+",
  },
} as const;

export type ServiceArea = {
  slug: string;
  city: string;
  state: string;
  live: boolean;
  blurb: string;
};

// "live: true" cities get full location pages.
export const serviceAreas: ServiceArea[] = [
  {
    slug: "kanpur",
    city: "Kanpur",
    state: "Uttar Pradesh",
    live: true,
    blurb: "Home city. Traders, factories, clinics, schools and coaching centres.",
  },
  {
    slug: "lucknow",
    city: "Lucknow",
    state: "Uttar Pradesh",
    live: true,
    blurb: "Growing market with retail, services and government-linked businesses.",
  },
  {
    slug: "delhi",
    city: "Delhi",
    state: "Delhi",
    live: true,
    blurb: "Delhi and NCR clients, served online with fixed prices.",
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

export type Service = ServiceMeta;

// The six main service categories (these pages already existed).
const coreServices: Service[] = [
  {
    slug: "web-development",
    name: "Website Development",
    shortName: "Websites",
    summary:
      "Fast, mobile-friendly websites that show up on Google and bring you enquiries.",
    keywords: ["web developer in kanpur", "website development kanpur"],
    group: "web",
    priceKey: "starter-website",
  },
  {
    slug: "app-development",
    name: "Mobile App Development",
    shortName: "Apps",
    summary:
      "Android and iPhone apps for your business, built to be simple for your customers.",
    keywords: ["app developer in kanpur", "mobile app development kanpur"],
    group: "app",
    priceKey: "android-app",
  },
  {
    slug: "custom-software-solutions",
    name: "Custom Software",
    shortName: "Software",
    summary:
      "Billing, stock, ERP and internal tools built around how your business really works.",
    keywords: ["custom software development kanpur", "software company kanpur"],
    group: "software",
    priceKey: "custom-software",
  },
  {
    slug: "ai-automation",
    name: "AI & Automation",
    shortName: "AI",
    summary:
      "WhatsApp auto-replies, chatbots and reports that remove repeat work from your day.",
    keywords: ["ai solutions expert in kanpur", "ai automation agency kanpur"],
    group: "growth",
    priceKey: "ai-automation",
  },
  {
    slug: "seo-brand-boost",
    name: "SEO & Google Ranking",
    shortName: "SEO",
    summary:
      "Local SEO so people in your city find you first when they search on Google.",
    keywords: ["seo agency kanpur", "local seo kanpur"],
    group: "growth",
    priceKey: "seo-monthly",
  },
  {
    slug: "graphic-design",
    name: "Logo & Graphic Design",
    shortName: "Design",
    summary:
      "Logo, social media posts, brochures and visiting cards that make you look professional.",
    keywords: [
      "graphic design services kanpur",
      "logo design company kanpur",
      "branding agency kanpur",
    ],
    group: "design",
    priceKey: "graphic-design",
  },
];

// All services = main categories + the detailed sub-service pages.
export const services: Service[] = [...coreServices, ...extraServicesA, ...extraServicesB];
export const mainServices = coreServices;

export const serviceGroups: { id: Service["group"]; label: string }[] = [
  { id: "web", label: "Websites" },
  { id: "app", label: "Mobile Apps" },
  { id: "software", label: "Software" },
  { id: "growth", label: "Growth" },
  { id: "design", label: "Design" },
];
