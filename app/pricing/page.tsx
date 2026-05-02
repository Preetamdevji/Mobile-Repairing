import type { Metadata } from "next";
import Link from "next/link";
import { CTABanner } from "@/components/sections";
import { PricingMatrixSection } from "@/components/sections/PricingMatrixSection";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";

const { pricing, agencyName, siteUrl } = siteContent;

export const metadata: Metadata = {
  title: pricing.meta.title,
  description: pricing.meta.description,
  alternates: { canonical: `${siteUrl}/pricing` },
  openGraph: {
    title: pricing.meta.title,
    description: pricing.meta.description,
    url: `${siteUrl}/pricing`,
    images: [{ url: pricing.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: pricing.meta.title,
    description: pricing.meta.description,
    images: [pricing.meta.ogImage],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Pricing", item: `${siteUrl}/pricing` },
  ],
};

export default function PricingPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section
        className="relative py-16 lg:py-24 overflow-hidden"
        aria-labelledby="pricing-hero-heading"
      >
        <div
          className="absolute inset-x-0 top-0 h-[400px] pointer-events-none"
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(ellipse 60% 50% at 50% 0%, rgba(59,130,246,0.07) 0%, transparent 100%)",
          }}
        />

        <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link href="/" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--color-text-body)]" aria-current="page">Pricing</li>
            </ol>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <FadeIn>
              <h1
                id="pricing-hero-heading"
                className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4"
              >
                {pricing.hero.headline}
              </h1>
              <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
                {pricing.hero.subheadline}
              </p>
            </FadeIn>

            {/* Quick-jump links */}
            <FadeIn delay={0.08}>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {pricing.categories.map((cat) => (
                  <a
                    key={cat.id}
                    href={`#${cat.id}`}
                    className="px-3 py-2 text-sm rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)] hover:text-white hover:border-[var(--color-brand-primary)]/40 transition-colors text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                  >
                    {cat.title}
                  </a>
                ))}
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Quote Calculator */}
      <section className="pb-8" aria-label="Quick quote">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <QuoteCalculator />
          </FadeIn>
        </div>
      </section>

      {/* Pricing Matrix */}
      <PricingMatrixSection
        categories={pricing.categories}
        disclaimer={pricing.disclaimer}
      />

      {/* CTA */}
      <CTABanner content={pricing.ctaBanner} />
    </>
  );
}
