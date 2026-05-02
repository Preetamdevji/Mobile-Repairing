/**
 * portfolio.ts — data for all portfolio projects.
 *
 * Add a new project by appending an object to the `portfolioProjects` array.
 * The slug must be URL-safe (lowercase, hyphens only) and unique.
 * Image paths are relative to /public.
 *
 * featured: true  → appears on the homepage Featured Portfolio section (keep to 3 max).
 * featured: false → appears only on /portfolio listing.
 */

export interface PortfolioProject {
  /** Displayed title of the project */
  title: string;
  /** URL slug, e.g. "smiths-plumbing" → /portfolio/smiths-plumbing/ */
  slug: string;
  /** Client's business name */
  clientName: string;
  /** Industry category — used for the filter pills on /portfolio */
  industry: string;
  /** Services we delivered on this project */
  servicesProvided: string[];
  /** Hero / card image — 16:9, min 1200×675px, place in /public/images/portfolio/ */
  coverImage: string;
  /** Additional project images for the gallery — same sizing rules as coverImage */
  galleryImages: string[];
  /** One paragraph describing the client's problem before we engaged */
  challenge: string;
  /** One paragraph describing our approach and what we built */
  solution: string;
  /** 3–4 bullet strings with concrete, quantified outcomes where possible */
  results: string[];
  /** Optional — only include if the site is publicly accessible */
  liveUrl?: string;
  /** Technologies / tools used */
  techStack: string[];
  /** true = shown in homepage Featured section (keep ≤ 3) */
  featured: boolean;
  /**
   * Project type: 'sample' for concept/demo work,
   * 'case-study' for real completed client work.
   * Drives the badge on portfolio listing and disclaimer on detail pages.
   */
  projectType: "sample" | "case-study";
  /**
   * Optional ISO 8601 date (YYYY-MM-DD) of project completion.
   * Used to sort case studies newest-first within the listing.
   */
  completedDate?: string;
}

export const portfolioProjects: PortfolioProject[] = [
  {
    title: "Multi-Location Dental Practice — Concept Website & Local SEO",
    slug: "bright-smile-dental",
    clientName: "Sample Project",
    industry: "Dental",
    servicesProvided: ["Website Development", "Local SEO", "Content Writing"],
    coverImage: "/images/portfolio/bright-smile-dental/original-cover.png",
    galleryImages: [
      "/images/portfolio/bright-smile-dental/original-gallery-1.png",
      "/images/portfolio/bright-smile-dental/original-gallery-2.png",
      "/images/portfolio/bright-smile-dental/original-gallery-3.png",
    ],
    challenge:
      "Most multi-location dental practices have outdated, templated websites that fail to differentiate between locations and don't rank for high-intent local searches like 'dentist near me' or 'emergency dental clinic [city]'. This concept project demonstrates our approach to a fictional 3-location dental group needing cohesive branding, location-specific landing pages, and HIPAA-aware appointment booking flows.",
    solution:
      "We designed a complete brand system, built a Next.js website with location-specific landing pages targeting city-level keywords, integrated online appointment scheduling, and created patient-focused content addressing common dental concerns. The design demonstrates HIPAA-aware patterns, accessibility-first principles, and Google Local Pack optimization for each clinic location.",
    results: [
      "Demonstrates location-specific landing pages with city-level keyword targeting",
      "Showcases HIPAA-aware appointment booking flow and patient privacy patterns",
      "Built with Next.js, TypeScript, and Tailwind for production-grade performance",
      "Demonstrates Google Local Pack optimization across multiple practice locations",
    ],
    liveUrl: 'https://dental-website-gamma-three.vercel.app/',
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Web3Forms"],
    featured: true,
    projectType: "sample",
  },
  {
    title: "Mobile Repair Shop — Concept Website & Conversion Funnel",
    slug: "quickfix-mobile-repair",
    clientName: "Sample Project",
    industry: "Mobile Repair",
    servicesProvided: ["Website Development", "Local SEO", "Conversion Optimization"],
    coverImage: "/images/portfolio/quickfix-mobile-repair/cover.svg",
    galleryImages: [
      "/images/portfolio/quickfix-mobile-repair/gallery-1.svg",
      "/images/portfolio/quickfix-mobile-repair/gallery-2.svg",
      "/images/portfolio/quickfix-mobile-repair/gallery-3.svg",
    ],
    challenge:
      "Mobile repair shops compete on speed, price, and trust — but most have either no website or a one-page placeholder that doesn't convert. Customers searching 'iPhone screen repair near me' need instant clarity on pricing, turnaround, and walk-in vs appointment options. This concept project demonstrates our approach to a fictional repair shop that needed a transparent pricing page, instant quote tool, and trust-building local SEO.",
    solution:
      "We built a Next.js website with a transparent pricing matrix (device × service combinations), instant quote calculator, walk-in availability indicator, and review showcase pulled from Google Business Profile. The site demonstrates conversion-focused design patterns: above-fold quote tool, trust signals every section, and click-to-call buttons optimized for mobile users searching from a broken phone.",
    results: [
      "Demonstrates conversion-focused design with above-fold quote calculator",
      "Showcases mobile-optimized UX (click-to-call, fast load on cellular)",
      "Built-in pricing transparency reduces friction for price-sensitive customers",
      "Demonstrates Google Business Profile + review schema integration",
    ],
    liveUrl: undefined,
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Google Business API"],
    featured: true,
    projectType: "sample",
  },
  {
    title: "Specialty Coffee Shop — Concept Website & Brand Identity",
    slug: "roasted-and-co-cafe",
    clientName: "Sample Project",
    industry: "Coffee & Hospitality",
    servicesProvided: ["Website Development", "Brand Identity", "Content Writing"],
    coverImage: "/images/portfolio/roasted-and-co-cafe/coffee-cover.png",
    galleryImages: [
      "/images/portfolio/roasted-and-co-cafe/gallery-1.png",
      "/images/portfolio/roasted-and-co-cafe/gallery-2.png",
      "/images/portfolio/roasted-and-co-cafe/gallery-3.png",
    ],
    challenge:
      "Specialty coffee shops live and die by atmosphere, story, and community — yet most rely on Instagram alone for discovery, missing the chance to capture customers searching 'best coffee near me' or 'coffee shop with WiFi'. This concept project demonstrates our approach to a fictional independent cafe that needed a website matching the warmth of their physical space: menu, story, hours, location, and event listings — without sacrificing performance.",
    solution:
      "We designed a brand identity rooted in the cafe's neighborhood character, built a Next.js website featuring an editorial-style menu, founder story, embedded Google Maps directions, weekly events calendar, and a newsletter signup for regulars. The design demonstrates lifestyle/hospitality patterns: large editorial photography, generous whitespace, and a warm color palette while maintaining 95+ Lighthouse Performance.",
    results: [
      "Demonstrates lifestyle/hospitality design patterns for indie cafes",
      "Showcases editorial menu layout with seasonal rotation patterns",
      "Built-in events calendar drives repeat visits and local engagement",
      "Demonstrates local SEO targeting 'coffee shop [neighborhood]' queries",
    ],
    liveUrl: "https://coffee-shop-topaz-psi.vercel.app/",
    techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Google Maps API", "Web3Forms"],
    featured: true,
    projectType: "sample",
  },
];

export function isSample(project: PortfolioProject): boolean {
  return project.projectType === "sample";
}

export function isCaseStudy(project: PortfolioProject): boolean {
  return project.projectType === "case-study";
}
