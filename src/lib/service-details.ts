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
  faqs: { question: string; answer: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "web-development": {
    metaTitle: "Web Development Services in Kanpur | Fast, SEO-Ready Websites",
    metaDescription:
      "Build fast, mobile-friendly, SEO-ready websites with modern web development services in Kanpur. Custom sites designed to convert visitors into leads.",
    h1: "Web Development Services in Kanpur",
    heroCopy:
      "Build a website that does more than look good — build one that brings results. Our web development services in Kanpur focus on speed, SEO structure, mobile usability, and conversion-focused design so your business can attract the right customers and turn visits into inquiries.",
    bodyCopy:
      "We create custom websites using modern frameworks like Next.js to deliver fast loading times, clean user experiences, and search-friendly architecture. Every project is planned with performance, accessibility, and long-term maintainability in mind. Whether you need a business website, landing page, or scalable web application, we build it to support growth from day one.",
    keyPoints: [
      "SEO-friendly website structure",
      "Core Web Vitals optimization",
      "Mobile-first responsive design",
      "CMS setup for easy editing",
      "Contact forms, WhatsApp, and analytics integration",
      "Clean code and scalable architecture",
    ],
    cta: "Start your web development project today.",
    relatedServices: ["app-development", "seo-brand-boost", "custom-software-solutions"],
    features: [
      {
        title: "Built for Core Web Vitals",
        body: "Pages are optimized for load speed and layout stability from the first commit, not patched afterward when Google flags it.",
      },
      {
        title: "SEO architecture from day one",
        body: "Semantic HTML, schema markup, and clean URL structure are part of the build, not a separate add-on service.",
      },
      {
        title: "Content you can edit yourself",
        body: "Where it makes sense, pages are wired to a simple CMS so you can update text and images without calling a developer.",
      },
      {
        title: "Mobile-first by default",
        body: "Every layout is designed and tested for mobile screens first, since most local search traffic in India arrives on a phone.",
      },
    ],
    faqs: [
      {
        question: "Will my website actually rank on Google?",
        answer:
          "Rankings depend on competition and ongoing content, but every site we build starts with the technical SEO foundation — fast load times, proper schema, mobile optimization — that ranking requires. We're upfront if a keyword target is realistic in 3 months versus 12.",
      },
      {
        question: "Can I update the website myself after launch?",
        answer:
          "Yes, for most business sites we set up a simple content management system so you can edit text, images, and basic pages without needing a developer for every small change.",
      },
    ],
  },
  "app-development": {
    metaTitle: "App Development in Kanpur | Android, iOS & Cross-Platform Apps",
    metaDescription:
      "Professional app development services in Kanpur for startups and businesses. Build Android, iOS, and cross-platform apps with modern technology.",
    h1: "App Development Services in Kanpur",
    heroCopy:
      "Turn your idea into a powerful mobile app built for real users and real business goals. Our app development services in Kanpur help startups, founders, and businesses create smooth, secure, and scalable mobile experiences.",
    bodyCopy:
      "We design and develop mobile apps that solve real problems, improve customer experience, and support business operations. From MVPs to full-featured mobile products, we build apps with a focus on performance, usability, and long-term scalability. We can support Android, iOS, and cross-platform development depending on your goals and budget.",
    keyPoints: [
      "Android and iOS app development",
      "Cross-platform app solutions",
      "MVP development for startups",
      "Secure backend and API integration",
      "Clean UI/UX for better engagement",
      "App store launch support",
    ],
    cta: "Let's build your mobile app.",
    relatedServices: ["web-development", "custom-software-solutions", "ai-automation"],
    features: [
      {
        title: "Cross-platform or fully native",
        body: "React Native for faster, budget-friendly builds across both stores, or fully native Swift/Kotlin when performance requirements demand it.",
      },
      {
        title: "Offline-first where it matters",
        body: "Apps used in the field — delivery, field service, inventory — are built to keep working with patchy connectivity and sync when back online.",
      },
      {
        title: "Push notifications & engagement",
        body: "Booking reminders, order updates, and re-engagement notifications are built in, not bolted on after launch.",
      },
      {
        title: "Play Store & App Store submission handled",
        body: "We manage the developer account setup, store listing, and submission process so you're not navigating Apple's review process alone.",
      },
    ],
    faqs: [
      {
        question: "Should I build one app for both Android and iOS, or two separate apps?",
        answer:
          "For most businesses, a single React Native codebase covers both platforms well and costs significantly less to build and maintain. We only recommend fully native development when the app needs deep hardware integration or maximum performance.",
      },
      {
        question: "How long does it take to get an app live on the Play Store?",
        answer:
          "A focused business app — booking, ordering, or a simple internal tool — typically takes 6–10 weeks including store submission. Google Play review is usually a few hours; Apple's App Store review can take a few days.",
      },
    ],
  },
  "custom-software-solutions": {
    metaTitle: "Custom Software Solutions in Kanpur | Tailored Business Software",
    metaDescription:
      "Get custom software solutions in Kanpur for internal tools, automation, dashboards, portals, and business workflows built around your needs.",
    h1: "Custom Software Solutions in Kanpur",
    heroCopy:
      "Your business is unique, so your software should be too. Our custom software solutions are designed to streamline operations, reduce manual work, and give you tools built exactly around your workflow.",
    bodyCopy:
      "We develop custom software for businesses that need more than an off-the-shelf tool. Whether you need a dashboard, CRM, internal portal, workflow automation system, or client management platform, we build software that improves productivity and fits your exact process. Every solution is planned for security, usability, and future scalability.",
    keyPoints: [
      "Business workflow automation",
      "Internal dashboards and admin panels",
      "Client portals and reporting tools",
      "CRM and ERP-style solutions",
      "Secure login and role-based access",
      "Scalable software architecture",
    ],
    cta: "Discuss your custom software needs.",
    relatedServices: ["web-development", "ai-automation", "app-development"],
    features: [
      {
        title: "Built around your existing process",
        body: "We map your current workflow first, including its quirks, instead of forcing your team to adapt to a pre-built system's assumptions.",
      },
      {
        title: "Role-based access control",
        body: "Factory staff, sales, and management each see exactly what they need — nothing more, nothing less.",
      },
      {
        title: "Integrates with what you already use",
        body: "Existing tools like Tally, WhatsApp Business, or Google Sheets are connected where useful rather than replaced wholesale.",
      },
      {
        title: "You own the system outright",
        body: "No recurring per-seat licensing to a third-party platform — the software is built for you and you control it.",
      },
    ],
    faqs: [
      {
        question: "How is this different from buying an off-the-shelf ERP?",
        answer:
          "Off-the-shelf ERPs are built for a generic version of your industry. Custom software is scoped around your actual process, which usually means less staff training, fewer workarounds, and no paying for features you'll never use.",
      },
      {
        question: "What happens if our process changes after launch?",
        answer:
          "Because you own the codebase, changes are a scoped, quoted addition rather than a negotiation with a software vendor's product roadmap.",
      },
    ],
  },
  "ai-automation": {
    metaTitle: "AI Automation & AI Solutions in Kanpur | Smart Business Automation",
    metaDescription:
      "Use AI automation and AI solutions in Kanpur to save time, reduce repetitive work, and improve business efficiency with practical AI systems.",
    h1: "AI Automation & AI Solutions in Kanpur",
    heroCopy:
      "Work smarter with AI automation built for business efficiency. We help companies use AI solutions to save time, reduce repetitive tasks, and improve decision-making across operations, support, sales, and content workflows.",
    bodyCopy:
      "Our AI automation and AI solutions are designed for practical business use, not hype. We build intelligent workflows, chat assistants, content systems, internal helpers, and automation tools that reduce repetitive work and improve speed. Whether you want AI-powered support, document processing, lead handling, or workflow automation, we design systems that add measurable value.",
    keyPoints: [
      "AI workflow automation",
      "Chatbots and assistant systems",
      "Lead qualification and routing",
      "Content and document automation",
      "Internal productivity tools",
      "Custom AI integrations for business use",
    ],
    cta: "Explore AI automation for your business.",
    relatedServices: ["custom-software-solutions", "seo-brand-boost", "web-development"],
    features: [
      {
        title: "Automated inquiry sorting",
        body: "Incoming WhatsApp, email, or web form inquiries are automatically categorized and routed, so nothing sits unread in a shared inbox.",
      },
      {
        title: "Internal knowledge copilots",
        body: "A simple internal chatbot trained on your own documents and SOPs, so staff get answers without interrupting someone senior.",
      },
      {
        title: "Automated reporting",
        body: "Recurring reports — sales summaries, stock alerts, performance digests — generated and delivered automatically instead of assembled by hand.",
      },
      {
        title: "Built on your own data, kept private",
        body: "We use secure, access-controlled setups for any AI system touching your business data — nothing is used to train public models.",
      },
    ],
    faqs: [
      {
        question: "Do I need a large dataset to use AI automation?",
        answer:
          "No. Most of the automation we build starts with a specific repetitive task — sorting inquiries, generating a report — and a small set of existing documents or records is usually enough to start.",
      },
      {
        question: "Is my business data safe if we use AI tools?",
        answer:
          "Yes — we design these systems with access controls and private data handling. Your information isn't used to train any public AI model.",
      },
    ],
  },
  "seo-brand-boost": {
    metaTitle: "SEO & Brand Boost Services in Kanpur | Grow Visibility and Trust",
    metaDescription:
      "Improve your rankings, online visibility, and brand trust with SEO and brand boost services in Kanpur for long-term digital growth.",
    h1: "SEO & Brand Boost Services in Kanpur",
    heroCopy:
      "Get found, get trusted, and get chosen. Our SEO and brand boost services help your business rank better on Google, attract qualified traffic, and build a stronger online presence that supports long-term growth.",
    bodyCopy:
      "We combine technical SEO, on-page optimization, content strategy, and brand positioning to improve both search visibility and trust. This means your website is not only easier to find but also easier for customers to believe in. From keyword planning to site structure, metadata, schema, and content alignment, we focus on practical SEO that supports business goals.",
    keyPoints: [
      "Local SEO for city-based visibility",
      "On-page and technical optimization",
      "Content strategy and blog support",
      "Schema markup and metadata setup",
      "Brand trust and online authority building",
      "SEO reporting and performance tracking",
    ],
    cta: "Grow your visibility with SEO.",
    relatedServices: ["web-development", "graphic-design", "ai-automation"],
    features: [
      {
        title: "Local SEO & Google Business Profile",
        body: "Optimized Google Business Profile setup, citations, and local schema markup so you appear in the map pack for searches near you.",
      },
      {
        title: "Technical SEO audits",
        body: "Site speed, crawlability, broken links, and indexing issues are identified and fixed — the foundation rankings depend on.",
      },
      {
        title: "Keyword-targeted content structure",
        body: "Pages are structured around the actual phrases your customers search, including city-specific terms like 'web developer in Kanpur'.",
      },
      {
        title: "Transparent monthly reporting",
        body: "Clear reporting on rankings, traffic, and what was changed — no vague 'optimization' line items without explanation.",
      },
    ],
    faqs: [
      {
        question: "How long until I see SEO results?",
        answer:
          "Technical fixes can show impact within a few weeks. Competitive keyword rankings typically take 3–6 months of consistent work. We'll give you a realistic timeline based on your specific market and competition.",
      },
      {
        question: "Do you guarantee a #1 ranking?",
        answer:
          "No legitimate SEO service can guarantee a specific ranking position — Google's algorithm isn't controlled by any agency. What we commit to is the technical and content work that gives you the best realistic chance, and transparent reporting on progress.",
      },
    ],
  },
  "graphic-design": {
    metaTitle: "Graphic Design Services in Kanpur | Logo, Branding & Digital Design",
    metaDescription:
      "Professional graphic design services in Kanpur for logos, brand identity, marketing creatives, social media graphics, and business visuals.",
    h1: "Graphic Design Services in Kanpur",
    heroCopy:
      "Strong design makes your brand look credible, memorable, and professional. Our graphic design services help businesses create visuals that communicate clearly and leave a lasting impression.",
    bodyCopy:
      "We design brand identities, logos, social media graphics, marketing visuals, and digital assets that align with your business goals. Good design is not just decoration — it improves trust, strengthens brand recall, and makes your marketing materials more effective. Whether you are launching a new brand or refreshing an existing one, we create visuals that feel modern and consistent.",
    keyPoints: [
      "Logo and brand identity design",
      "Social media creatives and banners",
      "Marketing brochures and presentations",
      "Website graphics and UI assets",
      "Product mockups and promotional visuals",
      "Consistent brand styling across platforms",
    ],
    cta: "Upgrade your brand with better design.",
    relatedServices: ["web-development", "seo-brand-boost", "app-development"],
    features: [
      {
        title: "Logo & brand identity",
        body: "A logo, colour palette, and font set that you can use consistently everywhere — your website, visiting cards, shop board, and packaging — so your brand looks like one business, not five different ones.",
      },
      {
        title: "Social media creatives",
        body: "Instagram and Facebook post designs, festival/offer banners, and WhatsApp status creatives — made in batches, so you always have something ready to post.",
      },
      {
        title: "Print & packaging design",
        body: "Visiting cards, brochures, menu cards, product labels, and packaging design that's print-ready — no back-and-forth with the printer over file formats.",
      },
      {
        title: "Designed to match your website",
        body: "Because the same team handles your design and your website, your visual identity stays consistent across both instead of looking like two unrelated businesses.",
      },
    ],
    faqs: [
      {
        question: "Do I need a website before I get a logo designed?",
        answer:
          "No — many clients start with just a logo and brand identity, then come back for a website later. We design the logo to work well on both digital and print from day one, so nothing needs to be redone.",
      },
      {
        question: "How many logo design options do I get to choose from?",
        answer:
          "Typically 2–3 distinct directions to start, followed by revisions on the one you like best. We'd rather show you fewer, well-thought-out options than ten rushed ones.",
      },
      {
        question: "Can you design in Hindi or regional language text too?",
        answer:
          "Yes — for visiting cards, banners, and packaging aimed at local customers, we can include Hindi or regional-language text alongside English where it helps your customers.",
      },
    ],
  },
};
