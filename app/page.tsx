import type { Metadata } from "next";
import {
  BlogSection,
  CTABanner,
  FAQSection,
  FeaturedPortfolio,
  HeroSection,
  ProcessSection,
  ServicesSection,
  StatsSection,
  WhyUsSection,
} from "@/components/sections";
import { siteContent } from "@/content/site-content";

const { home, agencyName, siteUrl } = siteContent;

// ─── Page metadata ─────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: home.meta.title,
  description: home.meta.description,
  alternates: {
    canonical: siteUrl,
  },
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

// ─── JSON-LD structured data ────────────────────────────────────────────────
// Full schema helpers are wired in Step 10 (SEO setup).
// These stubs ensure the page renders valid JSON-LD from day one.

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: agencyName,
  url: siteUrl,
  logo: `${siteUrl}/images/logo.png`,
  contactPoint: {
    "@type": "ContactPoint",
    email: siteContent.footer.contactEmail,
    contactType: "customer support",
    areaServed: "US",
    availableLanguage: "English",
  },
};

const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: agencyName,
  url: siteUrl,
  description: home.meta.description,
  areaServed: {
    "@type": "Country",
    name: "United States",
  },
  priceRange: "$$",
  serviceType: [
    "Website Development",
    "Search Engine Optimization",
    "Content Writing",
    "Graphic Design",
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: home.faq.items.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

// ─── Page component ─────────────────────────────────────────────────────────

export default function HomePage() {
  return (
    <>
      {/* Structured data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Page sections — order matches spec exactly */}
      <HeroSection />
      <StatsSection />
      <ServicesSection />
      <FeaturedPortfolio />
      <WhyUsSection />
      <ProcessSection />
      <BlogSection />
      <FAQSection />
      <CTABanner content={home.ctaBanner} />
    </>
  );
}
