import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { getAllSitePosts } from "@/lib/all-posts";

export const metadata: Metadata = {
  title: { absolute: "Blog: Website, App & Business Guides for Kanpur and Delhi" },
  description:
    "Simple guides on website cost, apps, software, SEO and online leads for business owners in Kanpur, Delhi and across India.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getAllSitePosts();

  return (
    <>
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
      <PageHeader
        eyebrow="Blog"
        title="Simple guides for business owners"
        description="Website cost, apps, software and getting customers online. Written in plain language, with real prices."
      />

      <Container className="py-14 sm:py-20">
        {posts.length === 0 ? (
          <p className="text-sm text-muted">New articles are on the way. Check back soon.</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.slug} delay={Math.min(index * 0.04, 0.2)}>
                <Link href={`/blog/${post.slug}`} className="card group flex h-full flex-col justify-between p-6">
                  <div>
                    <p className="mono-label text-data-blue">{post.category}</p>
                    <h2 className="mt-3 font-display text-xl font-bold text-paper">{post.title}</h2>
                    <p className="mt-3 text-[0.95rem] leading-relaxed text-muted">{post.excerpt}</p>
                  </div>
                  <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-gold">
                    Read article <ArrowUpRight className="size-4" aria-hidden="true" />
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        )}
      </Container>
    </>
  );
}
