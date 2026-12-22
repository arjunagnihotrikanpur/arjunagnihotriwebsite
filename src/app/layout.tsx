import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans, Noto_Sans_Devanagari } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { JsonLd } from "@/components/seo/JsonLd";
import { organizationSchema, localBusinessSchema, websiteSchema } from "@/lib/schema";
import { GoogleTagManager, GoogleTagManagerNoScript } from "@/components/seo/GoogleTagManager";
import { Header } from "@/components/ui/Header";
import { Footer } from "@/components/ui/Footer";
import { CtaBand } from "@/components/ui/CtaBand";
import { ChromeGate } from "@/components/ui/ChromeGate";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { MobileActionBar } from "@/components/ui/MobileActionBar";
import { themeInitScript } from "@/lib/theme-script";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

// Hindi (Devanagari) font — used only for small Hindi accents.
const devanagari = Noto_Sans_Devanagari({
  variable: "--font-devanagari",
  subsets: ["devanagari"],
  weight: ["500", "700"],
  display: "swap",
  preload: false,
});

const defaultTitle = "Website Developer in Kanpur & Delhi | Arjun Agnihotri";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: defaultTitle,
    template: `%s | ${siteConfig.displayName}`,
  },
  description: siteConfig.description,
  keywords: [
    "website development in kanpur",
    "app development in kanpur",
    "web development company in kanpur",
    "software development in kanpur",
    "website developer in delhi",
  ],
  authors: [{ name: siteConfig.founder, url: siteConfig.url }],
  creator: siteConfig.founder,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: siteConfig.url,
    siteName: siteConfig.displayName,
    title: defaultTitle,
    description: siteConfig.description,
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: siteConfig.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
    },
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined,
  icons: {
    icon: "/favicon.ico",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fbf6ec" },
    { media: "(prefers-color-scheme: dark)", color: "#14121c" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${fraunces.variable} ${jakarta.variable} ${devanagari.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <GoogleTagManager />
      </head>
      <body className="flex min-h-full flex-col bg-ink">
        <GoogleTagManagerNoScript />
        <JsonLd data={[organizationSchema(), localBusinessSchema(), websiteSchema()]} />
        {/* Google Ads landing pages (/lp/...) have their own simple header. */}
        <ChromeGate hideOn={["/lp"]}>
          <Header />
        </ChromeGate>
        <main id="main" className="flex-1">
          {children}
        </main>
        <ChromeGate hideOn={["/admin", "/lp", "/inquiry"]}>
          <CtaBand />
        </ChromeGate>
        <ChromeGate hideOn={["/lp"]}>
          <Footer />
        </ChromeGate>
        <WhatsAppButton />
        <MobileActionBar />
      </body>
    </html>
  );
}
