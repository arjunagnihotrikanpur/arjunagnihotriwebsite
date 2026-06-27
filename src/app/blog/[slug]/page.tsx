import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { getPublishedPostBySlug, getPublishedPosts } from "@/lib/posts";
import { siteConfig } from "@/lib/site-config";

export async function generateStaticParams() {
  const posts = await getPublishedPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);

  if (!post) notFound();

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.createdAt,
    dateModified: post.updatedAt,
    author: { "@type": "Person", name: siteConfig.founder },
    publisher: { "@type": "Organization", name: siteConfig.brand },
    mainEntityOfPage: `${siteConfig.url}/blog/${post.slug}`,
  };

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd data={articleSchema} />

      <div className="border-b border-line bg-noise">
        <Container className="py-16 sm:py-20">
          <Reveal>
            <Eyebrow>{post.category}</Eyebrow>
            <h1 className="text-balance mt-5 max-w-3xl font-display text-3xl font-bold text-paper sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-xl text-balance text-sm leading-relaxed text-muted sm:text-base">
              {post.excerpt}
            </p>
          </Reveal>
        </Container>
      </div>

      <Container className="max-w-2xl py-16 sm:py-20">
        <article>
          <MarkdownContent content={post.content} />
        </article>
      </Container>
    </>
  );
}
