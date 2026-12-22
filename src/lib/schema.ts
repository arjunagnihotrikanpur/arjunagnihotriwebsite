import { siteConfig } from "@/lib/site-config";

// Centralized JSON-LD builders. Each returns a plain object meant to be
// JSON.stringify'd into a <script type="application/ld+json"> tag via <JsonLd />.

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteConfig.url}/#organization`,
    name: siteConfig.brand,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    founder: {
      "@type": "Person",
      name: siteConfig.founder,
    },
    sameAs: Object.values(siteConfig.social),
    contactPoint: {
      "@type": "ContactPoint",
      telephone: siteConfig.phone,
      email: siteConfig.email,
      contactType: "Sales",
      areaServed: "IN",
      availableLanguage: ["en", "hi"],
    },
  };
}

export function localBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${siteConfig.url}/#localbusiness`,
    name: siteConfig.brand,
    image: `${siteConfig.url}/opengraph-image`,
    url: siteConfig.url,
    telephone: siteConfig.phone,
    email: siteConfig.email,
    priceRange: "₹₹",
    address: {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.locality,
      addressRegion: siteConfig.address.region,
      postalCode: siteConfig.address.postalCode,
      addressCountry: siteConfig.address.country,
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: siteConfig.geo.latitude,
      longitude: siteConfig.geo.longitude,
    },
    areaServed: [
      { "@type": "City", name: "Kanpur" },
      { "@type": "City", name: "Lucknow" },
      { "@type": "City", name: "Delhi" },
    ],
    sameAs: Object.values(siteConfig.social),
  };
}

export function localBusinessSchemaForCity(city: string) {
  const base = localBusinessSchema();
  return {
    ...base,
    "@id": `${siteConfig.url}/locations/${city.toLowerCase()}/#localbusiness`,
    areaServed: { "@type": "City", name: city },
  };
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path}`,
    })),
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.displayName,
    inLanguage: "en-IN",
    publisher: { "@id": `${siteConfig.url}/#organization` },
  };
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  city?: string;
  priceFrom?: number;
  priceTo?: number;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${siteConfig.url}${opts.path}`,
    provider: { "@id": `${siteConfig.url}/#localbusiness` },
    areaServed: opts.city
      ? { "@type": "City", name: opts.city }
      : { "@type": "Country", name: "India" },
    ...(opts.priceFrom
      ? {
          offers: {
            "@type": "AggregateOffer",
            priceCurrency: "INR",
            lowPrice: opts.priceFrom,
            ...(opts.priceTo ? { highPrice: opts.priceTo } : {}),
          },
        }
      : {}),
  };
}

export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  datePublished: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    mainEntityOfPage: `${siteConfig.url}${opts.path}`,
    datePublished: opts.datePublished,
    dateModified: opts.datePublished,
    author: { "@type": "Person", name: siteConfig.founder },
    publisher: { "@id": `${siteConfig.url}/#organization` },
    inLanguage: "en-IN",
  };
}
