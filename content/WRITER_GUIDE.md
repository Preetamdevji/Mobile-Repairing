# Content Architecture Reference

This document describes how content flows through the site and what each field does.
It is intended for whoever maintains or edits the content layer — not for non-technical writers.
For a step-by-step "how to add a blog post" guide aimed at non-technical contributors, see CONTENT_GUIDE.md.

---

## Content Layer Architecture

```
/content
  site-content.ts       ← all page copy (nav, footer, every page section)
  portfolio.ts          ← array of PortfolioProject objects
  blog-posts.ts         ← array of BlogPost metadata objects
  /blog-mdx
    post-1.mdx          ← MDX body for post with slug "..."
    post-2.mdx
    post-3.mdx
    BLOG_POST_TEMPLATE.mdx
```

### Data flow

```
blog-posts.ts (metadata) ──────────────────────────────────────► /blog (list page)
      │                                                            /blog/[slug] (detail)
      │  slug used to import                                       RSS feed
      ▼                                                            sitemap.xml
/blog-mdx/<slug>.mdx (body) ──────────────► rendered via @next/mdx dynamic import
```

```
portfolio.ts ──────────────────────────────────────────────────► /portfolio (list page)
                                                                   /portfolio/[slug] (detail)
                                                                   homepage featured section
```

```
site-content.ts ───────────────────────────────────────────────► every page via typed import
```

No component contains hardcoded copy. Every string goes through a content file.

---

## site-content.ts Field Reference

### Top-level fields

| Field | Type | Notes |
|---|---|---|
| `agencyName` | string | Appears in nav logo, footer, title templates, schema |
| `tagline` | string | Footer tagline, OG description fallback |
| `siteUrl` | string | Canonical base URL — no trailing slash. Also set `SITE_URL` in `.env.local` |

### `nav`

| Field | Notes |
|---|---|
| `logo` | Text shown in the header. Can be the agency name or a short brand mark text |
| `items` | Array of `{ label, href }`. Order = nav order. Keep to 5 items max for mobile |
| `ctaLabel` / `ctaHref` | The primary button in the header (gold, always visible) |

### `footer`

| Field | Notes |
|---|---|
| `servicesLinks` | Must list all 4 services. Links go to `/services#<service-id>` |
| `companyLinks` | Secondary nav column in footer |
| `contactEmail` | Rendered as a `mailto:` link |
| `copyright` | `new Date().getFullYear()` is computed at build time — the year updates automatically on rebuild |
| `socialLinks[].icon` | Must be a valid lucide-react icon name (e.g. `"Twitter"`, `"Linkedin"`, `"Instagram"`) |

### SEO / MetaTags fields

All pages have a `meta` object:

| Field | Constraint | Notes |
|---|---|---|
| `title` | < 60 chars | Used in `<title>` and OG title. Do not include the site name suffix — the layout's title template adds it automatically |
| `description` | < 160 chars | Used as meta description and OG description |
| `ogImage` | path under `/public` | Must be at least 1200×630px. Place images in `/public/images/og/` |

### Gold gradient rule (enforced by design)

`text-gold-gradient` is applied to:
- The hero H1 on each page (one per page, via the `HeroSection` component)
- One H2 per page maximum, as an accent (the `headline` field in one section per page)

Do **not** set gradient text on: body copy, FAQ questions, card descriptions, nav links, button labels, any text under 24px. This fails WCAG contrast and SEO accessibility scores.

### `services.services[]` (ServicesPageContent)

Each service object has an `id` field that must match the HTML anchor used in navigation:

| id value | Nav href target |
|---|---|
| `"web-development"` | `/services#web-development` |
| `"seo"` | `/services#seo` |
| `"content-writing"` | `/services#content-writing` |
| `"graphic-design"` | `/services#graphic-design` |

If you rename or add a service, update: the `id`, the `footer.servicesLinks` array, and the homepage `services.cards[].href`.

### Icon names

Fields typed as `icon: string` expect a valid `lucide-react` icon component name.
Lookup: https://lucide.dev/icons/ — use the PascalCase component name shown, e.g. `"ShieldCheck"`, `"HeartHandshake"`.

---

## portfolio.ts Field Reference

| Field | Type / Constraint | Notes |
|---|---|---|
| `slug` | URL-safe string | Lowercase, hyphens only. Must be unique. Becomes the URL: `/portfolio/<slug>/` |
| `industry` | string | Used for filter pills on `/portfolio`. Keep consistent — don't use "home services" and "Home Services" as two separate values |
| `servicesProvided` | `string[]` | Values should match the service names used in `site-content.ts` exactly |
| `coverImage` | path under `/public` | 16:9, min 1200×675px. Lazy-loaded on list page; `priority` on detail page hero |
| `galleryImages` | `string[]` | 2–6 images. Same sizing rules as `coverImage` |
| `results` | `string[]` | 3–4 items. Quantified outcomes are far more credible than vague claims |
| `liveUrl` | `string \| undefined` | Omit the field entirely (or set `undefined`) if the site isn't publicly accessible |
| `featured` | boolean | Controls homepage appearance. Keep `true` on exactly 3 projects |

### Adding a new project

1. Add images to `/public/images/portfolio/<slug>/`
2. Append a `PortfolioProject` object to the `portfolioProjects` array
3. `generateStaticParams` in `app/portfolio/[slug]/page.tsx` reads this array — no other changes needed

---

## blog-posts.ts Field Reference

| Field | Type / Constraint | Notes |
|---|---|---|
| `slug` | URL-safe string | Must match the `.mdx` filename without extension. Becomes: `/blog/<slug>/` |
| `excerpt` | < 160 chars | Used as meta description and card preview text. Write it as a standalone sentence |
| `coverImage` | path under `/public` | 16:9, min 1200×675px |
| `date` | ISO 8601 (`"YYYY-MM-DD"`) | Controls sort order and the displayed date. Do not use relative dates |
| `readingTime` | string | Format: `"N min read"`. Compute with the `reading-time` npm package or estimate manually at ~200 words/min |
| `tags` | `string[]` | Used for filter pills and related post matching. Keep consistent casing |
| `mdxFile` | filename with `.mdx` | Must exist in `/content/blog-mdx/`. The renderer does a dynamic import of this file |

### Sort order

`blogPosts` array is sorted at render time, newest-first, by the `date` field. Insertion order in the array does not matter.

---

## MDX Post Body Reference

### How MDX is rendered

Posts are rendered via `@next/mdx` dynamic import in `app/blog/[slug]/page.tsx`:

```ts
const { default: PostContent } = await import(`@/content/blog-mdx/${post.mdxFile}`);
```

The `useMDXComponents` function in `mdx-components.tsx` maps each HTML element to a styled component. To change how a heading or paragraph looks in blog posts, edit `mdx-components.tsx` — not the MDX files.

### Frontmatter pattern

`@next/mdx` does not support YAML frontmatter by default. Instead, metadata is exported as a named JS export at the top of each `.mdx` file:

```mdx
export const metadata = {
  title: "Post Title",
  date: "2026-04-01",
};
```

The canonical metadata (title, excerpt, author, tags, etc.) lives in `blog-posts.ts`. The `export const metadata` in the `.mdx` is a convenience for any tooling that reads the file directly; the site builds from `blog-posts.ts`.

### Supported MDX syntax

| Syntax | Rendered as |
|---|---|
| `# H1` | Styled H1 (avoid in posts — the page template renders the title as H1 already) |
| `## H2` | Styled section heading |
| `### H3` | Styled subsection heading |
| `**bold**` | Bold |
| `_italic_` | Italic |
| `[text](url)` | Gold underline link |
| `` `inline code` `` | Dark background, gold text |
| ` ```lang ` | Syntax-highlighted code block (rehype-pretty-code, theme: one-dark-pro) |
| `> quote` | Gold left border blockquote |
| `- item` | Unordered list |
| `1. item` | Ordered list |
| `---` | Horizontal rule / section divider |
| `\| col \| col \|` | Table |
| `![alt](path)` | Responsive next/image (use paths under `/public`) |

### Relative links inside posts

Link to other pages on the site using root-relative paths:

```mdx
[book a call](/contact)
[our SEO service](/services#seo)
```

Do not use absolute URLs for internal links — they will break if the domain changes.

---

## Image Conventions

| Context | Location | Min size | Aspect ratio |
|---|---|---|---|
| OG images | `/public/images/og/` | 1200×630px | 1.91:1 |
| Blog covers | `/public/images/blog/<slug>/cover.jpg` | 1200×675px | 16:9 |
| Portfolio covers | `/public/images/portfolio/<slug>/cover.jpg` | 1200×675px | 16:9 |
| Portfolio gallery | `/public/images/portfolio/<slug>/gallery-N.jpg` | 1200×675px | 16:9 |
| Author avatars | `/public/images/authors/<name>.jpg` | 200×200px | 1:1 |
| Team avatars | `/public/images/about/<name>.jpg` | 200×200px | 1:1 |

All images are served via `next/image` with `unoptimized: true` (required for static export).
Compress all images before adding them: target < 200KB per image. Use WebP where possible.

### SVG placeholder assets

The following assets currently ship as SVGs with placeholder initials (`"YA"`). Replace them with real branded files before launch:

- `/public/favicon.svg` (32×32 viewport)
- `/public/icon-192.svg` → replace with `icon-192.png` at exactly 192×192px
- `/public/icon-512.svg` → replace with `icon-512.png` at exactly 512×512px
- `/public/apple-touch-icon.svg` → replace with `apple-touch-icon.png` at exactly 180×180px
- `/public/images/og/*.svg` → replace with PNG files at 1200×630px

OG images **must** be raster (PNG/JPG), not SVG. Social media crawlers do not reliably render SVG OG images. Update the `ogImage` paths in `/content/site-content.ts` after replacing.

---

## Build Pipeline

`npm run build` runs three steps in sequence:

```
node scripts/generate-rss.mjs   →  writes public/rss.xml
next build                       →  compiles + exports all pages to /out
next-sitemap                     →  writes out/sitemap.xml and out/robots.txt
```

`generateStaticParams` in `app/blog/[slug]/page.tsx` and `app/portfolio/[slug]/page.tsx` reads `blogPosts` and `portfolioProjects` at build time. Adding or removing entries in those arrays automatically adds or removes pages in the output — no other changes needed.

The sitemap (`/out/sitemap.xml`) is regenerated on each build. It uses the `SITE_URL` environment variable; this must be set correctly before building for production.

---

## Adding a New Tag or Filter

Blog post filter pills and portfolio industry filters are derived automatically from the data arrays — there is no hardcoded tag list.

**To add a new blog tag:** Add the tag string to the `tags` array of a `BlogPost` in `blog-posts.ts`. The filter pill appears on the `/blog` page on the next build. Use consistent casing across posts — `"Local SEO"` and `"local seo"` are treated as different tags.

**To add a new portfolio industry filter:** Set the `industry` field on a `PortfolioProject` in `portfolio.ts`. The filter pill appears on the `/portfolio` page automatically. Same casing rule applies.

---

## Adding Pagination When Blog Posts Exceed 6

The `/blog` page currently renders all posts with client-side filtering and no pagination. When the post count grows beyond ~8, add pagination:

1. Decide on a page size (e.g. 6 posts per page).
2. In `app/blog/page.tsx`, slice `blogPosts` by page and pass `totalPages` to the filter component.
3. In `app/blog/BlogFilter.tsx`, add page state and `prev` / `next` controls.
4. For static export, generate each page as `app/blog/page/[page]/page.tsx` with `generateStaticParams` returning `[{ page: "1" }, { page: "2" }, ...]`.

---

## Rebuild After Content Changes

The site is statically exported. After any content change:

```bash
npm run build   # regenerates /out with all static pages
```
