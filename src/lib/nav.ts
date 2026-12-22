import { services, serviceGroups } from "@/lib/site-config";
import { industries } from "@/content/industries";

// Navigation data used by the header, mobile menu and footer.
// Everything is generated from the content files, so a new service or
// industry appears in the menus by itself.

export type NavLink = { label: string; href: string };

export const serviceMenu = serviceGroups
  .map((group) => ({
    label: group.label,
    links: services
      .filter((s) => s.group === group.id)
      .map((s) => ({ label: s.name, href: `/services/${s.slug}` })),
  }))
  .filter((g) => g.links.length > 0);

export const industryMenu: NavLink[] = industries.map((i) => ({
  label: i.name,
  href: `/industries/${i.slug}`,
}));

export const locationMenu: NavLink[] = [
  { label: "Website Developer in Kanpur", href: "/website-developer-kanpur" },
  { label: "Web Development Company in Kanpur", href: "/web-development-company-kanpur" },
  { label: "Android App Development in Kanpur", href: "/android-app-development-kanpur" },
  { label: "Website Developer in Delhi", href: "/website-developer-delhi" },
  { label: "Web Development Company in Delhi", href: "/web-development-company-delhi" },
  { label: "Android App Development in Delhi", href: "/android-app-development-delhi" },
  { label: "All Cities", href: "/locations" },
];

export const mainLinks: NavLink[] = [
  { label: "Pricing", href: "/pricing" },
  { label: "Our Work", href: "/portfolio" },
  { label: "Blog", href: "/blog" },
  { label: "About", href: "/about" },
];
