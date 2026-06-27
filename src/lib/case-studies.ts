// NOTE: These are placeholder case studies (per Arjun's request) so the portfolio
// templates, schema, and internal linking are in place. Swap the content fields
// below with real client work later — the page structure won't need to change.

export type CaseStudy = {
  slug: string;
  title: string;
  industry: string;
  city: string;
  summary: string;
  problem: string;
  solution: string;
  techStack: string[];
  results: { label: string; value: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "kanpur-leather-exports-inventory-system",
    title: "Order & Inventory System for a Kanpur Leather Exporter",
    industry: "Manufacturing & Export",
    city: "Kanpur",
    summary:
      "Replaced a spreadsheet-based order process with a custom inventory and dispatch system, cutting shipment delays caused by manual tracking errors.",
    problem:
      "Orders were tracked across multiple Excel sheets shared over WhatsApp. Stock counts went out of sync between the factory floor and the sales team, leading to missed shipment deadlines roughly twice a month.",
    solution:
      "A single web-based inventory and order management system with role-based access for factory staff, sales, and management. Real-time stock updates and automatic low-stock alerts replaced the manual reconciliation process.",
    techStack: ["Next.js", "PostgreSQL", "Firebase Auth", "Tailwind CSS"],
    results: [
      { label: "Order processing time", value: "−35%" },
      { label: "Missed shipments in 6 months", value: "0" },
      { label: "Staff onboarding time", value: "1 day" },
    ],
  },
  {
    slug: "lucknow-salon-chain-booking-app",
    title: "Cross-Branch Booking App for a Lucknow Salon Chain",
    industry: "Retail & Services",
    city: "Lucknow",
    summary:
      "Built a customer booking app and staff scheduling dashboard for a 4-branch salon chain that was losing bookings to phone-call double-bookings.",
    problem:
      "Each branch took bookings over the phone independently, with no shared calendar. Double-bookings and no-shows were common, and management had no visibility into which stylists were overbooked.",
    solution:
      "A customer-facing booking app paired with a shared scheduling dashboard across all branches, with automated WhatsApp reminders to reduce no-shows.",
    techStack: ["React Native", "Firebase", "Node.js", "Cloud Functions"],
    results: [
      { label: "Repeat bookings", value: "+28%" },
      { label: "No-show rate", value: "−41%" },
      { label: "Branches unified on one system", value: "4" },
    ],
  },
  {
    slug: "kanpur-freight-dispatch-dashboard",
    title: "Live Dispatch Dashboard for a Kanpur Freight Operator",
    industry: "Logistics & Transport",
    city: "Kanpur",
    summary:
      "Replaced phone-call-based dispatch coordination with a real-time dashboard showing live truck status across 50+ daily routes.",
    problem:
      "Dispatch coordination happened entirely over phone calls between the office and drivers, with no record of truck location or load status until the next call came in.",
    solution:
      "A real-time dispatch dashboard for the office team paired with a lightweight driver app for status updates and location pings, removing the need for constant phone check-ins.",
    techStack: ["Next.js", "Firebase Realtime Database", "Google Maps Platform"],
    results: [
      { label: "Truck idle time", value: "−40%" },
      { label: "Daily routes tracked live", value: "50+" },
      { label: "Dispatch calls per day", value: "−65%" },
    ],
  },
];
