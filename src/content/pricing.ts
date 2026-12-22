// FIXED PRICE LIST — the single source of truth for every price on the site.
// Change a number here and it updates on the pricing page, service pages,
// landing pages and city pages. All prices are in Indian Rupees (₹).
// "from" and "to" are plain numbers; use formatINR() to show them.

export type PriceItem = {
  key: string;
  name: string;
  from: number;
  to: number;
  /** "one-time" projects, or "per month" / "per year" plans */
  unit: "one-time" | "per month" | "per year";
  /** Short line about what is inside the price */
  includes: string[];
  /** Typical delivery time, plain words */
  time: string;
};

export const priceList: PriceItem[] = [
  {
    key: "landing-page",
    name: "Landing Page (1 page)",
    from: 8000,
    to: 15000,
    unit: "one-time",
    includes: ["1 fast, mobile-friendly page", "Enquiry form + WhatsApp button", "Google Ads / Meta Ads ready", "Basic SEO setup"],
    time: "3 to 5 days",
  },
  {
    key: "starter-website",
    name: "Starter Website (up to 5 pages)",
    from: 15000,
    to: 25000,
    unit: "one-time",
    includes: ["Home, About, Services, Gallery, Contact", "Mobile-friendly design", "Enquiry form + WhatsApp button", "Google Maps and basic SEO"],
    time: "1 to 2 weeks",
  },
  {
    key: "business-website",
    name: "Business Website (up to 10 pages)",
    from: 30000,
    to: 55000,
    unit: "one-time",
    includes: ["Up to 10 pages, custom design", "Blog / news section you can edit", "On-page SEO and Google Business Profile help", "Analytics and lead tracking"],
    time: "2 to 3 weeks",
  },
  {
    key: "premium-website",
    name: "Premium Custom Website (15 to 25 pages)",
    from: 60000,
    to: 120000,
    unit: "one-time",
    includes: ["Fully custom design and content structure", "Admin panel to edit content", "Booking, payment or login features if needed", "Advanced SEO and speed work"],
    time: "4 to 6 weeks",
  },
  {
    key: "website-redesign",
    name: "Website Redesign",
    from: 20000,
    to: 70000,
    unit: "one-time",
    includes: ["New design, same address (no ranking loss)", "Faster loading and better mobile view", "Old pages redirected properly", "Content cleanup"],
    time: "2 to 4 weeks",
  },
  {
    key: "ecommerce-website",
    name: "Ecommerce Website (online store)",
    from: 50000,
    to: 150000,
    unit: "one-time",
    includes: ["Product pages, cart and checkout", "UPI, cards and net banking (Razorpay or similar)", "Order management and shipping setup", "Up to 50 products added for you"],
    time: "3 to 6 weeks",
  },
  {
    key: "web-application",
    name: "Custom Web Application",
    from: 80000,
    to: 300000,
    unit: "one-time",
    includes: ["Planning and screen design", "User login and roles", "Database and admin dashboard", "Testing and launch support"],
    time: "6 to 12 weeks",
  },
  {
    key: "android-app",
    name: "Android App",
    from: 60000,
    to: 200000,
    unit: "one-time",
    includes: ["App design and development", "Backend and admin panel", "Play Store publishing help", "1 month of free fixes after launch"],
    time: "5 to 10 weeks",
  },
  {
    key: "ios-app",
    name: "iOS App (iPhone)",
    from: 80000,
    to: 250000,
    unit: "one-time",
    includes: ["App design and development", "Backend and admin panel", "App Store publishing help", "1 month of free fixes after launch"],
    time: "6 to 12 weeks",
  },
  {
    key: "cross-platform-app",
    name: "Android + iOS App (one codebase)",
    from: 90000,
    to: 300000,
    unit: "one-time",
    includes: ["One app for Android and iPhone", "Backend and admin panel", "Play Store and App Store publishing help", "1 month of free fixes after launch"],
    time: "6 to 12 weeks",
  },
  {
    key: "custom-software",
    name: "Custom Software",
    from: 100000,
    to: 600000,
    unit: "one-time",
    includes: ["Study of how your business works", "Software built for your process", "Reports and dashboards", "Training for your team"],
    time: "8 to 16 weeks",
  },
  {
    key: "crm",
    name: "CRM (customer and lead management)",
    from: 60000,
    to: 300000,
    unit: "one-time",
    includes: ["Lead and customer records", "Follow-up reminders", "Team roles and reports", "WhatsApp / email integration"],
    time: "4 to 10 weeks",
  },
  {
    key: "erp",
    name: "ERP (full business management)",
    from: 200000,
    to: 1000000,
    unit: "one-time",
    includes: ["Stock, billing, accounts, HR modules as needed", "Role-based access", "Reports for owners", "Data migration from Excel"],
    time: "12 to 24 weeks",
  },
  {
    key: "ai-automation",
    name: "AI & Automation",
    from: 15000,
    to: 100000,
    unit: "one-time",
    includes: ["WhatsApp auto-reply or chatbot", "Auto reports from your data", "Document and form automation", "Setup and team training"],
    time: "1 to 4 weeks",
  },
  {
    key: "seo-monthly",
    name: "SEO and Local SEO",
    from: 8000,
    to: 25000,
    unit: "per month",
    includes: ["Keyword and competitor work", "Pages and blog content", "Google Business Profile care", "Monthly report in simple words"],
    time: "Results usually start in 3 to 4 months",
  },
  {
    key: "maintenance",
    name: "Website Maintenance",
    from: 1500,
    to: 5000,
    unit: "per month",
    includes: ["Backups and security checks", "Small content changes", "Speed and uptime watch", "Fast support on WhatsApp"],
    time: "Starts the same week",
  },
  {
    key: "hosting",
    name: "Hosting + Domain (yearly)",
    from: 3000,
    to: 8000,
    unit: "per year",
    includes: ["Fast hosting", "Free SSL (https)", "Domain registration help", "Business email setup"],
    time: "Same day",
  },
  {
    key: "graphic-design",
    name: "Logo and Graphic Design",
    from: 3000,
    to: 25000,
    unit: "one-time",
    includes: ["Logo with 2 rounds of changes", "Social media post designs", "Visiting card and brochure", "Source files given to you"],
    time: "3 to 10 days",
  },
];

export function getPrice(key: string): PriceItem | undefined {
  return priceList.find((p) => p.key === key);
}

// Indian number grouping: 150000 -> "1,50,000"
export function formatINR(n: number): string {
  return "₹" + n.toLocaleString("en-IN");
}

export function priceRange(key: string): string {
  const p = getPrice(key);
  if (!p) return "";
  const suffix = p.unit === "per month" ? " / month" : p.unit === "per year" ? " / year" : "";
  return `${formatINR(p.from)} – ${formatINR(p.to)}${suffix}`;
}

export function priceFrom(key: string): string {
  const p = getPrice(key);
  if (!p) return "";
  const suffix = p.unit === "per month" ? " / month" : p.unit === "per year" ? " / year" : "";
  return `${formatINR(p.from)}${suffix}`;
}
