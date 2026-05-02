import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { CTABanner, ProcessSection } from "@/components/sections";
import { Button, FadeIn } from "@/components/ui";
import { siteContent } from "@/content/site-content";
import { getIcon } from "@/lib/icons";

const { services, agencyName, siteUrl } = {
  services: siteContent.services,
  agencyName: siteContent.agencyName,
  siteUrl: siteContent.siteUrl,
};

// ─── Metadata ──────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: services.meta.title,
  description: services.meta.description,
  alternates: { canonical: `${siteUrl}/services` },
  openGraph: {
    title: services.meta.title,
    description: services.meta.description,
    url: `${siteUrl}/services`,
    images: [{ url: services.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: services.meta.title,
    description: services.meta.description,
    images: [services.meta.ogImage],
  },
};

// ─── Structured data ───────────────────────────────────────────────────────

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Services", item: `${siteUrl}/services` },
  ],
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  provider: { "@type": "Organization", name: agencyName, url: siteUrl },
  serviceType: services.services.map((s) => s.headline),
  areaServed: { "@type": "Country", name: "United States" },
};

// ─── Page ──────────────────────────────────────────────────────────────────

export default function ServicesPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="services-hero-heading"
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
                Services
              </li>
            </ol>
          </nav>

          <FadeIn className="max-w-[720px]">
            <h1
              id="services-hero-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-6"
            >
              {services.hero.headline}
            </h1>
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              {services.hero.subheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Overview strip — 4 anchor-scroll tiles ────────────────────────── */}
      <section
        className="py-10 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]"
        aria-label="Services overview"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            {services.services.map((service) => {
              const Icon = getIcon(service.icon);
              return (
                <a
                  key={service.id}
                  href={`#${service.id}`}
                  className="group flex flex-col items-center gap-3 p-4 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] text-center transition-all duration-200 hover:border-[var(--color-gold)]/40 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                >
                  {Icon && (
                    <span
                      className="flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)] transition-colors duration-200 group-hover:bg-[var(--color-gold)]/15"
                      aria-hidden="true"
                    >
                      <Icon size={18} />
                    </span>
                  )}
                  <span className="text-sm font-medium text-[var(--color-text-body)] group-hover:text-white transition-colors leading-snug">
                    {service.headline}
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── Service detail sections — alternating L/R layout ─────────────── */}
      <div>
        {services.services.map((service, i) => {
          const Icon = getIcon(service.icon);
          const isEven = i % 2 === 0; // even = text left, odd = text right

          return (
            <section
              key={service.id}
              id={service.id}
              aria-labelledby={`${service.id}-heading`}
              className={`py-20 lg:py-28 ${i % 2 !== 0 ? "bg-[var(--color-bg-secondary)]" : ""}`}
            >
              <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
                <div
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                    !isEven ? "lg:[&>*:first-child]:order-2 lg:[&>*:last-child]:order-1" : ""
                  }`}
                >
                  {/* Text column */}
                  <FadeIn direction={isEven ? "right" : "left"}>
                    <div className="flex flex-col gap-6">
                      {/* Icon + subheadline */}
                      <div className="flex items-center gap-3">
                        {Icon && (
                          <span
                            className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)] shrink-0"
                            aria-hidden="true"
                          >
                            <Icon size={22} />
                          </span>
                        )}
                        <p className="text-sm font-medium text-[var(--color-gold)] uppercase tracking-widest">
                          {service.subheadline}
                        </p>
                      </div>

                      <h2
                        id={`${service.id}-heading`}
                        className="text-gold-gradient [font-family:var(--font-heading)] font-bold"
                      >
                        {service.headline}
                      </h2>

                      <p className="text-[var(--color-text-body)] leading-relaxed">
                        {service.description}
                      </p>

                      {/* What's included */}
                      <div>
                        <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-4">
                          What&apos;s Included
                        </h3>
                        <ul className="space-y-2.5" role="list">
                          {service.features.map((feature) => (
                            <li key={feature} className="flex items-start gap-3">
                              <CheckCircle2
                                size={16}
                                className="shrink-0 mt-0.5 text-[var(--color-gold)]"
                                aria-hidden="true"
                              />
                              <span className="text-sm text-[var(--color-text-body)] leading-relaxed">
                                {feature}
                              </span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <Button href="/contact" size="md">
                          Get Started
                        </Button>
                      </div>
                    </div>
                  </FadeIn>

                  {/* Illustration column */}
                  <FadeIn direction={isEven ? "left" : "right"} delay={0.1}>
                    <div className="relative aspect-[4/3] rounded-[var(--radius-card)] overflow-hidden border border-[var(--color-border)]">
                      <Image
                        src={service.illustration}
                        alt={`${service.headline} illustration`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="object-cover"
                      />
                    </div>
                  </FadeIn>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      {/* ── Process recap ─────────────────────────────────────────────────── */}
      <ProcessSection />

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <CTABanner content={services.ctaBanner} />
    </>
  );
}
