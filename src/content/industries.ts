// Industry landing page content: one entry per industry, shown at /industries/<slug>.
import type { IndustryPage } from "./types";

export const industries: IndustryPage[] = [
  {
    slug: "schools-and-colleges",
    name: "Schools & Colleges",
    metaTitle: "Website for Schools & Colleges in Kanpur & Delhi",
    metaDescription:
      "Website for schools and colleges: admission enquiry form, fee and course pages, notices and gallery. Built by a Kanpur developer who has built a college site.",
    h1: "Website Development for Schools & Colleges",
    intro:
      "Parents and students now look at your website before they visit the campus. They check courses, fees, results and notices on their phone. I build school and college websites that answer these questions clearly, take admission enquiries, and are easy for your office staff to update. I have built a website for a college, so I know how admission season works.",
    problems: [
      {
        title: "Parents cannot find fees and admission dates",
        body: "When details are buried in a PDF or an old notice, parents call the office again and again, or simply move to another school.",
      },
      {
        title: "The notice board is always out of date",
        body: "Exam dates, holidays and circulars change often. If only one person can update the site, notices go live late or never.",
      },
      {
        title: "Old websites are slow and break on phones",
        body: "Most parents open your site on a phone with slow 4G. Heavy pages and tiny text make them leave in seconds.",
      },
    ],
    features: [
      {
        title: "Admission enquiry form",
        body: "Parents fill a short form with child name, class and phone number. You get it by email and WhatsApp, and can track every enquiry.",
      },
      {
        title: "Course, class and fee pages",
        body: "Each course or class gets its own page with eligibility, seats and fee structure in plain tables that read well on a phone.",
      },
      {
        title: "Notice and circular board",
        body: "Office staff add notices, exam dates and downloads from a simple admin panel. No developer needed for daily updates.",
      },
      {
        title: "Gallery, events and results",
        body: "Show annual day, sports and toppers with fast-loading photos. Students and parents see a living campus, not a stale page.",
      },
      {
        title: "Faculty and facilities pages",
        body: "Teachers, labs, library, hostel and transport are listed clearly, so parents get the full picture before they visit.",
      },
      {
        title: "Hindi and English content",
        body: "Show key pages in both languages so every parent can read fees and rules comfortably.",
      },
    ],
    pages: [
      "Home",
      "About the Institution",
      "Admissions",
      "Courses / Classes",
      "Fee Structure",
      "Faculty",
      "Facilities",
      "Notices & Results",
      "Gallery",
      "Contact",
    ],
    relatedServices: ["business-website-development", "website-redesign", "website-maintenance"],
    priceKey: "business-website",
    faqs: [
      {
        question: "How much does a school or college website cost?",
        answer:
          "A school or college website usually fits the Business Website plan, with up to 10 pages and an editable notice section. If you need a student login, online fee payment or a large course list, it moves to a custom quote. After a free call I give you one fixed price in writing, so there are no surprises later.",
      },
      {
        question: "Can our office staff update notices without a developer?",
        answer:
          "Yes, your staff can add notices, results and photos themselves. I build a simple admin panel that works like filling a form. I also give a short walkthrough on a video call, so any office staff member can post a circular in a couple of minutes.",
      },
      {
        question: "How do you handle student and parent data on the website?",
        answer:
          "I keep it minimal and careful. The site only collects what an enquiry needs, such as name, class and phone number. Forms go over https, admin access needs a password, and nothing is shown publicly. If you want student logins later, we plan access carefully first.",
      },
    ],
  },
  {
    slug: "hospitals-and-clinics",
    name: "Hospitals & Clinics",
    metaTitle: "Website for Hospitals & Clinics in Kanpur & Delhi",
    metaDescription:
      "Website for hospitals and clinics: doctor profiles, appointment request form, departments, timings and map. Built by a Kanpur developer with healthcare clients.",
    h1: "Website Development for Hospitals & Clinics",
    intro:
      "When someone feels unwell or a family member is sick, they search on their phone and want answers fast. Which doctor, which timing, where is the clinic, how do I book. I have built websites for healthcare clients, and I design them to be calm, clear and quick to use. Patients get trust and you get proper appointment requests.",
    problems: [
      {
        title: "Patients cannot tell which doctor to see",
        body: "Without clear doctor profiles and departments, patients call the front desk for basic questions, which keeps your staff busy.",
      },
      {
        title: "Timings and location are hard to find",
        body: "In an emergency, nobody wants to scroll. OPD timings, phone number and map directions must be visible at once.",
      },
      {
        title: "Trust is the main thing people look for",
        body: "A messy or outdated site makes a clinic feel careless. Clear photos, qualifications and honest information build confidence.",
      },
    ],
    features: [
      {
        title: "Doctor profiles",
        body: "Each doctor gets a page with photo, qualifications, speciality and OPD days, so patients choose with confidence.",
      },
      {
        title: "Appointment request form",
        body: "Patients send name, phone, doctor and preferred time. Your reception confirms by call or WhatsApp, so you stay in control of the schedule.",
      },
      {
        title: "Department and treatment pages",
        body: "Plain-language pages for each department and common treatment. They also help you appear on Google for those searches.",
      },
      {
        title: "Emergency and call buttons",
        body: "A tap-to-call button and a clear emergency number stay on every page of the mobile site.",
      },
      {
        title: "Timings, map and Google Business Profile help",
        body: "Show OPD hours, parking and directions, and I help set up your Google listing so local searches show correct details.",
      },
      {
        title: "Patient privacy by design",
        body: "Forms collect only what is needed. Enquiries go to a protected inbox and are never shown on the public site.",
      },
    ],
    pages: [
      "Home",
      "About the Hospital / Clinic",
      "Doctors",
      "Departments",
      "Treatments",
      "Book Appointment",
      "Health Tips Blog",
      "Facilities",
      "Contact & Map",
    ],
    relatedServices: ["business-website-development", "seo-brand-boost", "website-maintenance"],
    priceKey: "business-website",
    faqs: [
      {
        question: "What should a clinic website have?",
        answer:
          "A clinic website should have doctor profiles, OPD timings, a phone number, a map, and a way to request an appointment. Add short pages on your main treatments and a few photos of the clinic. Keep language simple, so a worried patient finds what they need in under a minute.",
      },
      {
        question: "Is patient information safe on the website?",
        answer:
          "I take care to collect as little patient information as possible. The appointment form asks only for name, phone and preferred time. Messages go to a protected inbox, the site uses https, and nothing is shown publicly. I never store medical reports on a simple website. If you need that, we plan it carefully first.",
      },
      {
        question: "Can patients book appointments online?",
        answer:
          "Yes, patients can send an appointment request online, and your staff confirms it. This is the safest start for most clinics. If you later want live slot booking or online payment through Razorpay, that can be added as a custom feature with a separate quote.",
      },
    ],
  },
  {
    slug: "real-estate",
    name: "Real Estate",
    metaTitle: "Real Estate Website Development in Kanpur & Delhi",
    metaDescription:
      "Real estate website with property listings, filters, photo galleries, map and WhatsApp enquiry. Built for builders, brokers and agents by a Kanpur developer.",
    h1: "Website Development for Real Estate Builders & Brokers",
    intro:
      "Buyers browse properties on their phone at night and message you on WhatsApp the next morning. Your website should show each plot, flat or shop clearly, with photos, price and location, and make it easy to ask. I build property websites for builders, brokers and agents, with filters, listings you can add yourself, and quick enquiry buttons.",
    problems: [
      {
        title: "Listings live only on WhatsApp and portals",
        body: "Photos in forwarded messages get lost, and on listing portals your brand is hidden behind many competitors.",
      },
      {
        title: "Buyers waste time on unclear details",
        body: "Missing area, price or location makes serious buyers leave. They want facts first, then a call.",
      },
      {
        title: "Enquiries are not tracked",
        body: "A call here, a message there. Without one list of leads, follow-ups are forgotten and good buyers go cold.",
      },
    ],
    features: [
      {
        title: "Property listings with filters",
        body: "Buyers filter by type, budget, area and bedrooms. You add or remove a listing from an admin panel in a few minutes.",
      },
      {
        title: "Photo gallery and video tour",
        body: "Fast-loading photos, floor plans and a site video, so buyers can judge before they travel.",
      },
      {
        title: "Map and nearby places",
        body: "Show the exact location with a Google Map and nearby schools, hospitals and markets.",
      },
      {
        title: "WhatsApp and call-back enquiry",
        body: "Each property page has a Send on WhatsApp button and a short form. The property name is filled in automatically.",
      },
      {
        title: "Project pages for builders",
        body: "A page per project with status, amenities, payment plan and updates, kept easy to change as work progresses.",
      },
      {
        title: "Lead list for follow-up",
        body: "Every enquiry is saved with date, property and phone number, so your team can follow up in order.",
      },
    ],
    pages: [
      "Home",
      "All Properties",
      "Property Detail",
      "Projects",
      "Locations",
      "Buy / Rent / Sell",
      "About",
      "Blog",
      "Contact",
    ],
    relatedServices: ["web-application-development", "crm-development", "seo-brand-boost"],
    priceKey: "business-website",
    faqs: [
      {
        question: "Can I add my own property listings after the website is ready?",
        answer:
          "Yes, you can add, edit and remove listings yourself. The admin panel works like a simple form: upload photos, type price and area, and publish. I show you how on a video call. Most brokers add a new property in under ten minutes after a little practice.",
      },
      {
        question: "Do I still need 99acres or MagicBricks if I have a website?",
        answer:
          "Many agents use both. Portals bring buyers who are searching right now, while your own website builds your brand and stores your leads. People who find you on a portal often check your site next. Your website also costs nothing per lead, once it is built.",
      },
      {
        question: "How much does a real estate website cost?",
        answer:
          "A property website with listings and filters usually fits the Business Website or Premium Custom Website plan. A small broker site costs less than a builder portal with many projects and a lead dashboard. I give a fixed quote after a free call, once I know how many listings you handle.",
      },
    ],
  },
  {
    slug: "restaurants-and-cafes",
    name: "Restaurants & Cafes",
    metaTitle: "Website for Restaurants & Cafes in Kanpur & Delhi",
    metaDescription:
      "Website for restaurants, cafes and sweet shops: online menu, WhatsApp ordering, table booking, photos and Google Maps. Built by a Kanpur freelance developer.",
    h1: "Website Development for Restaurants & Cafes",
    intro:
      "People choose where to eat by looking at photos and the menu on their phone. If your menu is a blurry image or a PDF, they go elsewhere. I build fast, good-looking restaurant websites with a clear menu, WhatsApp ordering, table booking and your location, so more people walk in or order direct.",
    problems: [
      {
        title: "Delivery apps take a large cut",
        body: "Every order through an aggregator costs you commission. A direct ordering option keeps more of the money.",
      },
      {
        title: "Menu is a heavy PDF or photo",
        body: "On slow 4G, a big menu file takes ages to load and is hard to read. Customers give up.",
      },
      {
        title: "Customers cannot find timings or parking",
        body: "A wrong opening time on Google means a wasted trip and a bad review. Basic details must be correct everywhere.",
      },
    ],
    features: [
      {
        title: "Mobile menu with photos",
        body: "A menu in categories with prices, veg and non-veg marks and dish photos. You edit prices and mark items sold out yourself.",
      },
      {
        title: "WhatsApp menu ordering",
        body: "Customers pick dishes and send the order to your WhatsApp in one tap, with their address filled in. Simple, no app needed.",
      },
      {
        title: "Online payment with UPI",
        body: "If you want, add Razorpay so customers pay by UPI or card when ordering. It is optional and can come later.",
      },
      {
        title: "Table booking request",
        body: "Guests choose date, time and number of people. You confirm on call or WhatsApp, which is handy for parties and weekends.",
      },
      {
        title: "Gallery, offers and events",
        body: "Show your food, ambience, live music nights and festival offers. Update banners yourself before every weekend.",
      },
      {
        title: "Google Maps and reviews link",
        body: "Directions, opening hours and a link to your Google reviews, so new customers can trust and find you.",
      },
    ],
    pages: [
      "Home",
      "Menu",
      "Order on WhatsApp",
      "Book a Table",
      "Gallery",
      "Offers & Events",
      "About Us",
      "Catering / Party Orders",
      "Contact & Map",
    ],
    relatedServices: ["business-website-development", "ecommerce-website-development", "seo-brand-boost"],
    priceKey: "starter-website",
    faqs: [
      {
        question: "Can customers order food directly from my website?",
        answer:
          "Yes, customers can order from your website in two ways. The simple way sends the selected dishes to your WhatsApp. The fuller way adds a cart with UPI payment through Razorpay. Most single restaurants start with WhatsApp ordering, because it is quick to run and costs less.",
      },
      {
        question: "Will a website reduce my dependence on Zomato and Swiggy?",
        answer:
          "It can help, but I do not promise a fixed result. A website lets regular customers order direct, so you pay no commission on those orders. Share the link on Instagram, Google Business Profile and your bills. Many owners keep the apps too, for new customers.",
      },
      {
        question: "Can I change menu prices myself?",
        answer:
          "Yes, you can change prices, add dishes and mark items sold out yourself. I build a simple admin panel that works on your phone. A price change takes a minute, and the website updates immediately. You never need to call me for a normal menu update.",
      },
    ],
  },
  {
    slug: "manufacturers",
    name: "Manufacturers",
    metaTitle: "Website for Manufacturers in Kanpur & Delhi NCR",
    metaDescription:
      "Website for manufacturers and factories: product catalogue, RFQ form, certifications, plant photos and export enquiry. Built by a Kanpur developer for B2B leads.",
    h1: "Website Development for Manufacturers & Factories",
    intro:
      "Buyers and distributors check a manufacturer online before they send an enquiry. They look for products, capacity, certificates and a real contact. I build clear B2B websites for factories in Kanpur, Delhi NCR and beyond, with a product catalogue and a quote request form, so serious buyers reach you directly.",
    problems: [
      {
        title: "Depending only on IndiaMART and Justdial",
        body: "Directory leads are shared with many suppliers. Your own website gives buyers a place to see your full range and trust your business.",
      },
      {
        title: "Products are hard to explain online",
        body: "Without sizes, materials and use cases, buyers cannot compare. They then ask a cheaper competitor.",
      },
      {
        title: "No proof of a real factory",
        body: "Buyers worry about fake suppliers. Plant photos, certificates and clear address details make a big difference.",
      },
    ],
    features: [
      {
        title: "Product catalogue",
        body: "Each product has photos, specifications, sizes and uses. You can group products by category and add new ones from an admin panel.",
      },
      {
        title: "Request for quote form",
        body: "Buyers choose products, add quantity and send details. You get every RFQ by email and WhatsApp, with the product names attached.",
      },
      {
        title: "Catalogue and price list download",
        body: "Offer a PDF catalogue in exchange for name and phone number, so you gather leads for follow-up.",
      },
      {
        title: "Plant, machinery and quality pages",
        body: "Show your factory, machines, testing and certificates you actually hold, so buyers see a real operation.",
      },
      {
        title: "Export and dealer enquiry",
        body: "Separate forms for dealers and overseas buyers, with country, quantity and shipping terms.",
      },
      {
        title: "Google-friendly product pages",
        body: "Product names and descriptions are written so buyers searching for what you make can find you.",
      },
    ],
    pages: [
      "Home",
      "About the Company",
      "Products",
      "Product Detail",
      "Manufacturing Facility",
      "Quality & Certifications",
      "Clients / Industries Served",
      "Dealer & Export Enquiry",
      "Contact",
    ],
    relatedServices: ["business-website-development", "seo-brand-boost", "erp-development"],
    priceKey: "business-website",
    faqs: [
      {
        question: "How can a manufacturer get leads from a website?",
        answer:
          "A manufacturer gets leads when buyers find clear product pages and can send a quote request easily. Write what you make, sizes, materials and minimum order. Add a quote form, WhatsApp button and plant photos. Over time, Google search brings buyers. See my blog post on how manufacturers can get leads from a website.",
      },
      {
        question: "Do you build a product catalogue with many items?",
        answer:
          "Yes, I can build a catalogue with hundreds of products. Each item has its own page, photos and specification table, and you manage them from an admin panel. If you have an Excel sheet of products, I can import it, so you do not type everything again.",
      },
      {
        question: "Can the website also take orders and payments?",
        answer:
          "It can, but most manufacturers start with quote requests, since B2B prices depend on quantity. If you sell standard items to many small buyers, an online store with Razorpay can work. We decide this on the first call, based on how your buyers usually order.",
      },
    ],
  },
  {
    slug: "financial-services",
    name: "Financial Services",
    metaTitle: "Website for Stock Brokers & Financial Services",
    metaDescription:
      "Website for stock brokers, mutual fund distributors and financial advisers: live market data, calculators, lead forms. Built by a developer with broker clients.",
    h1: "Website Development for Stock Brokers & Financial Services",
    intro:
      "People trust a financial business when its website looks clear, calm and current. I have built a website for a stock-market broker, with live market data, charts and a mutual funds page. I build similar sites for brokers, mutual fund distributors, insurance agents and advisers, designed to build trust and bring account-opening enquiries.",
    problems: [
      {
        title: "Trust is hard to earn online",
        body: "Money is a serious matter. A cluttered or outdated site makes people doubt you before they ever call.",
      },
      {
        title: "Visitors leave without leaving details",
        body: "If there is no useful tool or clear next step, a visitor reads once and never returns.",
      },
      {
        title: "Content gets stale quickly",
        body: "Market data and rules change. A site that shows old figures looks careless, so updating must be easy.",
      },
    ],
    features: [
      {
        title: "Live market ticker and charts",
        body: "Show index levels and charts from a data source you choose. Visitors see a living, current website every time they open it.",
      },
      {
        title: "SIP and investment calculators",
        body: "Simple SIP, lump sum and goal calculators. People use the tool, then leave their number to talk to you.",
      },
      {
        title: "Open an account lead form",
        body: "A short form for name, phone and interest, sent to you instantly. You follow up and keep the process in your hands.",
      },
      {
        title: "Mutual funds and services pages",
        body: "Explain your services in plain words, with clear steps for how a new client starts.",
      },
      {
        title: "Insight and market blog",
        body: "An editable blog for market views and education, which builds trust and helps Google bring in new readers.",
      },
      {
        title: "Clear disclosures area",
        body: "A proper place for your registration details and disclosures, which you provide and I place clearly in the footer and a separate page.",
      },
    ],
    pages: [
      "Home",
      "About Us",
      "Services",
      "Mutual Funds",
      "Calculators",
      "Market Updates",
      "Open an Account",
      "Blog / Education",
      "Disclosures",
      "Contact",
    ],
    relatedServices: ["web-application-development", "business-website-development", "seo-brand-boost"],
    priceKey: "premium-website",
    faqs: [
      {
        question: "Can you show live market data on a broker website?",
        answer:
          "Yes, I have built a single-page broker website with live market data and charts. The data comes from a provider you choose, and some providers charge a fee or limit use, so we check this at the start. The page is built to stay fast on a phone.",
      },
      {
        question: "Do you add financial calculators like SIP?",
        answer:
          "Yes, I can add SIP, lump sum, EMI, goal and retirement calculators. They run on the page and give estimates only, which the page should say clearly. A good calculator keeps visitors on your site longer and gives you a natural reason to ask for their phone number.",
      },
      {
        question: "Who writes the compliance and disclosure text?",
        answer:
          "You or your compliance adviser provide the required text, since each registration has its own rules. I place it clearly on the site, in the footer or on a separate page, as you instruct. I do not give legal advice, and I will not publish claims about returns that you cannot support.",
      },
    ],
  },
  {
    slug: "news-and-media",
    name: "News & Media",
    metaTitle: "News Website Development in Kanpur & Delhi",
    metaDescription:
      "News website and media portal with article CMS, fast mobile pages, video, categories and ads space. Built by a Kanpur developer who has built for a news channel.",
    h1: "Website Development for News Channels & Media",
    intro:
      "A news website lives on speed and fresh content. Readers open stories from WhatsApp and social media on slow phones, and leave if a page takes long. I have built a website for a news channel. I make fast article pages and an easy editor, so your team can publish quickly in Hindi or English.",
    problems: [
      {
        title: "Pages load slowly on mobile",
        body: "Heavy images and too many scripts make stories open slowly. Readers shared from WhatsApp do not wait.",
      },
      {
        title: "Publishing is slow for the team",
        body: "If adding a story, photo and video is complicated, breaking news goes out late.",
      },
      {
        title: "Stories are hard to find",
        body: "Without clear categories, tags and search, older work is buried and readers leave after one article.",
      },
    ],
    features: [
      {
        title: "Easy article editor (CMS)",
        body: "Reporters and editors write, add photos and publish from a simple dashboard, with draft, schedule and edit options.",
      },
      {
        title: "Fast article pages",
        body: "Pages are built to load quickly on slow 4G, with images sized correctly, so shared links open fast.",
      },
      {
        title: "Video and live stream embed",
        body: "Show your YouTube videos, bulletins and live streams right on the site, in the right place on the page.",
      },
      {
        title: "Categories, tags and search",
        body: "Local, politics, sports, crime, business and more, with search and trending sections for easy browsing.",
      },
      {
        title: "Hindi and English support",
        body: "Proper Hindi fonts and layouts that read well, so Hindi stories look as good as English ones.",
      },
      {
        title: "Ad slots and share buttons",
        body: "Space for banner ads and sponsors, and one-tap share buttons for WhatsApp, Facebook and X.",
      },
    ],
    pages: [
      "Home",
      "Category Pages",
      "Article Page",
      "Videos",
      "Live",
      "Local / City News",
      "Search",
      "About & Team",
      "Advertise With Us",
      "Contact",
    ],
    relatedServices: ["web-application-development", "website-redesign", "website-hosting"],
    priceKey: "premium-website",
    faqs: [
      {
        question: "Can you build a news website where my team publishes daily?",
        answer:
          "Yes, I build news sites with an article editor made for daily publishing. Your team writes, adds images or video, picks a category and publishes. You can also schedule stories and keep drafts. I train your staff on a video call, so they can use it on day one.",
      },
      {
        question: "Will the website stay fast when we have thousands of articles?",
        answer:
          "Yes, if it is built with care from the start. I use modern tools like Next.js, so pages load quickly, and I resize images automatically. Good hosting matters too, and a news site with heavy traffic may need stronger hosting. We decide that together, before launch.",
      },
      {
        question: "Can we earn from ads on the website?",
        answer:
          "Yes, I can place ad slots for banners, sponsors and Google AdSense. How much you earn depends on your traffic and advertisers, so I cannot promise any amount. The slots are planned so they do not hide the story or slow the page down.",
      },
    ],
  },
  {
    slug: "coaching-institutes",
    name: "Coaching Institutes",
    metaTitle: "Website for Coaching Institutes in Kanpur & Delhi",
    metaDescription:
      "Website for coaching institutes: batch and fee details, demo class booking, faculty, results and student enquiry. Built for Kakadeo and Delhi coaching hubs.",
    h1: "Website Development for Coaching Institutes",
    intro:
      "Students and parents compare coaching institutes online before they walk in for a demo class. They want batch timings, fees, faculty and past results in one place. I build coaching websites that show this clearly and capture enquiries, for institutes in Kakadeo, Mukherjee Nagar, Laxmi Nagar and other student hubs.",
    problems: [
      {
        title: "Batch details change every session",
        body: "New batches, timings and fees keep changing. Old information on the site confuses students and creates calls to your desk.",
      },
      {
        title: "Many institutes look the same",
        body: "In a crowded area, students cannot tell you apart. Your teaching style and faculty need a clear voice online.",
      },
      {
        title: "Enquiries come in waves",
        body: "Before a new batch, calls surge. Missed calls are missed students, so a form that captures every enquiry helps.",
      },
    ],
    features: [
      {
        title: "Batch and fee pages",
        body: "Each course shows start date, timing, duration, mode and fee. You update a batch in minutes when something changes.",
      },
      {
        title: "Demo class booking",
        body: "Students pick a demo slot and leave their phone number. You see who is coming and can call or message them first.",
      },
      {
        title: "Faculty profiles",
        body: "Teacher photos, subjects and teaching background, so students and parents know who will teach them.",
      },
      {
        title: "Results and selections page",
        body: "A page for results and achievements that you supply, with the year and exam, so claims stay honest and checkable.",
      },
      {
        title: "Study material and test downloads",
        body: "Share notices, syllabus and sample papers. A login area for enrolled students can be added as a custom feature.",
      },
      {
        title: "Online payment of fees",
        body: "Accept first instalments by UPI or card with Razorpay, if you want to take admissions online.",
      },
    ],
    pages: [
      "Home",
      "Courses",
      "Batch Schedule",
      "Fee Details",
      "Faculty",
      "Results",
      "Demo Class Booking",
      "Study Material",
      "Gallery",
      "Contact",
    ],
    relatedServices: ["business-website-development", "landing-page-development", "seo-brand-boost"],
    priceKey: "business-website",
    faqs: [
      {
        question: "How can a coaching institute get more admissions online?",
        answer:
          "A coaching institute gets more online enquiries when batch details are clear and contacting you is easy. Add fees, timings, faculty and a demo class form. Set up your Google Business Profile and keep it accurate. For a new batch, a separate landing page with ads can help. I cannot promise a number of admissions.",
      },
      {
        question: "Can I list new batches and fees without a developer?",
        answer:
          "Yes, you can add and edit batches, fees and timings yourself. The admin panel is a simple form, so anyone in your office can use it. When the new session starts, you change the dates and the website is updated straight away.",
      },
      {
        question: "Do you build a student login for tests and material?",
        answer:
          "Yes, a student login with study material and test results can be built as a custom web application. It costs more than a normal website, so I suggest launching the main website first. Then add the login area once you know exactly which features your students will use.",
      },
    ],
  },
  {
    slug: "retail-and-shops",
    name: "Retail & Shops",
    metaTitle: "Online Store for Shops & Retailers in Kanpur & Delhi",
    metaDescription:
      "Online store for shops and retailers: product pages, cart, UPI payment with Razorpay, stock and order management. Built by a Kanpur ecommerce developer.",
    h1: "Ecommerce Website Development for Retail Shops",
    intro:
      "Your shop may be busy on the market road, but many customers now look online first. An online store lets them see your products, pay by UPI and get delivery, even when your shop is closed. I build simple, reliable online stores for shopkeepers and small brands in Kanpur, Delhi and other cities.",
    problems: [
      {
        title: "Customers only know you from the lane",
        body: "A great shop that nobody outside the area knows about loses sales to online sellers who are easy to find.",
      },
      {
        title: "Marketplaces keep your customer",
        body: "On Amazon or Flipkart, the customer belongs to the platform. Your own store lets you keep names, repeat orders and your brand.",
      },
      {
        title: "Stock and orders get messy",
        body: "Shop sales, phone orders and online orders in separate notebooks lead to mistakes and sold-out items being promised.",
      },
    ],
    features: [
      {
        title: "Product pages with photos",
        body: "Clear product pages with photos, sizes, prices and descriptions. I add up to 50 products for you at the start.",
      },
      {
        title: "Cart and UPI checkout",
        body: "Customers add items to a cart and pay by UPI, cards or net banking through Razorpay, or choose cash on delivery.",
      },
      {
        title: "Order and stock management",
        body: "See new orders, mark them packed or shipped, and update stock from your phone or computer.",
      },
      {
        title: "Shipping and delivery setup",
        body: "Set delivery charges by area, and connect courier partners so tracking details reach your customers.",
      },
      {
        title: "GST invoice and order messages",
        body: "Orders can produce a bill with your GST details. Customers get order updates by email or WhatsApp.",
      },
      {
        title: "Offers, coupons and categories",
        body: "Festival sales, discount codes and neat categories, all changed by you without calling a developer.",
      },
    ],
    pages: [
      "Home",
      "Shop / All Products",
      "Category Pages",
      "Product Detail",
      "Cart & Checkout",
      "Track Order",
      "Shipping & Returns",
      "About the Shop",
      "Contact & Store Location",
    ],
    relatedServices: ["ecommerce-website-development", "website-maintenance", "seo-brand-boost"],
    priceKey: "ecommerce-website",
    faqs: [
      {
        question: "How much does an online store for my shop cost?",
        answer:
          "An online store usually costs between the lower and upper range of my Ecommerce Website plan, shown on the pricing page. The price depends on the number of products, custom features and how many payment and shipping options you need. After a free call, I give a fixed quote in writing.",
      },
      {
        question: "Can I take UPI payments on my website?",
        answer:
          "Yes, I connect Razorpay so customers can pay by UPI, cards and net banking. Money goes to your own business bank account. You will need to complete Razorpay verification with your documents. I guide you through the steps, so the setup does not get stuck.",
      },
      {
        question: "Should I sell on Amazon or build my own store?",
        answer:
          "Many shops do both, and it depends on your goal. Marketplaces bring ready buyers but charge fees and own the customer relationship. Your own store builds your brand and repeat customers. A good start is your own store for known customers, then a marketplace later for reach.",
      },
    ],
  },
  {
    slug: "hotels-and-travel",
    name: "Hotels & Travel",
    metaTitle: "Website for Hotels & Travel Agencies in Kanpur & Delhi",
    metaDescription:
      "Website for hotels, guest houses and travel agents: room pages, booking enquiry, tour packages, photo gallery and maps. Built by a Kanpur freelance developer.",
    h1: "Website Development for Hotels & Travel Agencies",
    intro:
      "Travellers choose a hotel or trip by looking at photos, rooms and reviews on their phone. A good website lets them see your rooms or packages and ask you directly, without paying a big commission to a booking portal. I build hotel, guest house and travel agency websites that are clear and easy to book from.",
    problems: [
      {
        title: "Booking portals take commission",
        body: "Online travel portals charge on every booking. Direct bookings through your own website keep more money with you.",
      },
      {
        title: "Photos and rooms are not shown well",
        body: "Guests decide in seconds. Dark or few photos and unclear room details lose bookings.",
      },
      {
        title: "Travel packages are scattered",
        body: "Itineraries on WhatsApp and posters are hard to share and update. Customers cannot easily compare plans.",
      },
    ],
    features: [
      {
        title: "Room and tariff pages",
        body: "Each room type has photos, facilities, capacity and rates, so guests know exactly what they will get.",
      },
      {
        title: "Booking enquiry form",
        body: "Guests choose dates and number of people. You get the request instantly and confirm by call or WhatsApp.",
      },
      {
        title: "Tour package pages",
        body: "Itinerary, inclusions, price and photos for each package. Travel agents can add new trips and seasonal offers.",
      },
      {
        title: "Photo and video gallery",
        body: "Fast, sharp photos of rooms, food, lobby and surroundings. Guests trust what they can clearly see.",
      },
      {
        title: "Maps, nearby places and directions",
        body: "Show how to reach you from the station, airport or highway, plus nearby attractions and hospitals.",
      },
      {
        title: "Online advance payment",
        body: "Take an advance through Razorpay by UPI or card, if you want booking confirmed online. It is optional.",
      },
    ],
    pages: [
      "Home",
      "Rooms",
      "Tariff",
      "Book / Enquire",
      "Tour Packages",
      "Facilities & Dining",
      "Gallery",
      "Events & Weddings",
      "Location & How to Reach",
      "Contact",
    ],
    relatedServices: ["business-website-development", "web-application-development", "seo-brand-boost"],
    priceKey: "business-website",
    faqs: [
      {
        question: "Can guests book rooms directly on my hotel website?",
        answer:
          "Yes, guests can send a booking request with dates and room type, and you confirm it. Most small hotels start this way. If you want live room availability and online payment, that is a bigger custom feature, so we first look at how many rooms you manage and how you handle bookings today.",
      },
      {
        question: "Do you make websites for travel agencies with tour packages?",
        answer:
          "Yes, I build travel agency websites with a page for each package, including itinerary, price and photos. Visitors can send an enquiry for a package in one tap. You can add seasonal trips and festival offers from the admin panel without waiting for a developer.",
      },
      {
        question: "Will my website help me get found on Google Maps?",
        answer:
          "It helps, but Google Business Profile does most of the map work. I help you set up your listing with correct address, photos and phone number, and link it with your website. Local search takes time, and no one can promise a particular position on Google.",
      },
    ],
  },
  {
    slug: "professional-services",
    name: "Professional Services",
    metaTitle: "Website for Lawyers, CAs, Architects & Consultants",
    metaDescription:
      "Website for lawyers, chartered accountants, architects and consultants: practice areas, profile, consultation booking and articles. Built by a Kanpur developer.",
    h1: "Website Development for Lawyers, CAs, Architects & Consultants",
    intro:
      "Clients choose a lawyer, accountant, architect or consultant based on trust. They look you up online before they call. A calm, clear website with your profile, services and a simple way to book a consultation shows that you are credible. I build these sites for individual professionals and small practices.",
    problems: [
      {
        title: "Referrals are not enough",
        body: "Word of mouth is strong, but referred clients still search your name. A weak or missing website can lose them.",
      },
      {
        title: "Services are hard for clients to understand",
        body: "Clients do not know the difference between your practice areas. Plain pages in simple words help them decide.",
      },
      {
        title: "Your time is limited",
        body: "Answering the same first questions on every call wastes hours. A good website answers them before the call.",
      },
    ],
    features: [
      {
        title: "Profile and credentials page",
        body: "Your education, experience, memberships and areas of work, written plainly, so a new client knows who they are meeting.",
      },
      {
        title: "Practice area or service pages",
        body: "One page per service, such as GST, tax filing, property law, building design or business advice, in simple words.",
      },
      {
        title: "Consultation request form",
        body: "Clients send a short summary and preferred time. You review and reply, so your time is protected.",
      },
      {
        title: "Articles and updates",
        body: "Write short notes on rule changes, due dates or common questions. This builds trust and helps people find you on Google.",
      },
      {
        title: "Portfolio or case summaries",
        body: "Architects and consultants can show finished work with photos. Lawyers and CAs can add general service summaries, without naming clients.",
      },
      {
        title: "Confidential contact handling",
        body: "Enquiries go to a protected inbox over https. I add a clear note that sending a form does not create a professional relationship.",
      },
    ],
    pages: [
      "Home",
      "About / Profile",
      "Practice Areas / Services",
      "Service Detail",
      "Portfolio or Experience",
      "Articles",
      "Book a Consultation",
      "FAQs",
      "Contact & Office Map",
    ],
    relatedServices: ["business-website-development", "landing-page-development", "seo-brand-boost"],
    priceKey: "starter-website",
    faqs: [
      {
        question: "Does a lawyer or CA really need a website?",
        answer:
          "Yes, most clients check a professional online before calling, even when a friend recommended them. A simple website shows your qualifications, services and contact details in one place. Please check your own professional body rules on advertising, since they may limit what you can say. I build the site within the content you approve.",
      },
      {
        question: "Can I write about my cases and clients?",
        answer:
          "Do not share names or private details without clear permission. Lawyers and CAs should follow their council rules on confidentiality and advertising. A safer approach is general articles and service summaries. Architects can usually show finished projects with the owner agreement. I publish only content you approve.",
      },
      {
        question: "How much does a website for a professional cost?",
        answer:
          "A profile website for one professional usually fits the Starter Website plan, with up to 5 pages. A growing practice with many services and articles fits the Business Website plan. I give a fixed written quote after a free call, once I know how many pages and features you need.",
      },
    ],
  },
  {
    slug: "logistics-and-transport",
    name: "Logistics & Transport",
    metaTitle: "Website for Logistics & Transport Companies India",
    metaDescription:
      "Website for logistics, transport and courier businesses: service pages, quote form, shipment tracking, fleet details and branch list. Built by a Kanpur developer.",
    h1: "Website Development for Logistics & Transport Businesses",
    intro:
      "Businesses looking for a transporter want to know routes, vehicles, rates and whether you are reliable. Most of them start the search on a phone and then call. I build clear websites for transporters, packers and movers, couriers and fleet owners, with quote forms and tracking, so new customers can reach you quickly.",
    problems: [
      {
        title: "Customers keep calling to ask where the goods are",
        body: "Without tracking, your office answers the same status calls all day, which takes time from real work.",
      },
      {
        title: "Services and routes are unclear",
        body: "Buyers do not know which cities you cover or what vehicle sizes you have, so they pick the one who explains clearly.",
      },
      {
        title: "Quotes take too long",
        body: "If every rate needs a long call, slow replies lose the booking to a faster competitor.",
      },
    ],
    features: [
      {
        title: "Get a quote form",
        body: "Customers enter pickup, drop, load type and weight. You get a clean request instead of a confusing phone call.",
      },
      {
        title: "Shipment tracking page",
        body: "Customers enter a LR or consignment number and see the status you update. It cuts down on status calls.",
      },
      {
        title: "Service and fleet pages",
        body: "List full truck load, part load, packers and movers or courier, with vehicle types and capacity.",
      },
      {
        title: "Routes and branch locations",
        body: "Show cities you serve and branch addresses with phone numbers and a map for each.",
      },
      {
        title: "Business account and bulk enquiry",
        body: "A separate form for regular business customers who ship every week, so they get a proper call-back.",
      },
      {
        title: "Admin dashboard for bookings",
        body: "A custom option to see bookings, assign vehicles and update shipment status in one place.",
      },
    ],
    pages: [
      "Home",
      "About",
      "Services",
      "Fleet",
      "Routes & Coverage",
      "Get a Quote",
      "Track Shipment",
      "Branches",
      "Contact",
    ],
    relatedServices: ["web-application-development", "custom-software-solutions", "business-website-development"],
    priceKey: "business-website",
    faqs: [
      {
        question: "Can customers track their shipment on my website?",
        answer:
          "Yes, I can add a tracking page where customers enter their LR or consignment number. Your team updates the status from an admin panel, or it can be connected to your existing software if it allows. This cuts down repeated status calls and makes your service look organised.",
      },
      {
        question: "What should a transport company website show?",
        answer:
          "A transport website should show your services, routes, vehicle types, branch addresses and a quick quote form. Add real photos of your fleet and office, and a phone and WhatsApp number on every page. Customers want to know you are real and reachable before they trust you with goods.",
      },
      {
        question: "Can you build software to manage bookings and vehicles?",
        answer:
          "Yes, I can build a custom web application for bookings, vehicle assignment, drivers and billing. It costs more than a normal website, so I suggest starting with the website and quote form first. We add the management software after we understand how your team works today.",
      },
    ],
  },
];
