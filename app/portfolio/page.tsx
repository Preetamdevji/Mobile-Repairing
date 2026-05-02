import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { CTABanner } from "@/components/sections";
import { FadeIn } from "@/components/ui";
import { siteContent } from "@/content/site-content";
import { PortfolioGrid } from "./PortfolioGrid";

const { portfolio, agencyName, siteUrl } = siteContent;

// ─── Metadata ──────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: portfolio.meta.title,
  description: portfolio.meta.description,
  alternates: { canonical: `${siteUrl}/portfolio` },
  openGraph: {
    title: portfolio.meta.title,
    description: portfolio.meta.description,
    url: `${siteUrl}/portfolio`,
    images: [{ url: portfolio.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: portfolio.meta.title,
    description: portfolio.meta.description,
    images: [portfolio.meta.ogImage],
  },
};

// ─── Structured data ───────────────────────────────────────────────────────

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Portfolio", item: `${siteUrl}/portfolio` },
  ],
};

// ─── Page ──────────────────────────────────────────────────────────────────

export default function PortfolioPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="portfolio-hero-heading"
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
          {/* Breadcrumb */}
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
                Portfolio
              </li>
            </ol>
          </nav>

          <FadeIn className="max-w-[720px]">
            <h1
              id="portfolio-hero-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-6"
            >
              {portfolio.hero.headline}
            </h1>
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              {portfolio.hero.subheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Filter + Grid ─────────────────────────────────────────────────── */}
      <section className="pb-20 lg:pb-28" aria-label="Portfolio projects">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/*
            useSearchParams() inside PortfolioGrid requires a Suspense boundary.
            The fallback skeleton maintains layout height while the client
            JS bundle loads and hydrates.
          */}
          <Suspense
            fallback={
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {Array.from({ length: 3 }).map((_, i) => (
                  <div
                    key={i}
                    className="aspect-video rounded-[var(--radius-card)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] animate-pulse"
                  />
                ))}
              </div>
            }
          >
            <PortfolioGrid />
          </Suspense>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <CTABanner content={portfolio.ctaBanner} />
    </>
  );
}
