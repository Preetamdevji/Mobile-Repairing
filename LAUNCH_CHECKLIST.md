# Launch Checklist

Run through this list before going live. Every item marked with a page/file reference links to where the change is made.

---

## Branding

- [ ] Replace `"YourAgency"` with real agency name → `siteContent.agencyName` in `/content/site-content.ts`
- [ ] Update `siteContent.tagline` with final one-liner copy
- [ ] Set `SITE_URL` env var to real domain (e.g. `https://youragency.com`) in your hosting platform + in `.env.local`
- [ ] Update `siteContent.siteUrl` to match `SITE_URL`
- [ ] Replace `hello@agency.com` with real email → `siteContent.footer.contactEmail`
- [ ] Update all social link URLs to real handles → `siteContent.footer.socialLinks`

## Team

- [ ] Replace placeholder team members (Alex Rivera, Jordan Lee, Casey Morgan) → `siteContent.about.team.members` in `/content/site-content.ts`
- [ ] Replace team avatar SVGs with real headshots in `/public/images/about/` (200×200px, 1:1 ratio)

## Portfolio

- [ ] Replace 3 placeholder portfolio projects with real client work → `/content/portfolio.ts`
- [ ] Add real cover + gallery images to `/public/images/portfolio/<slug>/` (1200×675px, 16:9)
- [ ] Add real `liveUrl` values to portfolio projects (currently `undefined`)
- [ ] Confirm exactly 3 projects have `featured: true` for homepage section

## Blog

- [ ] Replace or update 3 placeholder blog posts with real content
- [ ] Replace placeholder cover images in `/public/images/blog/`
- [ ] Verify all `mdxFile` values in `blog-posts.ts` match `.mdx` filenames exactly

## Visual Identity

- [ ] Replace favicon/icons — currently show `"YA"` placeholder initials:
  - `/public/favicon.ico`
  - `/public/favicon.svg`
  - `/public/icon-192.svg`
  - `/public/icon-512.svg`
  - `/public/apple-touch-icon.svg`
- [ ] Replace OG images with branded 1200×630 PNG files (SVG originals are placeholders):
  - `/public/images/og/home.svg` → `home.png`
  - `/public/images/og/blog.svg` → `blog.png`
  - `/public/images/og/portfolio.svg` → `portfolio.png`
  - `/public/images/og/services.svg` → `services.png`
  - `/public/images/og/contact.svg` → `contact.png`
  - Update `ogImage` paths in `/content/site-content.ts` to `.png` if renamed

## Third-Party Integrations

- [ ] **Web3Forms contact form** — get access key from [web3forms.com](https://web3forms.com) (enter your email, key arrives by email)
- [ ] Add `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` to your hosting platform's env vars and to `.env.local`
- [ ] Test contact form on live site — submission arrives in your inbox
- [ ] **Newsletter provider** — replace the stub in `/app/api/newsletter/route.ts` with ConvertKit, Mailchimp, or Buttondown API call, OR remove the newsletter section from `BlogSection.tsx`
- [ ] **Calendly embed** — replace the placeholder dashed box on `/app/contact/page.tsx` with your real Calendly embed code
- [ ] **Google Analytics / Plausible** — add script tag to `/app/layout.tsx` if tracking is wanted

## Legal Pages

- [ ] Create `/app/privacy-policy/page.tsx` with real policy content, OR remove the footer links to `/privacy-policy` and `/terms` from `siteContent.footer.companyLinks`
- [ ] Create `/app/terms/page.tsx`, OR remove the footer link

## Build Verification

- [ ] Run `npm run build` locally — zero errors, zero warnings
- [ ] Open `/out/sitemap.xml` and confirm it shows your real domain (not `example.com`)
- [ ] Open `/out/robots.txt` and confirm `Sitemap:` line shows your real domain
- [ ] Open `/out/rss.xml` and confirm channel `<link>` shows your real domain

## Deployment

- [ ] Deploy to Vercel / Netlify / Cloudflare Pages (see `README.md` for instructions)
- [ ] Confirm the live site loads at your domain over HTTPS
- [ ] Test all navigation links on the live site
- [ ] Verify the 404 page renders at `/some-random-url`

## SEO & Search Indexing

- [ ] Submit `sitemap.xml` to [Google Search Console](https://search.google.com/search-console)
- [ ] Submit `sitemap.xml` to [Bing Webmaster Tools](https://www.bing.com/webmasters)
- [ ] Test OG previews:
  - [LinkedIn Post Inspector](https://www.linkedin.com/post-inspector/)
  - [Twitter Card Validator](https://cards-dev.twitter.com/validator)
  - [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)

## Quality Assurance

- [ ] Run Lighthouse audit on the deployed site — target 90+ for Performance, Accessibility, Best Practices, SEO
- [ ] Test contact form end-to-end (submit a real message and confirm email delivery)
- [ ] Test newsletter signup end-to-end
- [ ] Check all internal links (no dead links)
- [ ] Check the site on mobile (iPhone Safari and Android Chrome at minimum)
- [ ] Check the site in Firefox (in addition to Chrome)
