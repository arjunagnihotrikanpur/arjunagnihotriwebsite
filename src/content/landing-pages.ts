// GOOGLE ADS LANDING PAGES (/lp/<slug>)
// One page per ad group. Each page has ONE goal: get a call, a WhatsApp
// message or a form fill. They have no menu (so visitors do not wander),
// load fast, and are set to "noindex" so they never compete with your SEO pages.
//
// To add a page for a new ad group, add an entry below. That is all.

import type { Faq } from "./types";

export type LandingPage = {
  slug: string;
  /** Used for the browser tab title and by Google Ads quality checks */
  metaTitle: string;
  metaDescription: string;
  /** Small line above the headline, matches the ad keyword */
  kicker: string;
  /** Headline should repeat the main keyword of the ad group */
  headline: string;
  subhead: string;
  bullets: string[];
  benefits: { title: string; body: string }[];
  priceKeys: string[];
  faqs: Faq[];
  /** WhatsApp pre-filled message */
  whatsappMessage: string;
  /** "Kanpur", "Delhi" or "" for all India */
  city: string;
};

export const landingPages: LandingPage[] = [
  {
    slug: "website-development-kanpur",
    metaTitle: "Website Development in Kanpur from ₹15,000 | Free Call",
    metaDescription:
      "Get a fast, mobile-friendly business website in Kanpur. Fixed price from ₹15,000. Ready in 1 to 2 weeks. Free call, Hindi or English.",
    kicker: "Website Developer in Kanpur",
    headline: "Get a Business Website in Kanpur That Brings You Customers",
    subhead:
      "Fast, mobile-friendly websites from ₹15,000. Fixed price. Ready in 1 to 2 weeks. You talk directly to the developer.",
    bullets: [
      "Fixed price in writing. No hidden charges",
      "Looks great on every phone",
      "Set up to show on Google in Kanpur",
      "Free call. Hindi or English",
    ],
    benefits: [
      { title: "More enquiries", body: "Call, WhatsApp and enquiry buttons on every page, so customers can reach you in one tap." },
      { title: "Fast on slow networks", body: "Pages load quickly even on mobile data, so visitors do not leave." },
      { title: "Easy to edit", body: "Change text, photos and offers yourself. I show you how." },
    ],
    priceKeys: ["landing-page", "starter-website", "business-website"],
    faqs: [
      { question: "How much does a website cost in Kanpur?", answer: "A starter website costs ₹15,000 to ₹25,000. A full business website costs ₹30,000 to ₹55,000. You get one fixed price in writing after a free call." },
      { question: "How long will it take?", answer: "A starter website takes 1 to 2 weeks. A full business website takes 2 to 3 weeks. Your quote has the exact delivery date." },
      { question: "Will my website show on Google?", answer: "I set up the SEO basics and Google Business Profile help so Google can find and understand your site. Nobody can promise a number one rank, but a good site gives you a real chance." },
      { question: "Can we meet in Kanpur?", answer: "Yes, an in-person meeting in Kanpur can be arranged. Most clients prefer a quick video call or WhatsApp." },
    ],
    whatsappMessage: "Hello Arjun, I saw your website development offer for Kanpur. I want a website for my business.",
    city: "Kanpur",
  },
  {
    slug: "website-development-delhi",
    metaTitle: "Website Developer for Delhi NCR from ₹15,000 | Free Call",
    metaDescription:
      "Business website for Delhi NCR companies. Work online with the developer directly. Fixed price from ₹15,000. Free call, Hindi or English.",
    kicker: "Website Developer for Delhi NCR",
    headline: "Get a Fast Business Website for Your Delhi Business",
    subhead:
      "Direct access to the developer, a fixed price from ₹15,000 and weekly previews. No big agency costs.",
    bullets: [
      "Fixed price in writing. No hidden charges",
      "Online work by video call and WhatsApp",
      "Built to compete on Google in Delhi",
      "Free call. Hindi or English",
    ],
    benefits: [
      { title: "No agency markup", body: "You pay for the work, not for a big office. Prices are usually lower than many Delhi agencies." },
      { title: "Talk to the builder", body: "The person on your call is the person building your site. Replies are fast." },
      { title: "Made to rank", body: "Speed, clean structure and local content give your site a real chance on Google." },
    ],
    priceKeys: ["landing-page", "starter-website", "business-website"],
    faqs: [
      { question: "Do you have an office in Delhi?", answer: "No. I work from Kanpur and serve Delhi clients online by video call and WhatsApp. That keeps costs low and you still talk to the developer directly." },
      { question: "How much does a website cost?", answer: "A starter website is ₹15,000 to ₹25,000. A business website is ₹30,000 to ₹55,000. Online stores start at ₹50,000." },
      { question: "How long does it take?", answer: "A starter website takes 1 to 2 weeks. A business website takes 2 to 3 weeks. You get a delivery date in your quote." },
      { question: "Can I trust an online developer?", answer: "Yes. You see a working preview every week and you pay in parts. I have built 20+ websites for real businesses, and most clients came back for more work." },
    ],
    whatsappMessage: "Hello Arjun, I saw your website offer for Delhi. I want a website for my business.",
    city: "Delhi",
  },
  {
    slug: "app-development",
    metaTitle: "Mobile App Development from ₹60,000 | Android & iPhone",
    metaDescription:
      "Get your Android or iPhone app built by a direct developer. Fixed price, weekly previews, Play Store help. Free call, Hindi or English.",
    kicker: "Mobile App Developer",
    headline: "Turn Your App Idea into a Real Android or iPhone App",
    subhead:
      "Fixed price from ₹60,000. Weekly working previews. I also help you publish on the Play Store and App Store.",
    bullets: [
      "Android, iPhone, or one app for both",
      "Fixed price in writing",
      "Admin panel so you control the app",
      "Free call. Hindi or English",
    ],
    benefits: [
      { title: "Clear plan first", body: "We decide the screens and features together before building, so there are no surprises." },
      { title: "See it working", body: "You get a test version on your own phone every week." },
      { title: "Launch help", body: "I help you publish the app and fix problems found after launch." },
    ],
    priceKeys: ["android-app", "ios-app", "cross-platform-app"],
    faqs: [
      { question: "How much does an app cost?", answer: "An Android app usually costs ₹60,000 to ₹2,00,000. An iPhone app costs ₹80,000 to ₹2,50,000. One app for both costs ₹90,000 to ₹3,00,000. The features decide the exact price." },
      { question: "How long does it take?", answer: "Most apps take 5 to 12 weeks, depending on the features. You get a delivery plan in the quote." },
      { question: "Do I need a website too?", answer: "Not always. Many apps need an admin panel, which I build as a simple website for you. We decide this on the call." },
      { question: "Do you help publish the app?", answer: "Yes. I help with the Play Store and App Store process. Store fees are paid at actual cost." },
    ],
    whatsappMessage: "Hello Arjun, I saw your app development offer. I want to talk about my app idea.",
    city: "",
  },
  {
    slug: "ecommerce-website",
    metaTitle: "Online Store Development from ₹50,000 | UPI & Razorpay",
    metaDescription:
      "Start selling online with a fast ecommerce website. UPI, cards, shipping setup, 50 products added. Fixed price. Free call, Hindi or English.",
    kicker: "Ecommerce Website Developer",
    headline: "Start Selling Online with Your Own Fast Online Store",
    subhead:
      "Product pages, cart, UPI and card payments, and shipping setup. Fixed price from ₹50,000, with up to 50 products added for you.",
    bullets: [
      "UPI, cards and net banking (Razorpay or similar)",
      "Easy to add products and manage orders",
      "Works fast on mobile phones",
      "Free call. Hindi or English",
    ],
    benefits: [
      { title: "Easy checkout", body: "Customers pay in a few taps with UPI. Fewer steps means fewer lost orders." },
      { title: "You control it", body: "Add products, change prices and see orders from a simple dashboard." },
      { title: "Ready to grow", body: "Built so you can add more products, offers and payment options later." },
    ],
    priceKeys: ["ecommerce-website", "business-website"],
    faqs: [
      { question: "How much does an online store cost?", answer: "An online store costs ₹50,000 to ₹1,50,000, depending on products, features and design. You get one fixed price after a free call." },
      { question: "Which payment methods will work?", answer: "UPI, debit and credit cards and net banking through a gateway like Razorpay. Gateway fees are paid at actual cost." },
      { question: "Can I manage orders myself?", answer: "Yes. You get a dashboard to add products, update prices and see and manage orders, and I train you to use it." },
      { question: "How long does it take?", answer: "Most online stores take 3 to 6 weeks. Your quote shows the delivery date." },
    ],
    whatsappMessage: "Hello Arjun, I saw your online store offer. I want to start selling online.",
    city: "",
  },
];

export function getLandingPage(slug: string) {
  return landingPages.find((l) => l.slug === slug);
}
