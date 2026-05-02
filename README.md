# Agency Website

A production-ready marketing agency website built with Next.js 16, TypeScript, Tailwind CSS v4, and MDX. Statically exported — deploy anywhere that serves HTML files.

---

## Tech Stack

| Technology | Version | Purpose |
|---|---|---|
| Next.js | 16.2.4 | App Router, static export, MDX pages |
| React | 19.2.4 | UI rendering |
| TypeScript | ^5 | Type safety |
| Tailwind CSS | ^4 | Utility-first styling |
| MDX (`@next/mdx`) | ^16.2.4 | Blog post authoring |
| Framer Motion | ^12 | Page animations |
| next-sitemap | ^4.2.3 | sitemap.xml + robots.txt generation |
| lucide-react | ^1.8 | Icon set |
| rehype-pretty-code | ^0.14 | Syntax-highlighted code blocks (one-dark-pro) |

---

## Prerequisites

- **Node.js** ≥ 18 (check with `node -v`)
- **npm** ≥ 9 (bundled with Node 18+)
- **git**

---

## Installation

```bash
git clone <repo-url> agency-website
cd agency-website
npm install
```

Copy the environment file:

```bash
cp .env.example .env.local
```

Edit `.env.local` and set `SITE_URL` to your live domain (or leave it as `https://example.com` for local development).

---

## Development

```bash
npm run dev
```

Opens at [http://localhost:3000](http://localhost:3000) with hot reload.

**Notes:**
- Turbopack is the default dev bundler in Next.js 16. If you see unusual HMR behaviour, try clearing `.next/` and restarting.
- Dynamic `[slug]` routes (blog posts, portfolio projects) that reference a slug not in the data arrays will throw a runtime error in dev mode. This is a Turbopack quirk — the production build is fine because `generateStaticParams` pre-renders only valid slugs.
- If port 3000 is in use: `npm run dev -- -p 3001`

---

## Building for Production

```bash
npm run build
```

This runs three steps in sequence:

1. `node scripts/generate-rss.mjs` — writes `public/rss.xml`
2. `next build` — compiles and exports all pages to `/out`
3. `next-sitemap` — writes `out/sitemap.xml` and `out/robots.txt`

The `/out` directory contains a fully static site — no Node.js server required to host it.

**Verify the output:**

```
out/
  index.html
  blog/
  portfolio/
  services/
  contact/
  about/
  sitemap.xml
  robots.txt
  rss.xml
```

**Before building for real deployment**, make sure `SITE_URL` in `.env.local` is set to your actual live domain. The sitemap and canonical tags use this value.

---

## Deployment

### Vercel (recommended)

**Option A — CLI:**

```bash
npm i -g vercel
vercel login
vercel --prod
```

**Option B — GitHub integration:**

1. Push the repo to GitHub.
2. Go to [vercel.com](https://vercel.com), click **Add New Project**, and import the repo.
3. In **Build & Development Settings**, Vercel auto-detects Next.js.
4. Add environment variables (see below) in the Vercel dashboard under **Settings → Environment Variables**.
5. Deploy.

### Netlify

1. Run `npm run build` locally (or configure Netlify to run it).
2. **Drag-and-drop:** Drag the `/out` folder onto [app.netlify.com/drop](https://app.netlify.com/drop).
3. **Git-based:** Connect the repo in Netlify. Set **Build command** to `npm run build` and **Publish directory** to `out`. Add env vars under **Site settings → Environment variables**.

### Cloudflare Pages

```bash
npm install -g wrangler
wrangler pages deploy out --project-name agency-website
```

Or connect the GitHub repo in the Cloudflare dashboard with build command `npm run build` and output directory `out`.

### Environment Variables Required

| Variable | Description |
|---|---|
| `SITE_URL` | Your live domain, no trailing slash — e.g. `https://youragency.com`. Used in sitemap, robots.txt, and canonical tags. |
| `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` | Web3Forms access key for the contact form |

---

## Content Management

All content lives in `/content/`. No component contains hardcoded copy.

### Edit page copy

Open `/content/site-content.ts`. Every string on every page — headings, body text, button labels, FAQ answers, social links — is in this file.

### Add a portfolio project

1. Add images to `/public/images/portfolio/<slug>/` (cover + gallery, 16:9, min 1200×675px)
2. Append a `PortfolioProject` object to the array in `/content/portfolio.ts`
3. Run `npm run build` — the detail page is generated automatically

### Add a blog post

1. Copy `/content/blog-mdx/BLOG_POST_TEMPLATE.mdx` → rename to `your-slug.mdx`
2. Write the post in MDX
3. Add an entry to the `blogPosts` array in `/content/blog-posts.ts`
4. Add a cover image to `/public/images/blog/<slug>/cover.jpg`
5. Run `npm run build`

For non-technical writers: see `/content/WRITER_GUIDE.md` (step-by-step, no code required).

For the full technical reference (interfaces, MDX syntax, image conventions): see `/content/CONTENT_GUIDE.md`.

---

## Branding Replacement Checklist

The template ships with placeholder branding. Before launch, replace:

| Placeholder | Where to change |
|---|---|
| `"YourAgency"` (agency name) | `siteContent.agencyName` in `site-content.ts` |
| `https://example.com` (site URL) | `siteContent.siteUrl` in `site-content.ts` + `SITE_URL` env var |
| `hello@agency.com` (contact email) | `siteContent.footer.contactEmail` |
| Social link URLs | `siteContent.footer.socialLinks` |
| Team members (Alex Rivera, Jordan Lee, Casey Morgan) | `siteContent.about.team.members` + avatar SVGs in `/public/images/about/` |
| Portfolio placeholder projects | `content/portfolio.ts` + real screenshots in `/public/images/portfolio/` |
| Favicon / icons (`"YA"` placeholder) | `/public/favicon.ico`, `favicon.svg`, `icon-192.svg`, `icon-512.svg`, `apple-touch-icon.svg` |
| OG images | `/public/images/og/*.svg` → replace with branded 1200×630 PNG files |

See `LAUNCH_CHECKLIST.md` at the project root for the complete pre-launch checklist.

---

## Third-Party Integrations

These are stubbed out and must be wired up before launch:

| Integration | Status | Where |
|---|---|---|
| **Web3Forms** (contact form) | Wired — needs access key | Set `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` (see setup below) |
| **Newsletter provider** (ConvertKit / Mailchimp / Buttondown) | Stub — returns `{ ok: true }` | `/app/api/newsletter/route.ts` |
| **Google Analytics / Plausible** | Not installed | Add script tag to `/app/layout.tsx` |
| **Calendly** (contact page) | Placeholder div | `/app/contact/page.tsx` — replace the dashed-border div with your embed code |

**Web3Forms setup:**

1. Visit [web3forms.com](https://web3forms.com)
2. Enter your business email and click **Create Access Key**
3. Copy the key from the email Web3Forms sends you
4. Add to your hosting platform's env vars and to `.env.local`: `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=your_key_here`
5. Deploy and test by submitting the contact form — submissions arrive directly in your inbox

---

## Project Structure

```
agency-website/
├── app/                        # Next.js App Router pages
│   ├── page.tsx                # Homepage
│   ├── layout.tsx              # Root layout (fonts, metadata, nav, footer)
│   ├── not-found.tsx           # 404 page
│   ├── blog/
│   │   ├── page.tsx            # Blog list page
│   │   └── [slug]/page.tsx     # Blog post detail
│   ├── portfolio/
│   │   ├── page.tsx            # Portfolio grid
│   │   └── [slug]/page.tsx     # Project detail
│   ├── services/page.tsx
│   ├── contact/page.tsx
│   ├── about/page.tsx
│   └── api/
│       ├── contact/route.ts    # Contact form stub
│       └── newsletter/route.ts # Newsletter signup stub
├── components/
│   ├── sections/               # Full-width page sections (Hero, CTA, FAQ, etc.)
│   ├── blog/                   # Blog-specific components (card, TOC, share buttons)
│   ├── portfolio/              # Portfolio card component
│   └── ui/                     # Reusable primitives (Button, Card, Input, Badge, etc.)
├── content/
│   ├── site-content.ts         # All page copy — edit here for text changes
│   ├── portfolio.ts            # Portfolio project data
│   ├── blog-posts.ts           # Blog post metadata
│   ├── blog-mdx/               # MDX post bodies + template
│   ├── CONTENT_GUIDE.md        # Technical content reference
│   └── WRITER_GUIDE.md         # Non-technical editor guide
├── lib/
│   ├── blog.ts                 # Blog data helpers (client-safe)
│   ├── blog-server.ts          # Blog helpers that read the filesystem
│   ├── reading-time.ts         # Reading time calculation
│   ├── icons.ts                # Lucide icon registry
│   └── utils.ts                # clsx / tailwind-merge helper
├── public/
│   ├── images/                 # Static images (blog, portfolio, OG, about)
│   ├── favicon.ico / favicon.svg
│   ├── icon-192.svg / icon-512.svg
│   ├── apple-touch-icon.svg
│   ├── manifest.json
│   └── rss.xml                 # Generated at build time
├── scripts/
│   └── generate-rss.mjs        # RSS feed generator (runs before next build)
├── mdx-components.tsx          # MDX → styled component mappings
├── next.config.ts              # Next.js config (static export, MDX, Turbopack plugins)
├── next-sitemap.config.js      # Sitemap + robots.txt config
├── .env.example                # Environment variable template
├── LAUNCH_CHECKLIST.md         # Pre-launch checklist
└── tsconfig.json
```

---

## Troubleshooting

**Invalid slug runtime error in dev mode**
Dynamic routes for slugs not present in the data arrays throw in Turbopack dev mode. Navigate only to valid URLs. Production builds pre-render only valid slugs — this is not a production issue.

**"Port 3000 in use"**
```bash
npm run dev -- -p 3001
```

**Build fails — TypeScript errors**
Run `npx tsc --noEmit` to see all type errors before building. Fix them before running `npm run build`.

**MDX import error / blank blog post**
Check that the `mdxFile` value in `blog-posts.ts` exactly matches the `.mdx` filename in `/content/blog-mdx/` (case-sensitive on Linux/macOS).

**Sitemap shows `example.com` after deployment**
Set `SITE_URL` in your hosting platform's environment variables and redeploy. The sitemap is generated at build time from this variable.

**`npm run build` fails with "SITE_URL is not set"**
Create `.env.local` from `.env.example` and fill in `SITE_URL`.

---

## License

All Rights Reserved. This codebase is proprietary — do not redistribute.
