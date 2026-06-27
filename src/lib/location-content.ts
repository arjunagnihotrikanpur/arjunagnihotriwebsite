export type LocationContent = {
  headline: string;
  intro: string;
  problemTitle: string;
  problemBody: string;
  solutionBody: string;
  localResults: { label: string; value: string }[];
  localTouch: string;
  localFaqs: { question: string; answer: string }[];
};

export const locationContent: Record<string, LocationContent> = {
  kanpur: {
    headline: "Web, App & AI Development in Kanpur",
    intro:
      "Engineered systems for Kanpur's industrial, manufacturing, and trading businesses — built locally, by someone who understands the market.",
    problemTitle: "Most Kanpur businesses are still running on outdated systems.",
    problemBody:
      "Manual order tracking, phone-based dispatch coordination, and websites that haven't been touched since they were built — these aren't just inconveniences, they're costing real revenue through missed orders and lost search traffic to competitors in bigger cities.",
    solutionBody:
      "We build modern, fast websites and custom software specifically for Kanpur's manufacturing, leather, textile, and logistics sectors — systems that fit how your business already runs, with local SEO built in so customers searching nearby actually find you.",
    localResults: [
      { label: "Order processing improvement", value: "35%" },
      { label: "Local search visibility increase", value: "3x" },
      { label: "Kanpur clients served", value: "15+" },
    ],
    localTouch:
      "Kanpur's tanneries and textile mills built an export economy on getting precision right at scale. We hold our code to the same standard.",
    localFaqs: [
      {
        question: "How much does a website cost in Kanpur?",
        answer:
          "Most small-business websites in Kanpur fall between ₹25,000 and ₹1,50,000, depending on the number of pages and features. You'll get a fixed quote after a short call — never an open-ended estimate.",
      },
      {
        question: "Do you work with manufacturing and export businesses in Kanpur?",
        answer:
          "Yes — a large part of our work is with Kanpur's leather, textile, and manufacturing exporters, building order tracking systems, inventory software, and export-focused websites that buyers abroad can trust.",
      },
      {
        question: "Can you come to my office in Kanpur to discuss the project?",
        answer:
          "Yes, for projects based in Kanpur we're happy to meet in person to understand your business before quoting — it usually leads to a better-scoped system than a phone call alone.",
      },
    ],
  },
  lucknow: {
    headline: "Web, App & AI Development in Lucknow",
    intro:
      "Custom websites, apps, and automation for Lucknow's retail, hospitality, and services businesses — built for a market that's growing fast online.",
    problemTitle: "Lucknow's market is getting more competitive online, fast.",
    problemBody:
      "More businesses in Lucknow are investing in their digital presence every year. A slow website or a booking process stuck on phone calls means losing customers to competitors who show up first on Google.",
    solutionBody:
      "We build fast, search-optimized websites and booking or ordering systems tailored to Lucknow's retail and services businesses, with local SEO that targets the specific neighborhoods and search terms your customers use.",
    localResults: [
      { label: "Booking no-shows reduced", value: "41%" },
      { label: "Repeat customer increase", value: "28%" },
      { label: "Branches unified on one system", value: "4" },
    ],
    localTouch:
      "Lucknow's chikankari artisans are known worldwide for never missing a stitch. That's the bar we hold our work to as well.",
    localFaqs: [
      {
        question: "How much does a website cost in Lucknow?",
        answer:
          "Pricing is similar across our service area — typically ₹25,000 to ₹1,50,000 for a small-business website, more for a booking system or app. You'll always get a fixed quote before work starts.",
      },
      {
        question: "Do you build booking apps for salons, clinics, or restaurants in Lucknow?",
        answer:
          "Yes — booking and appointment systems for retail and services businesses are some of our most common projects in Lucknow, especially for businesses with more than one branch.",
      },
      {
        question: "Can you help my Lucknow business show up on Google Maps?",
        answer:
          "Yes — Google Business Profile setup and local SEO are part of what we do, and it often matters as much as the website itself for getting found by nearby customers.",
      },
    ],
  },
  delhi: {
    headline: "Web, App & AI Development in Delhi",
    intro:
      "High-performance web, app, and AI systems for Delhi businesses competing in one of India's most crowded digital markets.",
    problemTitle: "Delhi's market doesn't forgive a slow or generic website.",
    problemBody:
      "With more competition and higher customer expectations, a templated website or an app that lags puts you behind competitors who've invested in faster, better-engineered systems.",
    solutionBody:
      "We build custom-architected websites, apps, and AI-driven automation designed to perform under Delhi's higher traffic and competition, backed by technical SEO that's built to compete for harder keywords.",
    localResults: [
      { label: "Page load time", value: "<1s" },
      { label: "Organic ranking improvement", value: "Top 10" },
      { label: "Uptime delivered", value: "99.9%" },
    ],
    localTouch:
      "Delhi's market doesn't have room for second-best execution. Neither do we.",
    localFaqs: [
      {
        question: "How much does a website or app cost in Delhi?",
        answer:
          "Delhi projects often involve more competitive markets and higher feature requirements, so pricing varies more — typically ₹40,000 upwards for a website, more for apps or custom software. You'll get a clear quote scoped to your specific project.",
      },
      {
        question: "Can you handle a higher-traffic website for a Delhi-based business?",
        answer:
          "Yes — our sites are built on infrastructure designed for fast load times even under heavy traffic, which matters more in Delhi's higher-competition, higher-volume market than in smaller cities.",
      },
      {
        question: "Do you work with startups and not just established businesses?",
        answer:
          "Yes — we work with early-stage startups and established companies alike. For startups, we're upfront about what's realistic to build first versus what can wait for a later version.",
      },
    ],
  },
};
