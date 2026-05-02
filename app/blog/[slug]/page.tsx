import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CTABanner } from "@/components/sections";
import { Badge, Button, FadeIn } from "@/components/ui";
import { BlogCard } from "@/components/blog/BlogCard";
import { TableOfContents } from "@/components/blog/TableOfContents";
import { ShareButtons } from "@/components/blog/ShareButtons";
import { blogPosts } from "@/content/blog-posts";
import { siteContent } from "@/content/site-content";
import { getRelatedPosts, getAllPosts } from "@/lib/blog";
import { extractHeadings } from "@/lib/blog-server";

// MDX static import map — add new entries here when new posts are added
import Post1 from "@/content/blog-mdx/post-1.mdx";
import Post2 from "@/content/blog-mdx/post-2.mdx";
import Post3 from "@/content/blog-mdx/post-3.mdx";
import type { MDXContent } from "mdx/types";

const MDX_MAP: Record<string, MDXContent> = {
  "post-1.mdx": Post1 as MDXContent,
  "post-2.mdx": Post2 as MDXContent,
  "post-3.mdx": Post3 as MDXContent,
};

const { agencyName, siteUrl } = siteContent;

// ─── Static generation ─────────────────────────────────────────────────────

export const dynamicParams = false;

export function generateStaticParams() {
  return blogPosts.map((p) => ({ slug: p.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return {};

  return {
    title: `${post.title} | ${agencyName}`,
    description: post.excerpt,
    alternates: { canonical: `${siteUrl}/blog/${post.slug}` },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: `${siteUrl}/blog/${post.slug}`,
      type: "article",
      publishedTime: post.date,
      authors: [post.author.name],
      images: [{ url: post.coverImage, width: 1200, height: 630, alt: post.title }],
    },
    twitter: {
      title: post.title,
      description: post.excerpt,
      images: [post.coverImage],
    },
  };
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  const PostContent = MDX_MAP[post.mdxFile];
  if (!PostContent) notFound();

  const headings = extractHeadings(post.mdxFile);
  const relatedPosts = getRelatedPosts(post.slug);
  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === post.slug);
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : allPosts[allPosts.length - 1];
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : allPosts[0];
  const showPrevNext = allPosts.length > 1;

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
      { "@type": "ListItem", position: 3, name: post.title, item: `${siteUrl}/blog/${post.slug}` },
    ],
  };

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.excerpt,
    image: `${siteUrl}${post.coverImage}`,
    datePublished: post.date,
    dateModified: post.date,
    author: { "@type": "Person", name: post.author.name },
    publisher: { "@type": "Organization", name: agencyName },
    url: `${siteUrl}/blog/${post.slug}`,
  };

  const shareUrl = `${siteUrl}/blog/${post.slug}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article>
        {/* ── Cover image ─────────────────────────────────────────────── */}
        <div className="relative w-full aspect-[21/9] overflow-hidden bg-[var(--color-bg-secondary)]">
          <Image
            src={post.coverImage}
            alt={`${post.title} cover image`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>

        {/* ── Hero content ────────────────────────────────────────────── */}
        <section className="py-10 lg:py-14">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav aria-label="Breadcrumb" className="mb-8">
              <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-muted)]">
                <li>
                  <Link href="/" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link href="/blog" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline">
                    Blog
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li className="text-[var(--color-text-body)] truncate max-w-[200px]" aria-current="page">
                  {post.title}
                </li>
              </ol>
            </nav>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-5">
              {post.tags.map((tag) => (
                <Link key={tag} href={`/blog?tag=${encodeURIComponent(tag)}`}>
                  <Badge variant="gold">{tag}</Badge>
                </Link>
              ))}
            </div>

            {/* Title */}
            <FadeIn>
              <h1 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-3xl sm:text-4xl lg:text-5xl leading-tight mb-6 max-w-[800px]">
                {post.title}
              </h1>
            </FadeIn>

            {/* Author + meta row */}
            <div className="flex items-center gap-4">
              <div className="relative w-10 h-10 rounded-full overflow-hidden bg-[var(--color-bg-tertiary)] shrink-0">
                <Image
                  src={post.author.avatar}
                  alt={`${post.author.name} avatar`}
                  fill
                  sizes="40px"
                  className="object-cover"
                />
              </div>
              <div>
                <p className="text-sm font-medium text-[var(--color-text-body)]">
                  {post.author.name}
                </p>
                <div className="flex items-center gap-2 text-xs text-[var(--color-text-muted)]">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "long",
                      day: "numeric",
                    })}
                  </time>
                  <span aria-hidden="true">·</span>
                  <span>{post.readingTime}</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── Article body + TOC ──────────────────────────────────────── */}
        <section className="pb-16 lg:pb-24">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <div className="flex gap-16 items-start">
              {/* Main content */}
              <div className="min-w-0 flex-1">
                <div className="prose-blog text-lg leading-[1.7] text-[var(--color-text-body)] max-w-[720px]">
                  <PostContent />
                </div>

                {/* Share buttons */}
                <div className="mt-12 pt-8 border-t border-[var(--color-border)]">
                  <ShareButtons title={post.title} url={shareUrl} />
                </div>

                {/* Author bio */}
                <div className="mt-10 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] flex gap-5">
                  <div className="relative w-14 h-14 rounded-full overflow-hidden bg-[var(--color-bg-secondary)] shrink-0">
                    <Image
                      src={post.author.avatar}
                      alt={`${post.author.name} avatar`}
                      fill
                      sizes="56px"
                      className="object-cover"
                    />
                  </div>
                  <div>
                    <p className="font-semibold text-[var(--color-text-heading)] mb-1">
                      {post.author.name}
                    </p>
                    <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                      {post.author.bio}
                    </p>
                  </div>
                </div>
              </div>

              {/* TOC sidebar — desktop only (hidden on <xl via TableOfContents) */}
              <aside className="hidden xl:block w-64 shrink-0">
                <TableOfContents headings={headings} />
              </aside>
            </div>
          </div>
        </section>
      </article>

      {/* ── Related posts ───────────────────────────────────────────────── */}
      {relatedPosts.length > 0 && (
        <section
          className="py-16 lg:py-20 border-t border-[var(--color-border)]"
          aria-labelledby="related-heading"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <FadeIn>
              <h2
                id="related-heading"
                className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-2xl mb-8"
              >
                More Articles
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedPosts.map((related, i) => (
                <FadeIn key={related.slug} delay={i * 0.07} direction="up">
                  <BlogCard post={related} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Prev / Next navigation ──────────────────────────────────────── */}
      {showPrevNext && prevPost && nextPost && (
        <nav
          className="py-10 border-t border-[var(--color-border)]"
          aria-label="Post navigation"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
            <Link
              href={`/blog/${prevPost.slug}`}
              className="group flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline max-w-[45%]"
            >
              <span aria-hidden="true" className="shrink-0">←</span>
              <span className="line-clamp-2">{prevPost.title}</span>
            </Link>
            <Link
              href={`/blog/${nextPost.slug}`}
              className="group flex items-center gap-2 text-sm text-[var(--color-text-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline text-right max-w-[45%]"
            >
              <span className="line-clamp-2">{nextPost.title}</span>
              <span aria-hidden="true" className="shrink-0">→</span>
            </Link>
          </div>
        </nav>
      )}

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <CTABanner content={siteContent.home.ctaBanner} />
    </>
  );
}
