import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { CTABanner, StatsSection } from "@/components/sections";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";
import { getIcon } from "@/lib/icons";

const { about, agencyName, siteUrl } = siteContent;

// ─── Metadata ──────────────────────────────────────────────────────────────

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

// ─── Structured data ───────────────────────────────────────────────────────

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "About", item: `${siteUrl}/about` },
  ],
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: agencyName,
  url: siteUrl,
  logo: `${siteUrl}/favicon.svg`,
  description: about.meta.description,
  areaServed: { "@type": "Country", name: "United States" },
  sameAs: [],
};

// ─── Page ──────────────────────────────────────────────────────────────────

export default function AboutPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="about-hero-heading"
      >
        {/* Gold glow */}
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
                About
              </li>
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

      {/* ── Story ────────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28 bg-[var(--color-bg-secondary)]" aria-label="Our story">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

            {/* Text column */}
            <FadeIn direction="right">
              <h2
                className="text-gold-gradient [font-family:var(--font-heading)] font-bold mb-8"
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

            {/* Image column */}
            <FadeIn direction="left" delay={0.1}>
              <div className="relative aspect-[4/3] rounded-[var(--radius-card)] overflow-hidden border border-[var(--color-border)]">
                <Image
                  src={about.story.image}
                  alt="YourAgency team"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Mission Statement ─────────────────────────────────────────────── */}
      <section className="py-20 lg:py-24" aria-label="Mission statement">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center max-w-[780px] mx-auto">
            <h2 className="text-gold-gradient [font-family:var(--font-heading)] font-bold mb-6">
              {about.mission.headline}
            </h2>
            <p className="text-xl text-[var(--color-text-body)] leading-relaxed">
              {about.mission.body}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Values ───────────────────────────────────────────────────────── */}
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

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {about.values.items.map((item, i) => {
              const Icon = getIcon(item.icon);
              return (
                <FadeIn key={item.title} delay={i * 0.07} direction="up">
                  <div className="flex gap-5 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                    {Icon && (
                      <span
                        className="shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)]"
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

      {/* ── Team ─────────────────────────────────────────────────────────── */}
      <section className="py-20 lg:py-28" aria-labelledby="team-heading">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeIn className="text-center mb-14">
            <h2
              id="team-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4"
            >
              {about.team.headline}
            </h2>
            <p className="text-[var(--color-text-muted)] text-lg max-w-[540px] mx-auto">
              {about.team.subheadline}
            </p>
          </FadeIn>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {about.team.members.map((member, i) => (
              <FadeIn key={member.name} delay={i * 0.08} direction="up">
                <article className="flex flex-col items-center text-center p-8 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                  {/* Circular avatar */}
                  <div className="relative w-24 h-24 rounded-full overflow-hidden border-2 border-[var(--color-gold)]/20 mb-5 shrink-0">
                    <Image
                      src={member.avatar}
                      alt={member.name}
                      fill
                      sizes="96px"
                      className="object-cover"
                    />
                  </div>

                  <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg mb-0.5">
                    {member.name}
                  </h3>
                  <p className="text-sm text-[var(--color-gold)] mb-4 font-medium">
                    {member.role}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed mb-5">
                    {member.bio}
                  </p>

                  {/* Social links */}
                  {member.socialLinks && (
                    <div className="flex items-center gap-3" aria-label={`${member.name} social links`}>
                      {member.socialLinks.linkedin && (
                        <a
                          href={member.socialLinks.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on LinkedIn`}
                          className="flex items-center justify-center w-8 h-8 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-gold)] hover:bg-[var(--color-bg-secondary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                        >
                          <FaLinkedin size={16} aria-hidden="true" />
                        </a>
                      )}
                      {member.socialLinks.twitter && (
                        <a
                          href={member.socialLinks.twitter}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${member.name} on X`}
                          className="flex items-center justify-center w-8 h-8 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-gold)] hover:bg-[var(--color-bg-secondary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                        >
                          <FaXTwitter size={16} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  )}
                </article>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* ── Stats strip ──────────────────────────────────────────────────── */}
      <StatsSection />

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <CTABanner content={about.ctaBanner} />
    </>
  );
}
