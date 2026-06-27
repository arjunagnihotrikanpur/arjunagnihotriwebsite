import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Reveal } from "@/components/ui/Reveal";
import { getPublishedPosts } from "@/lib/posts";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "Notes on web development, app development, and AI automation for businesses in Kanpur and beyond.",
  alternates: { canonical: "/blog" },
};

export default async function BlogIndexPage() {
  const posts = await getPublishedPosts();

  return (
    <>
      <Breadcrumbs items={[{ name: "Blog", path: "/blog" }]} />
      <PageHeader
        eyebrow="The System Log"
        title="Notes on building things that work."
        description="Practical write-ups on web, app, and AI development — aimed at business owners, not other developers."
      />

      <Container className="py-16 sm:py-20">
        {posts.length === 0 ? (
          <p className="text-sm text-muted">
            New posts are on the way. Check back soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post, index) => (
              <Reveal key={post.id} delay={index * 0.05}>
                <Link
                  href={`/blog/${post.slug}`}
                  className="group flex h-full flex-col justify-between border border-line bg-surface p-7 transition-colors hover:border-gold-dim"
                >
                  <div>
                    <p className="mono-label text-data-blue">{post.category}</p>
                    <h2 className="mt-4 font-display text-xl font-bold text-paper">
                      {post.title}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {post.excerpt}
                    </p>
                  </div>
                  <span className="mono-label mt-6 inline-flex items-center gap-1.5 text-gold opacity-0 transition-opacity group-hover:opacity-100">
                    Read More <ArrowUpRight className="size-3.5" />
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
