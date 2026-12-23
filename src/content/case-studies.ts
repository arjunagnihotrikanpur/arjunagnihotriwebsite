// PORTFOLIO — real client projects. Only write facts you can stand behind:
// NO invented numbers. Add more entries here. Put 2 screenshots per project in
// public/portfolio named <imageBase>-1.png and <imageBase>-2.png (jpg/webp also work).

import type { CaseStudyEntry } from "./types";

export const caseStudies: CaseStudyEntry[] = [
  {
    slug: "prime-times-news",
    title: "Prime Times News: website and mobile app for a news channel",
    client: "Prime Times News",
    url: "https://primetimesnewslive.com/",
    deliverable: "Website + mobile app",
    imageBase: "primetimesnews",
    industry: "News & Media",
    city: "Kanpur",
    summary:
      "A website and a mobile app for a Kanpur news channel, so viewers can follow breaking news and live coverage on their phones.",
    problem:
      "A news channel needs to reach people where they already are, on their phones. Viewers want breaking news fast, in Hindi, without waiting for slow pages.",
    solution:
      "I built a red-and-white news website and a matching mobile app. The layout puts breaking news first and stays light so it opens quickly on mobile networks.",
    techStack: [],
    highlights: [
      "Website and mobile app built for the same channel",
      "Breaking news placed first on the screen",
      "Mobile-first design for viewers on phones",
      "Brand colours carried through the site and the app",
    ],
  },
  {
    slug: "seiko-mods-india",
    title: "Seiko Mods India: online watch store",
    client: "Seiko Mods India",
    url: "https://seikomodsindia.com/",
    deliverable: "Ecommerce website",
    imageBase: "seikomods",
    industry: "Ecommerce",
    city: "Delhi",
    summary:
      "An online store for custom Seiko-style mod watches, based in Delhi, with a full catalogue, cart and checkout.",
    problem:
      "A watch brand sells on looks. Customers want to see every watch clearly, add it to a cart and pay without confusion. The store also had to feel premium on a phone.",
    solution:
      "I built an ecommerce website with large product photos, a shop-all page, featured and bestseller sections, a cart and checkout, and a product video. A scroll animation shows how a watch comes apart.",
    techStack: ["Shopify"],
    highlights: [
      "Shop-all page with featured and bestseller sections",
      "Cart and checkout, with prices in INR",
      "Product search",
      "WhatsApp and Instagram contact links",
      "Scroll animation and product video for a premium feel",
      "FAQ on the About page",
    ],
  },
  {
    slug: "medopsys",
    title: "Medopsys: website for a surgical care provider",
    client: "Medopsys",
    url: "https://medopsys.in/",
    deliverable: "Business website",
    imageBase: "medopsys",
    industry: "Healthcare",
    city: "Delhi NCR",
    summary:
      "A business website for a surgical care platform in the Delhi region, with its departments, trust points and an easy way to book an appointment.",
    problem:
      "Patients looking for surgery are worried and compare many options online. They need to quickly see which treatments are offered, why they can trust the provider, and how to book.",
    solution:
      "I built a clear website with a Home, About Us, Services, Testimonial and Contact page. The home page lists every department, explains why patients trust the provider, shows client testimonials, and keeps an appointment button and phone number in easy reach.",
    techStack: ["WordPress", "Elementor"],
    highlights: [
      "Department list: Lasik, kidney stone, hernia, piles, knee and hip replacement and more",
      "'Why people trust us' section and client testimonials",
      "Appointment button and phone number on the home page",
      "Photo gallery and details of the cities served",
      "Clean, calm design that builds trust",
    ],
  },
  {
    slug: "khanna-polyrib",
    title: "Khanna Polyrib: website for a thermoplastics manufacturer",
    client: "Khanna Polyrib",
    url: "https://khannapolyrib.netlify.app/",
    deliverable: "Business website",
    imageBase: "khannapolyrib",
    industry: "Manufacturing",
    city: "Kanpur",
    summary:
      "A website for a Kanpur manufacturer of precision thermoplastic products, built to present the company to industrial buyers.",
    problem:
      "Industrial buyers search online before they call. A manufacturer needs a site that shows what it makes, looks professional and makes it easy to start a conversation.",
    solution:
      "I built a clean, modern website around the message 'Precision Thermoplastics for Every Industry'. It presents the company and its work clearly and works well on phones and laptops.",
    techStack: [],
    highlights: [
      "Clear message for industrial buyers on the first screen",
      "Professional, modern look for a manufacturing company",
      "Works on phones, tablets and laptops",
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
    techStack: [
      "React",
      "Node.js",
      "Express",
      "Redis caching",
      "Charting library",
    ],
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
