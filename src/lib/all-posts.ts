import "server-only";
import { getPublishedPosts } from "@/lib/posts";
import { blogPostsA } from "@/content/blog-a";
import { blogPostsB } from "@/content/blog-b";

// Blog = posts written in code (src/content/blog-*.ts) + posts you publish
// from the admin panel (Firestore). If an admin post uses the same slug as a
// built-in one, the admin post wins, so you can always override a page.

export type SitePost = {
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  createdAt: string;
  updatedAt: string;
};

const builtIn: SitePost[] = [...blogPostsA, ...blogPostsB].map((p) => ({
  ...p,
  updatedAt: p.createdAt,
}));

export async function getAllSitePosts(): Promise<SitePost[]> {
  let db: SitePost[] = [];
  try {
    db = (await getPublishedPosts()).map((p) => ({
      slug: p.slug,
      title: p.title,
      excerpt: p.excerpt,
      content: p.content,
      category: p.category,
      createdAt: p.createdAt,
      updatedAt: p.updatedAt || p.createdAt,
    }));
  } catch {
    db = [];
  }
  const dbSlugs = new Set(db.map((p) => p.slug));
  const merged = [...db, ...builtIn.filter((p) => !dbSlugs.has(p.slug))];
  return merged.sort((a, b) => (a.createdAt < b.createdAt ? 1 : -1));
}

export async function getSitePost(slug: string): Promise<SitePost | null> {
  const all = await getAllSitePosts();
  return all.find((p) => p.slug === slug) ?? null;
}

export function getBuiltInSlugs(): string[] {
  return builtIn.map((p) => p.slug);
}
