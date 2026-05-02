# Content Guide — For Non-Technical Editors

This guide is for adding or editing content on the [AGENCY_NAME] website.
You do not need to understand code. You only need to edit two types of files:
plain-text `.mdx` files (for blog posts) and one `.ts` file (for blog post metadata).

For a technical architecture reference, see WRITER_GUIDE.md.

---

## How to Add a New Blog Post

### Step 1 — Create the post file

1. Go to the folder `/content/blog-mdx/`
2. Copy the file `BLOG_POST_TEMPLATE.mdx`
3. Rename it using your post's slug (see "What is a slug?" below)
   - Example: `how-to-get-more-google-reviews.mdx`

### Step 2 — Write your post

Open your new `.mdx` file in any text editor.

At the top, update the title and date:
```
export const metadata = {
  title: "How to Get More Google Reviews for Your Business",
  date: "2026-05-10",
};
```

Then write your post below that. The file uses Markdown formatting:

```
## This is a Section Heading

This is a paragraph. You can make text **bold** or _italic_.

- Bullet item one
- Bullet item two

1. Numbered step one
2. Numbered step two
```

### Step 3 — Add the post to the index

Open `/content/blog-posts.ts` in a text editor.

Find the `blogPosts` array and add a new entry at the top (so it appears first as the newest post):

```
{
  title: "How to Get More Google Reviews for Your Business",
  slug: "how-to-get-more-google-reviews",
  excerpt: "Google reviews directly affect your local ranking. Here are five ways to get more of them without violating Google's policies.",
  coverImage: "/images/blog/how-to-get-more-google-reviews/cover.jpg",
  date: "2026-05-10",
  author: agencyAuthor,
  readingTime: "5 min read",
  tags: ["SEO", "Local SEO", "Reviews"],
  mdxFile: "how-to-get-more-google-reviews.mdx",
},
```

### Step 4 — Add the cover image

1. Create a folder: `/public/images/blog/your-post-slug/`
2. Add a file named `cover.jpg` (minimum 1200×675 pixels)
3. Keep the file size under 200KB — compress it at squoosh.app if needed

### Step 5 — Rebuild the site

Ask your developer to run `npm run build`. The post will appear automatically.

---

## What Is a Slug?

A slug is the URL-friendly version of your post title. Rules:
- Lowercase only
- Replace spaces with hyphens
- No special characters (no `?`, `!`, `&`, etc.)
- Keep it short (5–8 words is ideal)

| Post title | Slug |
|---|---|
| How to Get More Google Reviews | `how-to-get-more-google-reviews` |
| 5 Ways to Speed Up Your Website | `5-ways-to-speed-up-your-website` |
| Local SEO in 2026: The Complete Guide | `local-seo-guide-2026` |

---

## SEO Checklist for Every Post

Before publishing, confirm:

- [ ] **Title is under 60 characters** (count at charactercounter.com)
- [ ] **Excerpt is under 160 characters** — this appears in Google search results
- [ ] **Primary keyword appears in the title**
- [ ] **Primary keyword appears in the first paragraph** of the post body
- [ ] **Every image has a description** (the `alt` text in image syntax: `![description here](path)`)
- [ ] **At least one internal link** to another page on the site (e.g., `[our SEO service](/services#seo)`)
- [ ] **Post is at least 800 words** — short posts rarely rank
- [ ] **Date is accurate** — use today's date in `YYYY-MM-DD` format

---

## Markdown Syntax Cheatsheet

```
# Heading 1       ← Don't use this — the page template adds the H1 automatically
## Heading 2      ← Use these for main sections
### Heading 3     ← Use for subsections

**bold text**
_italic text_
~~strikethrough~~

[Link text](https://example.com)          ← external link
[Link text](/services#seo)                ← internal link

![Image description](path/to/image.jpg)  ← image

> This is a blockquote

- Bullet one
- Bullet two

1. Step one
2. Step two

---                                       ← horizontal divider line

| Column A | Column B |
|---|---|
| Row 1 A  | Row 1 B  |
```

---

## What NOT to Edit

Do not edit these files unless you're comfortable with TypeScript:

- `app/` — page templates
- `components/` — UI components
- `lib/` — utilities
- `next.config.ts` — build configuration
- `tailwind.config.ts` / `globals.css` — design system

Editing those files incorrectly will break the site. Stick to `/content/` for all copy changes.

---

## Editing Existing Page Copy

All page headings, subheadings, body text, button labels, and FAQ answers live in:

`/content/site-content.ts`

Search for the text you want to change, update it, and ask your developer to rebuild.

Every text value marked `[PLACEHOLDER]` needs to be replaced before the site goes live.

---

## How to Add a Real Client Case Study

When you complete real client work, add it to `content/portfolio.ts` with these field choices:

- `projectType: "case-study"` — auto-promotes above sample projects in the listing
- `clientName` — real client business name (with their permission)
- `completedDate` — actual completion date in `YYYY-MM-DD` format
- `liveUrl` — actual live URL (this enables the "Visit Live Site" button)
- `challenge`, `solution`, `results` — real story with real metrics
- `coverImage` — actual screenshot of the live site (1200×675 jpg or webp, not SVG)
- `galleryImages` — 3 actual screenshots showing different sections
- `industry` — match one of: `"Dental"`, `"Mobile Repair"`, `"Chiropractic"`, `"Coffee & Hospitality"` (or add a new one consistently)

Case studies automatically sort above sample projects. Within case studies, the most recently completed (`completedDate` descending) appears first.

When 3+ case studies exist, also update the portfolio hero subheadline — the `// TODO` comment in `site-content.ts` marks the spot.
