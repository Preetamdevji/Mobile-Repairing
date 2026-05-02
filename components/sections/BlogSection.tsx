import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui";
import { FadeIn } from "@/components/ui/FadeIn";
import { blogPosts } from "@/content/blog-posts";
import { siteContent } from "@/content/site-content";

const { blog } = siteContent.home;

// Sorted descending by date, newest 3 — runs at build time
const recentPosts = [...blogPosts]
  .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
  .slice(0, 3);

/** e.g. "2026-04-01" → "April 1, 2026" */
function formatDate(iso: string) {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

export function BlogSection() {
  if (recentPosts.length === 0) return null;

  return (
    <section
      className="py-20 lg:py-28"
      aria-labelledby="blog-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Heading row */}
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2
              id="blog-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-2"
            >
              {blog.headline}
            </h2>
            <p className="text-[var(--color-text-muted)]">{blog.subheadline}</p>
          </div>
          <Link
            href={blog.ctaHref}
            className="shrink-0 text-sm font-medium text-[var(--color-gold)] hover:text-[var(--color-gold-mid)] transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:underline"
          >
            {blog.ctaLabel}
          </Link>
        </FadeIn>

        {/* Post cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recentPosts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.08} direction="up">
              <Link
                href={`/blog/${post.slug}`}
                className="group flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] overflow-hidden transition-all duration-300 hover:border-[var(--color-gold)]/35 hover:[box-shadow:0_0_32px_rgba(255,215,0,0.1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                aria-label={`Read: ${post.title}`}
              >
                {/* Cover — 16:9 */}
                <div className="relative aspect-video overflow-hidden bg-[var(--color-bg-secondary)]">
                  <Image
                    src={post.coverImage}
                    alt={`${post.title} cover`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Primary tag overlay */}
                  {post.tags[0] && (
                    <span className="absolute top-3 left-3">
                      <Badge variant="gold">{post.tags[0]}</Badge>
                    </span>
                  )}
                </div>

                {/* Body */}
                <div className="flex flex-col gap-3 p-5 flex-1">
                  <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed line-clamp-2">
                    {post.excerpt}
                  </p>

                  {/* Meta row */}
                  <div className="flex items-center gap-3 mt-auto pt-3 border-t border-[var(--color-border)] text-xs text-[var(--color-text-muted)]">
                    <time dateTime={post.date}>{formatDate(post.date)}</time>
                    <span aria-hidden="true">·</span>
                    <span>{post.readingTime}</span>
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {/* Bottom CTA — mobile */}
        <FadeIn className="text-center mt-10 sm:hidden">
          <Link
            href={blog.ctaHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-gold)] hover:text-[var(--color-gold-mid)] transition-colors"
          >
            {blog.ctaLabel} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
