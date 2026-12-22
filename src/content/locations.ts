// City pages (/locations/kanpur, /locations/delhi, /locations/lucknow).
// Honest copy only: no invented client counts or percentages.

import type { Faq } from "./types";

export type LocationContent = {
  metaTitle: string;
  metaDescription: string;
  headline: string;
  intro: string;
  /** 3 plain reasons why businesses here need a good website */
  problems: { title: string; body: string }[];
  /** short paragraph on how I work with this city */
  howIWork: string;
  /** business types we serve here */
  businessTypes: string[];
  localTouch: string;
  faqs: Faq[];
  /** top-level keyword pages for this city, shown as links */
  keywordSlugs: string[];
  /** area slugs, shown as links */
  areaSlugs: string[];
};

export const locationContent: Record<string, LocationContent> = {
  kanpur: {
    metaTitle: "Website & App Developer in Kanpur | Fixed Price",
    metaDescription:
      "Website development, app development and software for Kanpur businesses. Fixed prices from ₹15,000, simple process, direct talk with the developer. Free call.",
    headline: "Website, App & Software Development in Kanpur",
    intro:
      "I am a website and app developer from Kanpur. I help shops, factories, clinics, schools and coaching centres in Kanpur get found on Google and get more enquiries. You talk directly to me, you get a fixed price, and you see working previews every week.",
    problems: [
      {
        title: "Customers search on their phone first",
        body: "Before they visit your shop or call your clinic, people in Kanpur search on Google. If they cannot find you, they call someone else.",
      },
      {
        title: "Old websites lose customers",
        body: "A slow site that looks bad on mobile makes people leave in seconds. Many Kanpur business sites have not been updated for years.",
      },
      {
        title: "Work is still done on paper and WhatsApp",
        body: "Orders, stock and follow-ups in Excel or notebooks cause mistakes. Simple custom software can fix this.",
      },
    ],
    howIWork:
      "Most of my work is done online by video call and WhatsApp, which saves your time. If you are in Kanpur and want to meet in person, we can arrange that. Every project starts with a free call and a written fixed quote.",
    businessTypes: [
      "Traders and shops",
      "Leather and textile businesses",
      "Factories and manufacturers",
      "Clinics and hospitals",
      "Schools and colleges",
      "Coaching institutes",
      "Real estate and builders",
      "Restaurants and hotels",
    ],
    localTouch:
      "Kanpur is a big trading and industrial city. Jajmau, Fazalganj and Panki have factories. Kakadeo is full of coaching centres. Swaroop Nagar, Civil Lines and Govind Nagar are busy business areas. Each of these businesses needs a different kind of website, and I plan it that way.",
    faqs: [
      {
        question: "How much does a website cost in Kanpur?",
        answer:
          "A simple website starts at ₹15,000 and a full business website usually costs ₹30,000 to ₹55,000. Online stores and custom software cost more. After a free call you get one fixed price in writing, so there are no surprises.",
      },
      {
        question: "Can you meet me in Kanpur?",
        answer:
          "Yes, in-person meetings in Kanpur can be arranged. Most clients prefer a video call or WhatsApp because it is faster, and the quality of work is the same either way.",
      },
      {
        question: "How long does it take to build a website?",
        answer:
          "A starter website takes 1 to 2 weeks. A full business website takes 2 to 3 weeks. Online stores and apps take longer. You get a delivery date in your quote.",
      },
      {
        question: "Will my website show on Google in Kanpur?",
        answer:
          "I set up the technical SEO, local keywords and Google Business Profile help so Google can understand your business. Nobody can promise a number one rank, but a well-built site gives you a real chance, and results usually start in 3 to 4 months.",
      },
    ],
    keywordSlugs: [
      "website-designing-company-kanpur",
      "web-development-company-kanpur",
      "custom-website-development-kanpur",
      "ecommerce-website-development-kanpur",
      "android-app-development-kanpur",
      "custom-software-development-kanpur",
      "website-developer-kanpur",
      "website-development-services-kanpur",
    ],
    areaSlugs: [
      "swaroop-nagar-kanpur",
      "kakadeo-kanpur",
      "civil-lines-kanpur",
      "govind-nagar-kanpur",
      "kidwai-nagar-kanpur",
      "arya-nagar-kanpur",
      "fazalganj-kanpur",
      "panki-kanpur",
      "jajmau-kanpur",
      "kalyanpur-kanpur",
    ],
  },
  delhi: {
    metaTitle: "Website & App Developer in Delhi NCR | Fixed Price",
    metaDescription:
      "Website development, app development and software for Delhi NCR businesses. Work online with the developer directly. Fixed prices from ₹15,000. Free call.",
    headline: "Website, App & Software Development for Delhi NCR",
    intro:
      "Delhi has many web agencies and their prices are often high. I work with Delhi and NCR businesses online from Kanpur. You get direct access to the developer, a fixed price and weekly previews, without paying for a big office.",
    problems: [
      {
        title: "Too much competition on Google",
        body: "In Delhi, hundreds of businesses fight for the same search words. A good website with local content gives you a better chance to be seen.",
      },
      {
        title: "Agencies are expensive and slow to reply",
        body: "Many Delhi agencies hand your project to junior staff. You rarely talk to the person who builds your site.",
      },
      {
        title: "Customers compare quickly",
        body: "Delhi customers check many options on their phone. Your site must load fast and make contacting you easy.",
      },
    ],
    howIWork:
      "All Delhi work is online. We talk on video call and WhatsApp, I send previews every week, and you approve each step. I do not have a Delhi office, and that is why my prices are usually lower than many Delhi agencies.",
    businessTypes: [
      "Startups and small companies",
      "Online sellers and D2C brands",
      "Clinics and diagnostic centres",
      "Coaching institutes",
      "Retail and wholesale traders",
      "Real estate and consultants",
      "Restaurants and cafes",
      "Professionals: CA, lawyers, architects",
    ],
    localTouch:
      "Delhi NCR is spread out. Nehru Place and Connaught Place have offices and IT trade. Karol Bagh and Lajpat Nagar have big markets. Laxmi Nagar and Mukherjee Nagar have coaching and students. Rohini and Dwarka have clinics, schools and shops. Each area has its own kind of customer.",
    faqs: [
      {
        question: "Do you have an office in Delhi?",
        answer:
          "No. I work from Kanpur and serve Delhi clients online by video call and WhatsApp. This keeps costs low, and you still talk directly to the developer who builds your project.",
      },
      {
        question: "How much does a website cost for a Delhi business?",
        answer:
          "A starter website is ₹15,000 to ₹25,000 and a full business website is ₹30,000 to ₹55,000. Online stores start at ₹50,000. These prices are usually lower than many Delhi agencies charge for the same work.",
      },
      {
        question: "Can an online developer really manage my project?",
        answer:
          "Yes. Most websites are built online anyway. We use video calls, WhatsApp and weekly previews, so you always know what is happening. Many of my clients are in different cities.",
      },
      {
        question: "Can you help my website rank in Delhi?",
        answer:
          "I build the technical SEO, write city-specific pages and help set up Google Business Profile. Delhi is a very competitive market, so ranking takes steady work, often 4 to 6 months. I will tell you honestly what is realistic.",
      },
    ],
    keywordSlugs: [
      "website-designing-company-delhi",
      "web-development-company-delhi",
      "custom-website-development-delhi",
      "ecommerce-website-development-delhi",
      "android-app-development-delhi",
      "custom-software-development-delhi",
      "website-developer-delhi",
      "website-development-services-delhi",
    ],
    areaSlugs: [
      "nehru-place-delhi",
      "connaught-place-delhi",
      "karol-bagh-delhi",
      "laxmi-nagar-delhi",
      "rohini-delhi",
      "dwarka-delhi",
    ],
  },
  lucknow: {
    metaTitle: "Website & App Developer in Lucknow | Fixed Price",
    metaDescription:
      "Website, app and software development for Lucknow businesses. Fixed prices from ₹15,000, simple process, direct talk with the developer. Free call.",
    headline: "Website, App & Software Development in Lucknow",
    intro:
      "Lucknow is growing fast online, and it is only 80 km from Kanpur. I help Lucknow shops, clinics, coaching centres, restaurants and service businesses get a fast website and more enquiries, with a fixed price and no hidden charges.",
    problems: [
      {
        title: "Local customers look online first",
        body: "People in Lucknow search for services, food and doctors on Google Maps and Google Search before they decide.",
      },
      {
        title: "Websites that are slow or outdated",
        body: "A site that opens slowly on mobile data loses customers. Many local sites are not built for phones.",
      },
      {
        title: "Manual work slows growth",
        body: "Bookings, orders and billing on paper or WhatsApp waste time. Simple software removes that work.",
      },
    ],
    howIWork:
      "Projects start with a free call. I send a fixed quote, then weekly previews until launch. Meetings are online, and a visit is possible for larger projects.",
    businessTypes: [
      "Retail shops and boutiques",
      "Restaurants and cafes",
      "Clinics and hospitals",
      "Coaching and education",
      "Real estate",
      "Professionals and consultants",
    ],
    localTouch:
      "Lucknow has a strong mix of retail, food, education, healthcare and services. A good site for a Hazratganj boutique looks very different from one for a coaching centre in Aliganj, so I plan each one for its own customers.",
    faqs: [
      {
        question: "Do you work with Lucknow clients?",
        answer:
          "Yes. I work with Lucknow clients online by video call and WhatsApp. Lucknow is close to Kanpur, so an in-person meeting is also possible for larger projects.",
      },
      {
        question: "What is the price for a website in Lucknow?",
        answer:
          "A starter website is ₹15,000 to ₹25,000. A full business website is ₹30,000 to ₹55,000. You get a fixed written quote after a free call.",
      },
    ],
    keywordSlugs: [],
    areaSlugs: [],
  },
};
