import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { JsonLd } from "@/components/seo/JsonLd";
import { MarkdownContent } from "@/components/ui/MarkdownContent";
import { RelatedLinks } from "@/components/sections/shared";
import { getAllSitePosts, getSitePost } from "@/lib/all-posts";
import { articleSchema } from "@/lib/schema";

// Posts can be added later from the admin panel, so unknown slugs are still
// looked up at request time (dynamicParams stays on).
export async function generateStaticParams() {
  const posts = await getAllSitePosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getSitePost(slug);
  if (!post) return {};
  return {
    title: { absolute: post.title.length > 60 ? post.title : `${post.title} | Arjun Agnihotri` },
    description: post.excerpt,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.createdAt },
  };
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const [post, all] = await Promise.all([getSitePost(slug), getAllSitePosts()]);
  if (!post) notFound();

  const more = all
    .filter((p) => p.slug !== slug)
    .slice(0, 3)
    .map((p) => ({ label: p.title, href: `/blog/${p.slug}`, note: p.category }));

  const date = new Date(post.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Blog", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <JsonLd data={articleSchema({ title: post.title, description: post.excerpt, path: `/blog/${post.slug}`, datePublished: post.createdAt })} />

      <div className="border-b border-line bg-noise">
        <Container className="py-12 sm:py-16">
          <div className="rise">
            <Eyebrow>{post.category}</Eyebrow>
            <h1 className="text-balance mt-4 max-w-3xl font-display text-[2rem] font-bold leading-[1.15] text-paper sm:text-5xl">
              {post.title}
            </h1>
            <p className="mt-4 max-w-2xl text-lg leading-relaxed text-muted">{post.excerpt}</p>
            <p className="mt-4 text-sm font-semibold text-muted">By Arjun Agnihotri · {date}</p>
          </div>
        </Container>
      </div>

      <Container className="max-w-3xl py-12 sm:py-16">
        <article>
          <MarkdownContent content={post.content} />
        </article>

        <div className="card mt-12 bg-surface-alt p-6">
          <p className="font-display text-xl font-bold text-paper">Need help with your project?</p>
          <p className="mt-2 text-[0.97rem] text-muted">
            Tell me what you need. I will call you back with a fixed price. It is free.
          </p>
          <Link href="/inquiry" className="mt-4 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-on-gold hover:bg-gold-bright">
            Get a Free Quote
          </Link>
        </div>

        <div className="mt-12">
          <RelatedLinks title="More guides" links={more} />
        </div>
      </Container>
    </>
  );
}
