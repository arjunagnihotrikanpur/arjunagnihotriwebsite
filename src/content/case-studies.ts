// PORTFOLIO — project types you have really worked on (healthcare, a news
// channel, a stock-market broker, a college). Client names are kept private
// and NO numbers are invented. When you have a client's permission, add the
// real name, live link, screenshots and real results to the entry.

import type { CaseStudyEntry } from "./types";

export const caseStudies: CaseStudyEntry[] = [
  {
    slug: "healthcare-website",
    title: "Website for a healthcare provider",
    industry: "Healthcare",
    city: "India",
    summary:
      "A clean, trust-first website where patients can see doctors, services and timings, and ask for an appointment.",
    problem:
      "Patients searched on their phones before visiting. They needed to quickly find the doctor, the timings and a way to contact. Information was scattered or missing online.",
    solution:
      "I built a fast, mobile-first website with clear service pages, doctor details, timings, a map and an easy appointment request form. Contact buttons stay visible on every page.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Firebase"],
    highlights: [
      "Mobile-first design for patients on phones",
      "Doctor and service pages that are easy to scan",
      "Appointment request form and WhatsApp button",
      "Google Maps and clear opening hours",
      "On-page SEO so the clinic can be found locally",
    ],
  },
  {
    slug: "news-channel-website",
    title: "Website for a news channel",
    industry: "News & Media",
    city: "India",
    summary:
      "A fast news website with categories, article pages and an easy way for the team to publish stories.",
    problem:
      "A news website must load quickly, handle many articles and be easy for the editors to update during the day.",
    solution:
      "I built a category-based news website with clean article pages, simple publishing and a layout that stays fast on slow mobile networks.",
    techStack: ["Next.js", "React", "Node.js", "Firebase"],
    highlights: [
      "Category and article pages built for speed",
      "Simple way for the team to add and edit stories",
      "Search-friendly page structure for Google News style discovery",
      "Mobile-first reading experience",
    ],
  },
  {
    slug: "stock-broker-website",
    title: "Website for a stock-market broker",
    industry: "Financial Services",
    city: "India",
    summary:
      "A single-page broker website with a live market ticker, charts and calculators, plus a separate mutual funds page.",
    problem:
      "A broker website has to feel like a market platform. Visitors expect live prices, charts and quick ways to sign up or ask questions.",
    solution:
      "The site shows live index prices in a top ticker, interactive stock charts and SIP calculators. Market data is loaded from an API and cached so pages stay fast. It also has contact forms and a login/sign-up link.",
    techStack: ["React", "Node.js", "Express", "Redis caching", "Charting library"],
    highlights: [
      "Live market ticker for indices such as Nifty and Sensex",
      "Interactive stock charts",
      "SIP calculator and a mutual funds page",
      "Light and dark mode",
      "Data caching for speed",
    ],
  },
  {
    slug: "college-website",
    title: "Website for a college",
    industry: "Education",
    city: "India",
    summary:
      "A college website with courses, admission information, notices and contact details that students and parents can find quickly.",
    problem:
      "Students and parents look for courses, fees, notices and admission dates. Old college websites are often slow, hard to use on phones and out of date.",
    solution:
      "I built a clear website with course pages, admission information, a notice section that staff can update, and an enquiry form for new students.",
    techStack: ["Next.js", "React", "Tailwind CSS", "Firebase"],
    highlights: [
      "Course and admission pages in simple language",
      "Notice board staff can update",
      "Enquiry form for new students",
      "Works well on phones and slow networks",
    ],
  },
];

export function getCaseStudy(slug: string) {
  return caseStudies.find((c) => c.slug === slug);
}
