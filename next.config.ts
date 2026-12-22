import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Old placeholder portfolio pages were replaced with real project types.
  // Permanent (301) redirects keep any old links and Google results working.
  async redirects() {
    return [
      { source: "/portfolio/kanpur-leather-exports-inventory-system", destination: "/portfolio", permanent: true },
      { source: "/portfolio/lucknow-salon-chain-booking-app", destination: "/portfolio", permanent: true },
      { source: "/portfolio/kanpur-freight-dispatch-dashboard", destination: "/portfolio", permanent: true },
      { source: "/contact", destination: "/inquiry", permanent: true },
      { source: "/contact-us", destination: "/inquiry", permanent: true },
      { source: "/about-us", destination: "/about", permanent: true },
      { source: "/quote", destination: "/inquiry", permanent: true },
    ];
  },
};

export default nextConfig;
