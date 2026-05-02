/**
 * generate-rss.mjs — writes public/rss.xml before Next.js build.
 * Keep POSTS in sync with content/blog-posts.ts when adding new articles.
 * Run: node scripts/generate-rss.mjs
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");

const SITE_URL = process.env.SITE_URL || "https://example.com";
const AGENCY_NAME = "YourAgency";
const FEED_DESCRIPTION =
  "Practical guides on websites, SEO, and digital marketing for US small business owners.";

// Keep in sync with content/blog-posts.ts
const POSTS = [
  {
    title: "Why Your Small Business Website Is Losing You Customers",
    slug: "why-your-small-business-website-is-losing-customers",
    excerpt:
      "Most small business websites fail at the one job they were built for. Here's the checklist we run on every new client's site.",
    date: "2026-04-01",
    tags: ["Web Design", "Conversion", "Small Business"],
    author: "Alex Rivera",
  },
  {
    title: "Local SEO in 2026: The Complete Guide for Service Businesses",
    slug: "local-seo-guide-2026-service-businesses",
    excerpt:
      "Google Maps rankings are the most valuable real estate a local business can own. Here's exactly how to claim your spot.",
    date: "2026-03-18",
    tags: ["SEO", "Local SEO", "Google Maps"],
    author: "Alex Rivera",
  },
  {
    title: "How to Write Service Pages That Rank and Convert",
    slug: "how-to-write-service-pages-that-rank-and-convert",
    excerpt:
      "A service page has two jobs: convince Google to rank it and convince visitors to call you. Most pages fail at both. Here's how to write one that does both.",
    date: "2026-03-05",
    tags: ["SEO", "Content Writing", "Conversion"],
    author: "Alex Rivera",
  },
];

function escapeXml(str) {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function buildRss() {
  const items = POSTS.map((post) => {
    const url = `${SITE_URL}/blog/${post.slug}/`;
    const pubDate = new Date(post.date).toUTCString();
    const categories = post.tags.map((t) => `    <category>${escapeXml(t)}</category>`).join("\n");
    return `  <item>
    <title>${escapeXml(post.title)}</title>
    <link>${url}</link>
    <guid isPermaLink="true">${url}</guid>
    <description>${escapeXml(post.excerpt)}</description>
    <pubDate>${pubDate}</pubDate>
    <author>noreply@example.com (${escapeXml(post.author)})</author>
${categories}
  </item>`;
  }).join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(AGENCY_NAME)} Blog</title>
    <link>${SITE_URL}/blog/</link>
    <description>${escapeXml(FEED_DESCRIPTION)}</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="${SITE_URL}/rss.xml" rel="self" type="application/rss+xml"/>
${items}
  </channel>
</rss>`;
}

const outPath = path.join(ROOT, "public", "rss.xml");
fs.writeFileSync(outPath, buildRss(), "utf-8");
console.log(`✓ RSS feed written to public/rss.xml (${POSTS.length} posts)`);
