/**
 * blog-posts.ts — metadata index for all blog posts.
 *
 * The actual post body lives in /content/blog-mdx/<slug>.mdx.
 * This file is the source of truth for listing pages, RSS feed, sitemaps,
 * and OG metadata. It must stay in sync with the .mdx files.
 *
 * Adding a post:
 *  1. Create /content/blog-mdx/<slug>.mdx (copy BLOG_POST_TEMPLATE.mdx)
 *  2. Append a BlogPost object here using the same slug
 *  3. Run `npm run build` — generateStaticParams reads this array
 *
 * readingTime: compute with the `reading-time` npm package, or estimate
 *   manually (average reader = 200 words/min).
 */

export interface BlogPostAuthor {
  name: string;
  /** Path under /public/images/, e.g. "/images/authors/john-doe.jpg" */
  avatar: string;
  bio: string;
}

export interface BlogPost {
  /** Used in <title> and OG tags — keep under 60 chars */
  title: string;
  /** URL slug — must match the .mdx filename without extension */
  slug: string;
  /** Used as meta description and card excerpt — keep under 160 chars */
  excerpt: string;
  /** 16:9 cover image, min 1200×675px. Path under /public/images/blog/ */
  coverImage: string;
  /** ISO 8601 date string, e.g. "2026-03-15" */
  date: string;
  author: BlogPostAuthor;
  /** Pre-computed string, e.g. "6 min read" */
  readingTime: string;
  /** Used for filter pills on /blog and related post matching */
  tags: string[];
  /** Filename in /content/blog-mdx/ — must include .mdx extension */
  mdxFile: string;
}

// Shared author used across all placeholder posts — replace before launch
const agencyAuthor: BlogPostAuthor = {
  name: "Alex Rivera",
  avatar: "/images/authors/alex-rivera.svg",
  bio: "Alex is the founder of YourAgency and has been building websites for small businesses since 2020. He writes about SEO, web performance, and practical digital marketing.",
};

export const blogPosts: BlogPost[] = [
  {
    title: "Why Your Small Business Website Is Losing You Customers",
    slug: "why-your-small-business-website-is-losing-customers",
    excerpt:
      "Most small business websites fail at the one job they were built for. Here's the checklist we run on every new client's site.",
    coverImage: "/images/blog/website-losing-customers/cover.svg",
    date: "2026-04-01",
    author: agencyAuthor,
    readingTime: "7 min read",
    tags: ["Website Design", "Conversion", "Small Business"],
    mdxFile: "post-1.mdx",
  },
  {
    title: "Local SEO in 2026: The Complete Guide for Service Businesses",
    slug: "local-seo-guide-2026-service-businesses",
    excerpt:
      "Google Maps rankings are the most valuable real estate a local business can own. Here's exactly how to claim your spot.",
    coverImage: "/images/blog/local-seo-guide-2026/cover.svg",
    date: "2026-03-18",
    author: agencyAuthor,
    readingTime: "11 min read",
    tags: ["SEO", "Local SEO", "Google Business Profile"],
    mdxFile: "post-2.mdx",
  },
  {
    title: "How to Write Service Pages That Rank and Convert",
    slug: "how-to-write-service-pages-that-rank-and-convert",
    excerpt:
      "A service page has two jobs: convince Google to rank it and convince visitors to call you. Most pages fail at both. Here's how to write one that does both.",
    coverImage: "/images/blog/service-pages-that-convert/cover.svg",
    date: "2026-03-05",
    author: agencyAuthor,
    readingTime: "9 min read",
    tags: ["Content Writing", "SEO", "Conversion"],
    mdxFile: "post-3.mdx",
  },
];
