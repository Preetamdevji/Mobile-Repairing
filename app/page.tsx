import type { Metadata } from "next";
import {
  CTABanner,
  FAQSection,
  HeroSection,
  HoursLocationCard,
  ProcessSection,
  ServicesSection,
  StickyCallButton,
  StatsSection,
  WhyUsSection,
} from "@/components/sections";
import { QuoteCalculator } from "@/components/sections/QuoteCalculator";
import { siteContent } from "@/content/site-content";

const { home, agencyName, siteUrl } = siteContent;

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: { canonical: siteUrl },
  openGraph: {
    title: home.meta.title,
    description: home.meta.description,
    url: siteUrl,
    images: [{ url: home.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: home.meta.title,
    description: home.meta.description,
    images: [home.meta.ogImage],
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": siteUrl,
  name: agencyName,
  url: siteUrl,
  description: home.meta.description,
  telephone: "+15553456789",
  email: "hello@quickfixtech.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "456 Tech Avenue",
    addressLocality: "[City]",
    addressRegion: "TX",
    postalCode: "75001",
    addressCountry: "US",
  },
  priceRange: "$$",
  openingHours: ["Mo-Sa 09:00-20:00", "Su 11:00-18:00"],
  areaServed: { "@type": "City", name: "[City]" },
  serviceType: [
    "Phone Repair",
    "Tablet Repair",
    "Laptop Repair",
    "Computer Repair",
    "Smartwatch Repair",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: home.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: { "@type": "Answer", text: item.answer },
  })),
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Sticky call button — mobile only */}
      <StickyCallButton />

      {/* Hero + QuoteCalculator side-by-side on desktop */}
      <section
        className="relative overflow-hidden"
        aria-label="Hero and quote calculator"
      >
        {/* Background */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          aria-hidden="true"
          style={{
            backgroundImage: "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
            backgroundSize: "36px 36px",
          }}
        />
        <div
          className="absolute inset-x-0 top-0 h-[520px] pointer-events-none"
          aria-hidden="true"
          style={{
            background: "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(59,130,246,0.09) 0%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-bg-primary)] to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-14 items-center">

            {/* Left: Hero text */}
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-6 rounded-full border border-[var(--color-brand-primary)]/20 bg-[var(--color-brand-primary)]/5 text-xs font-medium text-[var(--color-brand-primary)] tracking-wide uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-brand-primary)] animate-pulse" aria-hidden="true" />
                {home.hero.badgeText}
              </div>

              <h1 className="text-brand-gradient [font-family:var(--font-heading)] font-bold text-4xl sm:text-5xl lg:text-6xl leading-[1.1] tracking-tight mb-6">
                {home.hero.headline}
              </h1>

              <p className="text-[var(--color-text-body)] text-lg leading-relaxed mb-8 max-w-[540px]">
                {home.hero.subheadline}
              </p>

              <div className="flex flex-col sm:flex-row items-start gap-4 mb-6">
                <a
                  href={home.hero.primaryCta.href}
                  className="inline-flex items-center justify-center h-12 px-6 rounded-[var(--radius-button)] bg-[var(--color-brand-primary)] text-white font-medium text-base hover:bg-[var(--color-brand-primary-hover)] transition-colors [box-shadow:0_0_24px_rgba(59,130,246,0.25)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                >
                  {home.hero.primaryCta.label}
                </a>
                <a
                  href={home.hero.secondaryCta.href}
                  className="inline-flex items-center justify-center h-12 px-6 rounded-[var(--radius-button)] border border-white/70 text-white font-medium text-base hover:bg-[var(--color-brand-primary)]/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                >
                  {home.hero.secondaryCta.label}
                </a>
              </div>

              <p className="text-xs text-[var(--color-text-muted)]">
                {home.hero.socialProof}
              </p>
            </div>

            {/* Right: Quote Calculator */}
            <div>
              <QuoteCalculator />
            </div>

          </div>
        </div>
      </section>

      <StatsSection />
      <ServicesSection />
      <WhyUsSection />
      <ProcessSection />
      <HoursLocationCard />
      <FAQSection />
      <CTABanner content={home.ctaBanner} />
    </>
  );
}
