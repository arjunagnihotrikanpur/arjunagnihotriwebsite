import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { HomeIntro } from "@/components/sections/HomeIntro";
import { ServicesOverview } from "@/components/sections/ServicesOverview";
import { WhyArjun } from "@/components/sections/WhyArjun";
import { PortfolioHighlights } from "@/components/sections/PortfolioHighlights";
import { Testimonials } from "@/components/sections/Testimonials";
import { ProcessSection } from "@/components/sections/ProcessSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { CtaSection } from "@/components/sections/CtaSection";

export const metadata: Metadata = {
  title: "Web Developer & App Developer in Kanpur",
  description:
    "Arjun Agnihotri builds web, app, and AI systems for businesses in Kanpur, Lucknow, and Delhi. Custom development, engineered for speed and search visibility.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeIntro />
      <ServicesOverview />
      <WhyArjun />
      <PortfolioHighlights />
      <Testimonials />
      <ProcessSection />
      <FaqSection />
      <CtaSection />
    </>
  );
}
