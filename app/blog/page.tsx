import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CTABanner } from "@/components/sections";
import { FadeIn } from "@/components/ui";
import { siteContent } from "@/content/site-content";
import { getAllPosts, getAllTags } from "@/lib/blog";
import { BlogFilter } from "./BlogFilter";
import { NewsletterForm } from "./NewsletterForm";

// NOTE: Paginated routes (/blog/page/[page]) are omitted because Next.js static export
// rejects generateStaticParams returning an empty array. With 3 posts and POSTS_PER_PAGE=6
// there is only one page. When post count exceeds 6, create app/blog/page/[page]/page.tsx
// and add generateStaticParams that returns pages 2..N.

const { blog, agencyName, siteUrl } = siteContent;

// ─── Metadata ──────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: blog.meta.title,
  description: blog.meta.description,
  alternates: {
    canonical: `${siteUrl}/blog`,
    types: { "application/rss+xml": `${siteUrl}/rss.xml` },
  },
  openGraph: {
    title: blog.meta.title,
    description: blog.meta.description,
    url: `${siteUrl}/blog`,
    images: [{ url: blog.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: blog.meta.title,
    description: blog.meta.description,
    images: [blog.meta.ogImage],
  },
};

// ─── Structured data ───────────────────────────────────────────────────────

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${siteUrl}/blog` },
  ],
};

// ─── Page ──────────────────────────────────────────────────────────────────

export default function BlogPage() {
  const allPosts = getAllPosts();
  const allTags = getAllTags();
  const { newsletter } = blog;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="blog-hero-heading"
      >
        <div
          className="absolute inset-x-0 top-0 h-[400px] pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(255,215,0,0.07) 0%, transparent 100%)",
          }}
        />
        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link
                  href="/"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--color-text-body)]" aria-current="page">
                Blog
              </li>
            </ol>
          </nav>

          <FadeIn className="max-w-[720px]">
            <h1
              id="blog-hero-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-6"
            >
              {blog.hero.headline}
            </h1>
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              {blog.hero.subheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Filter + Posts ───────────────────────────────────────────────── */}
      <section className="pb-20 lg:pb-28" aria-label="Blog articles">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <Suspense
            fallback={
              <div className="space-y-10">
                <div className="h-11 w-full max-w-lg rounded bg-[var(--color-bg-tertiary)] animate-pulse" />
                <div className="h-[280px] rounded-[var(--radius-card)] bg-[var(--color-bg-tertiary)] animate-pulse" />
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {Array.from({ length: 2 }).map((_, i) => (
                    <div
                      key={i}
                      className="aspect-video rounded-[var(--radius-card)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] animate-pulse"
                    />
                  ))}
                </div>
              </div>
            }
          >
            <BlogFilter
              allPosts={allPosts}
              allTags={allTags}
              searchPlaceholder={blog.hero.searchPlaceholder}
            />
          </Suspense>
        </div>
      </section>

      {/* ── Newsletter ───────────────────────────────────────────────────── */}
      <section
        className="py-16 lg:py-20 border-t border-[var(--color-border)]"
        aria-labelledby="newsletter-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div className="max-w-md">
              <h2
                id="newsletter-heading"
                className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-2xl mb-2"
              >
                {newsletter.headline}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)]">
                {newsletter.subheadline}
              </p>
            </div>
            <NewsletterForm
              placeholder={newsletter.inputPlaceholder}
              ctaLabel={newsletter.ctaLabel}
              disclaimer={newsletter.disclaimer}
            />
          </FadeIn>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <CTABanner content={siteContent.home.ctaBanner} />
    </>
  );
}
