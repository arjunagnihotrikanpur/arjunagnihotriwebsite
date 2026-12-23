// Shared content types. Every content file in src/content/ uses these, so
// pages stay data-driven: to add a page, add an entry — no page code needed.

export type Faq = { question: string; answer: string };

export type ServiceGroup = "web" | "app" | "software" | "growth" | "design";

export type ServiceMeta = {
  slug: string;
  name: string;
  shortName: string;
  summary: string;
  keywords: string[];
  group: ServiceGroup;
  /** key into src/content/pricing.ts */
  priceKey: string;
};

export type ServiceDetail = {
  metaTitle: string;
  metaDescription: string;
  h1: string;
  heroCopy: string;
  bodyCopy: string;
  keyPoints: string[];
  cta: string;
  relatedServices: string[];
  features: { title: string; body: string }[];
  faqs: Faq[];
  /** Who this service is for (3-5 short lines). */
  whoIsItFor?: string[];
  /** What the client receives (5-7 short lines). */
  youGet?: string[];
  /** Plain sentence, e.g. "Most projects take 2 to 4 weeks." */
  timeline?: string;
  /** Technology used, plain names. */
  techUsed?: string[];
};

export type IndustryPage = {
  slug: string;
  /** Short name, e.g. "Schools & Colleges" */
  name: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** 3-4 problems this kind of business faces online */
  problems: { title: string; body: string }[];
  /** 5-7 features we build for them */
  features: { title: string; body: string }[];
  /** typical pages the website should have */
  pages: string[];
  /** service slugs (from services) most relevant */
  relatedServices: string[];
  /** price key from pricing.ts to show "starts at" */
  priceKey: string;
  faqs: Faq[];
};

export type CityServicePage = {
  /** top-level URL slug, e.g. "website-designing-company-kanpur" */
  slug: string;
  citySlug: "kanpur" | "delhi";
  /** service slug (from services) this page is about */
  serviceSlug: string;
  /** exact keyword this page targets, e.g. "Website Designing Company in Kanpur" */
  keyword: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  /** 2 short paragraphs */
  intro: string[];
  /** 4 reasons, written for THIS keyword's intent */
  why: { title: string; body: string }[];
  /** one paragraph that is specific to this city (areas, businesses, buyers) */
  localNote: string;
  /** 4 FAQs unique to this page */
  faqs: Faq[];
  /** 3-4 other city-service slugs of the same city to link to */
  relatedSlugs: string[];
};

export type AreaPage = {
  /** e.g. "swaroop-nagar-kanpur" */
  slug: string;
  citySlug: "kanpur" | "delhi";
  area: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  intro: string;
  /** what kinds of businesses are typically found here */
  businessTypes: string[];
  /** 3 short blocks: what these businesses need online */
  needs: { title: string; body: string }[];
  /** 2-3 FAQs unique to the area */
  faqs: Faq[];
  /** other area slugs nearby to link to */
  nearby: string[];
};

export type BlogEntry = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date, e.g. 2026-11-20T09:00:00.000Z */
  createdAt: string;
  /** Markdown. Use ## for headings (not #). */
  content: string;
};

export type CaseStudyEntry = {
  slug: string;
  title: string;
  industry: string;
  city: string;
  summary: string;
  problem: string;
  solution: string;
  techStack: string[];
  /** Client name, only if the client allows it. */
  client?: string;
  /** Live website link, only if the client allows it. */
  url?: string;
  /** What you delivered, e.g. "Website + mobile app". */
  deliverable?: string;
  /** File name base in public/portfolio, e.g. "khannapolyrib" -> khannapolyrib-1.png, khannapolyrib-2.png */
  imageBase?: string;
  /** Facts about what was built — NOT invented metrics. */
  highlights: string[];
};
