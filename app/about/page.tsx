import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CTABanner, HoursLocationCard, StatsSection } from "@/components/sections";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";
import { getIcon } from "@/lib/icons";

const { about, agencyName, siteUrl } = siteContent;

export const metadata: Metadata = {
  title: about.meta.title,
  description: about.meta.description,
  alternates: { canonical: `${siteUrl}/about` },
  openGraph: {
    title: about.meta.title,
    description: about.meta.description,
    url: `${siteUrl}/about`,
    images: [{ url: about.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: about.meta.title,
    description: about.meta.description,
    images: [about.meta.ogImage],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
  ],
};

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="about-hero-heading"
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
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="flex items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link href="/" className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--color-text-body)]" aria-current="page">About</li>
            </ol>
          </nav>

          <FadeIn className="max-w-[720px]">
            <h1
              id="about-hero-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-6"
            >
              {about.hero.headline}
            </h1>
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              {about.hero.subheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Story */}
      <section className="py-20 lg:py-28 bg-[var(--color-bg-secondary)]" aria-label="Our story">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            <FadeIn direction="right">
              <h2
                className="text-brand-gradient [font-family:var(--font-heading)] font-bold mb-8"
                id="story-heading"
              >
                {about.story.headline}
              </h2>
              <div className="space-y-5">
                {about.story.paragraphs.map((p, i) => (
                  <p key={i} className="text-[var(--color-text-body)] leading-relaxed">
                    {p}
                  </p>
                ))}
              </div>
            </FadeIn>

            <FadeIn direction="left" delay={0.1}>
              <div className="relative aspect-[4/3] rounded-[var(--radius-card)] overflow-hidden border border-[var(--color-border)]">
                <Image
                  src={about.story.image}
                  alt="QuickFix Tech shop"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 lg:py-24" aria-label="Mission statement">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-[780px] mx-auto">
            <h2 className="text-brand-gradient [font-family:var(--font-heading)] font-bold mb-6">
              {about.mission.headline}
            </h2>
            <p className="text-xl text-[var(--color-text-body)] leading-relaxed">
              {about.mission.body}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Values */}
      <section
        className="py-20 lg:py-28 bg-[var(--color-bg-secondary)]"
        aria-labelledby="values-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <h2
              id="values-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4"
            >
              {about.values.headline}
            </h2>
            <p className="text-[var(--color-text-muted)] text-lg max-w-[540px] mx-auto">
              {about.values.subheadline}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {about.values.items.map((item, i) => {
              const Icon = getIcon(item.icon);
              return (
                <FadeIn key={item.title} delay={i * 0.07} direction="up">
                  <div className="flex flex-col gap-4 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                    {Icon && (
                      <span
                        className="flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)]"
                        aria-hidden="true"
                      >
                        <Icon size={20} />
                      </span>
                    )}
                    <div>
                      <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats */}
      <StatsSection />

      {/* Hours + Location */}
      <HoursLocationCard />

      {/* CTA */}
      <CTABanner content={about.ctaBanner} />
    </>
  );
}
