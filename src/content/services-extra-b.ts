// Extra service pages (batch B): Android, iOS, cross-platform apps, CRM, ERP and hosting.
import type { ServiceMeta, ServiceDetail } from "./types";

export const extraServicesB: ServiceMeta[] = [
  {
    slug: "android-app-development",
    name: "Android App Development",
    shortName: "Android Apps",
    summary: "Custom Android apps for your business, with a backend, an admin panel and help to publish on the Play Store.",
    keywords: ["android app development kanpur", "android app developer kanpur", "custom android app for business"],
    group: "app",
    priceKey: "android-app",
  },
  {
    slug: "ios-app-development",
    name: "iOS App Development",
    shortName: "iPhone Apps",
    summary: "iPhone and iPad apps built for your customers, with a backend, an admin panel and help to publish on the App Store.",
    keywords: ["ios app development kanpur", "iphone app developer india", "ios app for business"],
    group: "app",
    priceKey: "ios-app",
  },
  {
    slug: "cross-platform-app-development",
    name: "Cross-Platform App Development",
    shortName: "Android + iOS Apps",
    summary: "One app that runs on both Android and iPhone, built once with React Native so you pay for one project, not two.",
    keywords: ["cross platform app development kanpur", "react native app developer india", "android and ios app one codebase"],
    group: "app",
    priceKey: "cross-platform-app",
  },
  {
    slug: "crm-development",
    name: "CRM Development",
    shortName: "CRM",
    summary: "A custom CRM that keeps every lead, customer and follow-up in one place, so your team stops losing enquiries in WhatsApp chats.",
    keywords: ["crm development kanpur", "custom crm software india", "lead management software for business"],
    group: "software",
    priceKey: "crm",
  },
  {
    slug: "erp-development",
    name: "ERP Development",
    shortName: "ERP",
    summary: "Custom ERP software that joins stock, billing, accounts and staff work in one system, built around how your business really runs.",
    keywords: ["erp development kanpur", "custom erp software india", "stock and billing software for traders"],
    group: "software",
    priceKey: "erp",
  },
  {
    slug: "website-hosting",
    name: "Website Hosting and Domain",
    shortName: "Hosting",
    summary: "Fast, secure hosting with free SSL, domain registration help and business email, set up the same day and renewed once a year.",
    keywords: ["website hosting kanpur", "domain and hosting for business india", "business email setup"],
    group: "growth",
    priceKey: "hosting",
  },
];

export const extraServiceDetailsB: Record<string, ServiceDetail> = {
  "android-app-development": {
    metaTitle: "Android App Development in Kanpur | Custom Apps",
    metaDescription:
      "Android app developer in Kanpur for businesses. Delivery, booking, school and shop apps with admin panel and Play Store help. Fixed-price quote, free first call.",
    h1: "Android App Development in Kanpur",
    heroCopy:
      "Most of your customers already carry an Android phone. I build apps for them: simple to use, light on data, and easy for you to manage. You talk directly to the developer, get a fixed-price quote, and a free first call.",
    bodyCopy:
      "A good Android app solves one clear job. It might take orders, book appointments, show a student's fees and results, or track your delivery boys. I start by writing that job down in plain words, then design the screens, build the app, and create an admin panel so you can manage everything from your own phone or laptop. Many people in India use budget phones and slow 4G, so I keep apps small and quick. Hindi and English screens are both possible.",
    keyPoints: [
      "Built for budget phones and slow 4G networks",
      "Admin panel so you control data, prices and users",
      "UPI and card payments through Razorpay",
      "Push notifications for offers and reminders",
      "Hindi and English screens if your customers need both",
      "Play Store publishing help and one month of free fixes",
    ],
    cta: "Tell me your app idea on a free call.",
    relatedServices: ["cross-platform-app-development", "ios-app-development", "app-development", "custom-software-solutions"],
    features: [
      {
        title: "Real examples I can build",
        body: "A school fee and attendance app for parents, a delivery app with live order status, a clinic booking app, or a field-sales app that works with weak signal.",
      },
      {
        title: "Backend and admin panel included",
        body: "An app is only half the work. The server and admin panel are built with it, so you can add products, see orders and message users without calling me.",
      },
      {
        title: "Works when the network is bad",
        body: "Important screens can be saved on the phone, so a shopkeeper or driver can keep working in a basement or on a highway and sync later.",
      },
      {
        title: "Publishing done with you",
        body: "I help you create your Play Store developer account, prepare screenshots and descriptions, and handle review feedback. The account stays in your name.",
      },
    ],
    faqs: [
      {
        question: "How much does an Android app cost in Kanpur?",
        answer:
          "A business Android app usually costs between ₹60,000 and ₹2,00,000. The price depends on the number of screens, login, payments, maps and the admin panel. After a free first call, I give a fixed-price quote in writing, so there are no surprise charges later.",
      },
      {
        question: "How long does it take to build an Android app?",
        answer:
          "Most Android apps take 5 to 10 weeks from the first call to launch. A simple app with a few screens is on the faster side. Payments, maps, chat or complex reports add time. Quick replies from you on designs and content are the best way to stay on schedule.",
      },
      {
        question: "Do I need a Play Store account, and who owns the app?",
        answer:
          "Yes, you need a Google Play developer account, and it should be in your own name or your business name. Google charges a small one-time fee for it. I guide you through the steps. You own the app, the data and the account, not me.",
      },
      {
        question: "Should I build an Android app or a website first?",
        answer:
          "Build a website first if people mainly need to find you and contact you. Build an app if customers will use it often, such as ordering, booking, or tracking. If you are unsure, I will tell you honestly on the first call, even if a website is enough.",
      },
    ],
    whoIsItFor: [
      "Shop owners and restaurants who want their own ordering or delivery app instead of paying commission",
      "Schools, colleges and coaching centres that want parents to see fees, attendance and notices",
      "Clinics and labs that want online booking and report sharing",
      "Traders and sales teams who need a phone app to take orders in the field",
    ],
    youGet: [
      "A written plan of screens and features before any coding starts",
      "App design that you approve on your own phone",
      "The finished Android app with a backend and admin panel",
      "Play Store account setup help, screenshots and listing text",
      "Source code and logins handed over to you",
      "One month of free fixes after launch",
    ],
    timeline: "Most Android apps take 5 to 10 weeks, depending on the number of screens and features.",
    techUsed: ["Kotlin", "React Native", "Node.js", "Firebase", "PostgreSQL", "Razorpay"],
  },

  "ios-app-development": {
    metaTitle: "iOS App Development in Kanpur | iPhone App Developer",
    metaDescription:
      "iPhone app development for Kanpur and Delhi businesses. Clean iOS apps with admin panel and App Store publishing help. Free first call and a fixed-price quote.",
    h1: "iOS App Development for Your Business",
    heroCopy:
      "If your customers use iPhones, they expect a smooth, polished app. I design and build iOS apps for businesses in Kanpur, Delhi and other cities, mostly online. You get a clear plan, a fixed price and one developer to talk to.",
    bodyCopy:
      "iPhone users are fewer in number across India, but many of them are high-value customers: clinics, premium retail, finance, coaching for working professionals and services. An iOS app makes sense when your buyers are on iPhones, or when you want a premium feel. I build with Swift when the app needs full iPhone features, and I will suggest a cross-platform app if you also need Android. Apple reviews every app, so I prepare it carefully to avoid delays and rejections.",
    keyPoints: [
      "Native iPhone feel, built with Swift when needed",
      "Face ID, notifications, maps and camera features",
      "Backend and admin panel built together with the app",
      "Prepared to pass Apple's app review the first time",
      "App Store publishing help in your own account",
      "Honest advice if cross-platform is the cheaper choice",
    ],
    cta: "Ask me if an iPhone app is right for you.",
    relatedServices: ["cross-platform-app-development", "android-app-development", "app-development", "custom-software-solutions"],
    features: [
      {
        title: "Built for iPhone, not copied from Android",
        body: "Screens, gestures and buttons follow what iPhone users already know, so people learn your app in seconds and do not feel lost.",
      },
      {
        title: "Review-ready for the App Store",
        body: "Apple checks privacy, login and payments closely. I prepare policy pages, test accounts and screenshots so the review goes smoothly.",
      },
      {
        title: "Good fit for service businesses",
        body: "Appointment booking, member cards, order tracking, secure document upload and subscription plans all work well on iPhone.",
      },
      {
        title: "A simple admin panel for you",
        body: "You manage users, content and orders from a web dashboard on any laptop. You do not need an iPhone or a Mac to run your business.",
      },
    ],
    faqs: [
      {
        question: "How much does an iOS app cost?",
        answer:
          "An iOS app usually costs between ₹80,000 and ₹2,50,000. The range depends on features like login, payments, maps, chat and the admin panel. I give a fixed-price quote after a free first call, so you know the full cost before work starts.",
      },
      {
        question: "Do I have to pay Apple to publish my app?",
        answer:
          "Yes, Apple charges a yearly fee for a developer account, and you pay it directly to Apple. I help you set up the account in your name and handle the publishing steps. The current fee is shown on Apple's website, since it can change.",
      },
      {
        question: "Can I get an Android app and an iPhone app together?",
        answer:
          "Yes, and a single cross-platform app is often cheaper than building two separate apps. React Native lets one codebase run on both phones. If your app needs special iPhone-only features, I will tell you honestly when separate native apps are the better choice.",
      },
      {
        question: "Do I need a Mac or an iPhone to manage the app?",
        answer:
          "No, you do not need either to run your app day to day. You manage everything through a web admin panel on any laptop or phone. A Mac is needed only for building and uploading the app, and I take care of that for you.",
      },
    ],
    whoIsItFor: [
      "Clinics, salons and service providers whose clients mostly use iPhones",
      "Premium retail, jewellery and lifestyle brands that want a polished app",
      "Finance, consulting and coaching businesses serving working professionals",
      "Startups that already have Android and now want an iPhone version",
    ],
    youGet: [
      "A clear list of screens and features approved before building",
      "Design that follows iPhone habits and looks neat on all screen sizes",
      "The finished iOS app with backend and admin panel",
      "App Store account setup help and listing preparation",
      "Test build on your phone before launch through TestFlight",
      "One month of free fixes after launch",
    ],
    timeline: "Most iOS apps take 6 to 12 weeks, including time for Apple's review.",
    techUsed: ["Swift", "React Native", "Node.js", "Firebase", "PostgreSQL", "Razorpay"],
  },

  "cross-platform-app-development": {
    metaTitle: "Cross-Platform App Development in Kanpur | Android + iOS",
    metaDescription:
      "One app for Android and iPhone using React Native. Cross-platform app development in Kanpur with admin panel, store publishing help and a fixed-price quote.",
    h1: "One App for Android and iPhone",
    heroCopy:
      "You do not need to pay for two separate apps. With React Native, I build one app that runs on both Android and iPhone. That usually means lower cost, faster launch and one set of fixes to maintain.",
    bodyCopy:
      "Cross-platform means the app is written once and works on both phone types. For most business apps, such as ordering, bookings, learning, field work and member apps, customers cannot tell the difference. The saving is real: one design, one codebase and one testing round. I will be honest about the limits too. Heavy games, advanced camera tools or very special phone features may need separate native apps. On the first call, I check your idea and tell you which route fits.",
    keyPoints: [
      "One codebase for Android and iPhone",
      "Usually cheaper than two separate apps",
      "Same features and look on both phones",
      "Updates reach both stores together",
      "Backend and admin panel shared by both apps",
      "Play Store and App Store publishing help",
    ],
    cta: "Get a quote for one app on both phones.",
    relatedServices: ["android-app-development", "ios-app-development", "app-development", "web-application-development"],
    features: [
      {
        title: "Pay once, reach everyone",
        body: "You do not have to guess which phone your customers use. Android and iPhone users both get the app from the same project.",
      },
      {
        title: "One admin panel for both",
        body: "Orders, users and content from both apps arrive in one dashboard. You never check two places or reconcile two lists.",
      },
      {
        title: "Faster changes later",
        body: "When you add a coupon feature or change a screen, I build it once. Both Android and iPhone get the update together.",
      },
      {
        title: "Honest about the trade-offs",
        body: "If your idea truly needs separate native apps, I say so before you spend money, and I explain why in plain words.",
      },
    ],
    faqs: [
      {
        question: "What is a cross-platform app?",
        answer:
          "A cross-platform app is one app, built once, that runs on both Android and iPhone. I use React Native for this. Customers get a normal app from the Play Store or App Store. You save money because design, coding and testing are done together instead of twice.",
      },
      {
        question: "Is a cross-platform app slower or lower quality?",
        answer:
          "For most business apps, no. Ordering, booking, learning, tracking and member apps run smoothly with React Native. Very heavy games or special phone features can need separate native code. I check your idea on the first call and tell you honestly if cross-platform is not the right choice.",
      },
      {
        question: "How much does an Android and iOS app cost together?",
        answer:
          "A single app for both phones usually costs between ₹90,000 and ₹3,00,000. That is often lower than paying for two separate apps. The final price depends on screens, payments, maps and the admin panel, and I give you a fixed quote before starting.",
      },
      {
        question: "Which is better for a startup, native or cross-platform?",
        answer:
          "Cross-platform is usually better for a startup, because it gets both phones in front of customers sooner and costs less. You can test your idea first and spend more later if it grows. Native makes sense when the app depends on advanced phone hardware.",
      },
    ],
    whoIsItFor: [
      "Startups that want to test an idea on both phone types without a big budget",
      "Businesses with customers on mixed Android and iPhone devices",
      "Coaching institutes and schools sharing one app with students and parents",
      "Delivery, booking and membership businesses that want one app and one dashboard",
    ],
    youGet: [
      "One app that installs on both Android and iPhone",
      "A web admin panel to manage users, content and orders",
      "Login, notifications and UPI payments where your plan needs them",
      "Help to publish on the Play Store and the App Store",
      "Full source code and account access handed over to you",
      "One month of free fixes after launch",
    ],
    timeline: "Most cross-platform apps take 6 to 12 weeks, depending on features and review time.",
    techUsed: ["React Native", "Node.js", "Express", "Firebase", "PostgreSQL", "Razorpay"],
  },

  "crm-development": {
    metaTitle: "CRM Development in Kanpur | Custom Lead Management",
    metaDescription:
      "Custom CRM development in Kanpur for real estate, schools, clinics and sales teams. Track leads, follow-ups and WhatsApp in one place. Free first call.",
    h1: "Custom CRM Software for Your Team",
    heroCopy:
      "Leads get lost in WhatsApp chats, notebooks and Excel sheets. A custom CRM puts every enquiry, call and follow-up in one place, so your team knows who to call today and nothing slips away.",
    bodyCopy:
      "CRM means customer relationship management. In plain words, it is a system that remembers every customer and tells your team what to do next. Ready-made tools like this exist, but they often carry features you never use, or miss the steps your business needs. I build a CRM around your real process: how a lead arrives, who handles it, when to follow up and what counts as a closed deal. Your team learns it quickly because it matches how they already work.",
    keyPoints: [
      "Every lead and customer in one searchable place",
      "Follow-up reminders so no enquiry is forgotten",
      "Roles for owner, manager and sales staff",
      "WhatsApp and email linked to each customer record",
      "Reports on leads, sources and who closes the most",
      "Import of your old Excel sheets",
    ],
    cta: "Share how you track leads today. I will suggest a better way.",
    relatedServices: ["custom-software-solutions", "erp-development", "ai-automation", "web-application-development"],
    features: [
      {
        title: "Example: lead CRM for real estate",
        body: "Enquiries from Facebook ads, 99acres or walk-ins land in one list. Each lead shows budget, site visits, notes and the next call date.",
      },
      {
        title: "Example: admissions CRM for a college or coaching",
        body: "Track each student enquiry from first call to fee payment. Send reminders for counselling visits and see which course gets more interest.",
      },
      {
        title: "Know who is doing what",
        body: "The owner can see which staff member called whom, which leads are stuck and which source brings serious buyers. No more asking for updates.",
      },
      {
        title: "Grows with you",
        body: "Start with leads and follow-ups. Later, add quotations, invoices, a customer portal or a link to your website enquiry form.",
      },
    ],
    faqs: [
      {
        question: "What does a CRM do for a small business?",
        answer:
          "A CRM stores every lead and customer in one place and reminds your team when to follow up. It stops enquiries getting lost in chats and notebooks. You can also see which source brings real buyers, which helps you spend your advertising money better.",
      },
      {
        question: "How much does a custom CRM cost in India?",
        answer:
          "A custom CRM usually costs between ₹60,000 and ₹3,00,000. A simple lead tracker sits at the lower end. Many user roles, reports, WhatsApp links and automation push the price up. I give a fixed-price quote after understanding your sales process.",
      },
      {
        question: "Should I buy a ready-made CRM or build a custom one?",
        answer:
          "A ready-made CRM is fine if your process is simple and a monthly fee suits you. Build custom if your steps are unusual, you want to own your data, or you are paying for many features you do not use. I will say honestly which fits.",
      },
      {
        question: "Can you move my Excel data into the CRM?",
        answer:
          "Yes, I can import your existing Excel or Google Sheets data into the CRM. I clean duplicates and fix common problems like missing phone numbers. Please send a sample sheet on the first call, and I will tell you how clean the import will be.",
      },
    ],
    whoIsItFor: [
      "Real estate agents and builders handling many leads and site visits",
      "Schools, colleges and coaching centres managing admission enquiries",
      "Clinics and hospitals tracking patient follow-ups and appointments",
      "Sales teams in trading, insurance, finance or services who work from phones",
    ],
    youGet: [
      "A short study of how your team handles leads today",
      "A CRM designed around your steps, not a generic template",
      "Lead and customer records with notes and history",
      "Follow-up reminders, team roles and simple reports",
      "WhatsApp or email links and Excel import",
      "Training for your team and a written guide",
    ],
    timeline: "Most CRM projects take 4 to 10 weeks, depending on how many steps and reports you need.",
    techUsed: ["Next.js", "React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
  },

  "erp-development": {
    metaTitle: "ERP Development in Kanpur | Stock, Billing & Accounts",
    metaDescription:
      "Custom ERP software in Kanpur for traders, manufacturers and distributors. Stock, GST billing, accounts and reports in one system. Free first call, fixed quote.",
    h1: "Custom ERP Software for Traders and Manufacturers",
    heroCopy:
      "If your stock is in one register, billing in another software and accounts in Excel, you spend time matching numbers. A custom ERP brings them into one system, so you see the whole business on one screen.",
    bodyCopy:
      "ERP means enterprise resource planning. Simply put, it is one system for stock, billing, purchases, accounts, staff and reports. It suits Kanpur's traders, manufacturers and distributors, who often run many items, parties and GST bills. I do not start with a big package. I begin with the one area that hurts most, usually stock and billing, and add modules step by step. That keeps the cost sensible and your staff comfortable. Your old data moves in from Excel, so you do not start from zero.",
    keyPoints: [
      "Stock, billing, purchase and accounts linked together",
      "GST invoices and party-wise ledgers",
      "Modules added step by step, only what you need",
      "Role-based access so staff see only their work",
      "Daily owner reports on phone and laptop",
      "Old Excel data moved in for you",
    ],
    cta: "Describe your daily work. I will map it to a system.",
    relatedServices: ["custom-software-solutions", "crm-development", "web-application-development", "ai-automation"],
    features: [
      {
        title: "Example: stock and billing for a trader",
        body: "Add purchases, issue GST bills, and watch stock drop as items are sold. Low-stock alerts and party-wise pending payments show on one dashboard.",
      },
      {
        title: "Example: production tracking for a small factory",
        body: "Record raw material in, production batches and finished goods out. The owner sees wastage and stock value without asking the store manager.",
      },
      {
        title: "Phase by phase, not all at once",
        body: "Go live with billing and stock first. Add accounts, HR, payroll or a dealer portal later, when your team is comfortable.",
      },
      {
        title: "Safe and controlled",
        body: "Each user has a login and a role. Edits are recorded, so you can see who changed a rate or deleted an invoice, and when.",
      },
    ],
    faqs: [
      {
        question: "What is an ERP and does my business need one?",
        answer:
          "An ERP is one software system that joins stock, billing, accounts and staff work. You likely need one if you use several registers or Excel sheets and spend time matching them, or if errors in stock and payments keep repeating. A small shop may only need simple billing software.",
      },
      {
        question: "How much does custom ERP software cost?",
        answer:
          "Custom ERP usually costs between ₹2,00,000 and ₹10,00,000. A stock and billing system for one trader sits near the lower end. Many modules, branches or manufacturing steps raise the cost. I split the work into phases so you can spread the spend.",
      },
      {
        question: "How long does it take to build an ERP?",
        answer:
          "Most ERP projects take 12 to 24 weeks. I usually release the first useful module, like stock and billing, much earlier so your team can start using it. Later modules follow in stages. The biggest delays come from slow decisions and unclear existing data.",
      },
      {
        question: "Will my old Excel data and bills be moved into the ERP?",
        answer:
          "Yes, I move your items, parties and opening stock from Excel into the new system. Clean sheets move easily, while messy ones need some tidying first. We check the numbers together before going live, so your opening balance matches your books.",
      },
    ],
    whoIsItFor: [
      "Traders and distributors who manage many items, parties and GST bills",
      "Small manufacturers who want to track raw material, production and dispatch",
      "Businesses with several branches or godowns who need one stock view",
      "Owners tired of depending on one staff member who understands the Excel sheets",
    ],
    youGet: [
      "A written study of your daily work and what to build first",
      "Screens designed with your staff, in simple language",
      "Modules for stock, billing, accounts, HR and more, as needed",
      "Role-based logins and owner reports",
      "Data moved in from your Excel sheets and checked with you",
      "Staff training and support after launch",
    ],
    timeline: "Most ERP projects take 12 to 24 weeks, with the first working module delivered much earlier.",
    techUsed: ["Next.js", "React", "Node.js", "Express", "PostgreSQL", "Tailwind CSS"],
  },

  "website-hosting": {
    metaTitle: "Website Hosting in Kanpur | Domain, SSL & Email",
    metaDescription:
      "Fast website hosting in Kanpur with free SSL, domain registration help and business email. Same-day setup, simple yearly plan. Ask for a free first call.",
    h1: "Website Hosting and Domain Setup",
    heroCopy:
      "Hosting is the place where your website lives. A slow or unsafe host loses visitors quietly. I set up fast hosting, your domain, free SSL and business email in one go, usually the same day, so you can stop worrying.",
    bodyCopy:
      "Many small businesses buy a domain from one company, hosting from another, and then forget the renewal date. One day the website goes down. I manage this properly. I help you register the domain in your own name, set up fast hosting, switch on the https padlock (SSL, which keeps visits secure), and create email like name@yourbusiness.com. You get a simple yearly plan with a renewal reminder. If your site is currently slow or has been hacked, I can also move it.",
    keyPoints: [
      "Fast hosting suited to Indian visitors on phones",
      "Free SSL, so your site shows the https padlock",
      "Domain registered in your name, not mine",
      "Business email like info@yourbusiness.com",
      "Renewal reminders before anything expires",
      "Move from your old host without losing the website",
    ],
    cta: "Ask me to check your hosting and domain.",
    relatedServices: ["website-maintenance", "business-website-development", "website-redesign", "seo-brand-boost"],
    features: [
      {
        title: "Your domain, in your name",
        body: "I guide you to register the domain with your own details and login. If we ever stop working together, nobody can hold your business name hostage.",
      },
      {
        title: "Business email that looks serious",
        body: "Emails from info@yourbusiness.com build trust far more than a free Gmail address, and they are less likely to land in spam.",
      },
      {
        title: "Backups and security basics",
        body: "Your site is backed up, protected with SSL and kept on updated software. Pair it with a maintenance plan if you want ongoing care.",
      },
      {
        title: "Safe move from an old host",
        body: "If your current host is slow or unreliable, I copy the site across, test it and switch the address at a quiet time to avoid downtime.",
      },
    ],
    faqs: [
      {
        question: "How much does website hosting cost per year?",
        answer:
          "Hosting with a domain usually costs between ₹3,000 and ₹8,000 per year. The price depends on traffic, storage and how many email accounts you need. It includes fast hosting, free SSL, domain registration help and business email setup, with no hidden monthly charges.",
      },
      {
        question: "What is the difference between a domain and hosting?",
        answer:
          "A domain is your website address, like yourbusiness.com, while hosting is the computer space where the website files are kept. You need both. Think of the domain as your shop's name board and hosting as the shop itself. Both renew yearly.",
      },
      {
        question: "Do I get a free SSL certificate?",
        answer:
          "Yes, free SSL is included with the hosting plan. SSL gives your website the https padlock, which keeps customer details like form entries and payments private. Browsers warn visitors about sites without it, and Google also prefers secure sites, so it is worth having on every page.",
      },
      {
        question: "Can you move my existing website to your hosting?",
        answer:
          "Yes, I can move your existing website without changing how it looks. I copy the files and database, test everything on the new host, and then point your domain across. Most moves are done within a day, with little or no downtime for visitors.",
      },
    ],
    whoIsItFor: [
      "New businesses launching their first website who need a domain and email",
      "Owners whose website is slow, keeps going down or shows a security warning",
      "Businesses that do not know where their domain is registered or who holds the login",
      "Clinics, schools and shops that want professional email on their own name",
    ],
    youGet: [
      "Domain registration help, in your own name",
      "Fast hosting with free SSL set up the same day",
      "Business email accounts on your domain",
      "Website files and settings moved if you already have a site",
      "A list of your logins and renewal dates",
      "Reminder before the yearly renewal",
    ],
    timeline: "Most hosting and domain setups are done the same day. Moving an existing website usually takes 1 to 2 days.",
    techUsed: ["Cloud hosting", "Free SSL (https)", "Business email", "Next.js hosting", "Daily backups", "Google Analytics"],
  },
};
