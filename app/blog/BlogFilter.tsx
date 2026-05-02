"use client";

import { useCallback, useEffect, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Badge, Button, FadeIn } from "@/components/ui";
import { BlogCard } from "@/components/blog/BlogCard";
import { cn } from "@/lib/utils";
import { POSTS_PER_PAGE } from "@/lib/blog";
import type { BlogPost } from "@/content/blog-posts";

interface BlogFilterProps {
  allPosts: BlogPost[];
  allTags: string[];
  searchPlaceholder: string;
}

// ─── Pagination ─────────────────────────────────────────────────────────────

function Pagination({
  totalPages,
  currentPage,
  onPageChange,
}: {
  totalPages: number;
  currentPage: number;
  onPageChange: (page: number) => void;
}) {
  if (totalPages <= 1) return null;

  return (
    <nav aria-label="Pagination" className="flex items-center justify-center gap-2 mt-12">
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3 py-1.5 text-sm rounded border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-gold)]/50 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        ← Prev
      </button>
      {Array.from({ length: totalPages }, (_, i) => i + 1).map((p) => (
        <button
          key={p}
          onClick={() => onPageChange(p)}
          aria-current={p === currentPage ? "page" : undefined}
          className={cn(
            "w-9 h-9 text-sm rounded border transition-colors",
            p === currentPage
              ? "border-[var(--color-gold)] text-[var(--color-gold)] font-semibold"
              : "border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-gold)]/50 hover:text-white"
          )}
        >
          {p}
        </button>
      ))}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3 py-1.5 text-sm rounded border border-[var(--color-border)] text-[var(--color-text-muted)] hover:border-[var(--color-gold)]/50 hover:text-white disabled:opacity-30 disabled:pointer-events-none transition-colors"
      >
        Next →
      </button>
    </nav>
  );
}

// ─── Main component ──────────────────────────────────────────────────────────

export function BlogFilter({
  allPosts,
  allTags,
  searchPlaceholder,
}: BlogFilterProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeTag = searchParams.get("tag") ?? "All";
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  // Debounce search input by 200 ms
  useEffect(() => {
    const timer = setTimeout(() => setDebouncedQuery(searchQuery), 200);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTag, debouncedQuery]);

  const setTag = useCallback(
    (tag: string) => {
      const params = new URLSearchParams(searchParams.toString());
      if (tag === "All") {
        params.delete("tag");
      } else {
        params.set("tag", tag);
      }
      const qs = params.toString();
      router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
    },
    [searchParams, router, pathname]
  );

  // Filter posts — AND logic: tag + search
  const filtered = allPosts.filter((p) => {
    const matchesTag = activeTag === "All" || p.tags.includes(activeTag);
    const q = debouncedQuery.toLowerCase();
    const matchesSearch =
      q === "" ||
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.tags.some((t) => t.toLowerCase().includes(q));
    return matchesTag && matchesSearch;
  });

  const hasFilters = activeTag !== "All" || debouncedQuery !== "";
  const featuredPost = !hasFilters ? filtered[0] : null;
  const gridPosts = !hasFilters ? filtered.slice(1) : filtered;

  // Paginate grid posts
  const totalPages = Math.max(1, Math.ceil(gridPosts.length / POSTS_PER_PAGE));
  const paginatedPosts = gridPosts.slice(
    (currentPage - 1) * POSTS_PER_PAGE,
    currentPage * POSTS_PER_PAGE
  );

  const allTagsWithAll = ["All", ...allTags];

  return (
    <>
      {/* Search + tag filters */}
      <div className="mb-10 space-y-5">
        {/* Search bar */}
        <div className="relative max-w-lg">
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={searchPlaceholder}
            aria-label="Search articles"
            className="w-full h-11 pl-10 pr-4 rounded-[var(--radius-button)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-body)] placeholder:text-[var(--color-text-muted)] text-sm focus:outline-none focus:border-[var(--color-gold)]/60 transition-colors"
          />
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-[var(--color-text-muted)]"
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <circle cx="11" cy="11" r="8" />
            <path d="m21 21-4.35-4.35" />
          </svg>
        </div>

        {/* Tag filter pills */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mr-1">
            Filter
          </span>
          {allTagsWithAll.map((tag) => {
            const isActive = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                onClick={() => setTag(tag)}
                aria-pressed={isActive}
                className="rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
              >
                <Badge variant={isActive ? "gold" : "subtle"} interactive active={isActive}>
                  {tag}
                </Badge>
              </button>
            );
          })}
        </div>
      </div>

      {/* Empty state */}
      {filtered.length === 0 && (
        <FadeIn>
          <p className="text-center py-20 text-[var(--color-text-muted)]">
            No articles found. Try a different search or tag.
          </p>
        </FadeIn>
      )}

      {/* Featured post — only shown when no active filters */}
      {featuredPost && (
        <FadeIn className="mb-10">
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="group flex flex-col md:flex-row rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] overflow-hidden transition-all duration-300 hover:border-[var(--color-gold)]/35 hover:[box-shadow:0_0_40px_rgba(255,215,0,0.1)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
            aria-label={`Read featured article: ${featuredPost.title}`}
          >
            {/* Cover — 40% width on desktop */}
            <div className="relative w-full md:w-2/5 aspect-video md:aspect-auto md:min-h-[240px] overflow-hidden bg-[var(--color-bg-secondary)] shrink-0">
              <Image
                src={featuredPost.coverImage}
                alt={`${featuredPost.title} cover image`}
                fill
                sizes="(max-width: 768px) 100vw, 480px"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                priority
              />
            </div>

            {/* Content */}
            <div className="flex flex-col justify-center gap-3 p-7 flex-1">
              <div className="flex flex-wrap gap-1.5">
                {featuredPost.tags.map((t) => (
                  <Badge key={t} variant="gold">{t}</Badge>
                ))}
              </div>
              <h2 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-xl sm:text-2xl leading-snug">
                {featuredPost.title}
              </h2>
              <p className="text-sm text-[var(--color-text-muted)] line-clamp-3">
                {featuredPost.excerpt}
              </p>
              <div className="flex items-center gap-3 text-xs text-[var(--color-text-muted)] mt-1">
                <time dateTime={featuredPost.date}>
                  {new Date(featuredPost.date).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </time>
                <span aria-hidden="true">·</span>
                <span>{featuredPost.readingTime}</span>
              </div>
            </div>
          </Link>
        </FadeIn>
      )}

      {/* Post grid */}
      {paginatedPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {paginatedPosts.map((post, i) => (
            <FadeIn key={post.slug} delay={i * 0.07} direction="up">
              <BlogCard post={post} />
            </FadeIn>
          ))}
        </div>
      )}

      {/* Pagination */}
      <Pagination
        totalPages={totalPages}
        currentPage={currentPage}
        onPageChange={setCurrentPage}
      />
    </>
  );
}
