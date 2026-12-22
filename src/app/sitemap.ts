import type { MetadataRoute } from "next";
import { siteConfig, services, serviceAreas } from "@/lib/site-config";
import { caseStudies } from "@/content/case-studies";
import { industries, cityServices, areas } from "@/content";
import { getAllSitePosts } from "@/lib/all-posts";

// Lists every public page for Google. Landing pages (/lp/...) and the admin
// area are left out on purpose.
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const u = (path: string) => `${siteConfig.url}${path}`;

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: u("/"), lastModified: now, changeFrequency: "weekly", priority: 1 },
    { url: u("/services"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: u("/pricing"), lastModified: now, changeFrequency: "monthly", priority: 0.9 },
    { url: u("/industries"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: u("/locations"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: u("/portfolio"), lastModified: now, changeFrequency: "monthly", priority: 0.8 },
    { url: u("/about"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: u("/process"), lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: u("/faq"), lastModified: now, changeFrequency: "monthly", priority: 0.7 },
    { url: u("/blog"), lastModified: now, changeFrequency: "weekly", priority: 0.7 },
    { url: u("/inquiry"), lastModified: now, changeFrequency: "yearly", priority: 0.7 },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = services.map((s) => ({
    url: u(`/services/${s.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const industryRoutes: MetadataRoute.Sitemap = industries.map((i) => ({
    url: u(`/industries/${i.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const locationRoutes: MetadataRoute.Sitemap = serviceAreas
    .filter((a) => a.live)
    .map((a) => ({
      url: u(`/locations/${a.slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.9,
    }));

  // The main keyword pages: highest priority after the home page.
  const cityServiceRoutes: MetadataRoute.Sitemap = cityServices.map((c) => ({
    url: u(`/${c.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.9,
  }));

  const areaRoutes: MetadataRoute.Sitemap = areas.map((a) => ({
    url: u(`/areas/${a.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  const portfolioRoutes: MetadataRoute.Sitemap = caseStudies.map((c) => ({
    url: u(`/portfolio/${c.slug}`),
    lastModified: now,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const posts = await getAllSitePosts();
    blogRoutes = posts.map((p) => ({
      url: u(`/blog/${p.slug}`),
      lastModified: new Date(p.updatedAt),
      changeFrequency: "monthly" as const,
      priority: 0.65,
    }));
  } catch {
    blogRoutes = [];
  }

  return [
    ...staticRoutes,
    ...cityServiceRoutes,
    ...locationRoutes,
    ...serviceRoutes,
    ...industryRoutes,
    ...areaRoutes,
    ...portfolioRoutes,
    ...blogRoutes,
  ];
}
