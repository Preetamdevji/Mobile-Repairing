import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin } from "lucide-react";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaXTwitter,
} from "react-icons/fa6";
import { FAQSection } from "@/components/sections";
import { FadeIn } from "@/components/ui";
import { siteContent } from "@/content/site-content";
import { ContactForm } from "./ContactForm";

const { contact, agencyName, siteUrl, footer } = siteContent;

// ─── Metadata ──────────────────────────────────────────────────────────────

export const metadata: Metadata = {
  title: contact.meta.title,
  description: contact.meta.description,
  alternates: { canonical: `${siteUrl}/contact` },
  openGraph: {
    title: contact.meta.title,
    description: contact.meta.description,
    url: `${siteUrl}/contact`,
    images: [{ url: contact.meta.ogImage, width: 1200, height: 630, alt: agencyName }],
  },
  twitter: {
    title: contact.meta.title,
    description: contact.meta.description,
    images: [contact.meta.ogImage],
  },
};

// ─── Structured data ───────────────────────────────────────────────────────

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrl}/contact` },
  ],
};

const SOCIAL_ICON_MAP = {
  FaXTwitter,
  FaLinkedin,
  FaInstagram,
  FaFacebook,
} as const;

// ─── Page ──────────────────────────────────────────────────────────────────

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* ── Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="contact-hero-heading"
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
                Contact
              </li>
            </ol>
          </nav>

          <FadeIn className="text-center max-w-[640px] mx-auto">
            <h1
              id="contact-hero-heading"
              className="text-gold-gradient [font-family:var(--font-heading)] font-bold mb-6"
            >
              {contact.hero.headline}
            </h1>
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              {contact.hero.subheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* ── Form + Info columns ───────────────────────────────────────────── */}
      <section className="pb-20 lg:pb-28" aria-label="Contact form and information">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-14">

            {/* ─ Left: Form ──────────────────────────────────────────────── */}
            <FadeIn direction="right">
              <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 sm:p-8">
                <h2 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-2xl mb-6">
                  Send Us a Message
                </h2>
                <ContactForm />
              </div>
            </FadeIn>

            {/* ─ Right: Info stack ───────────────────────────────────────── */}
            <FadeIn direction="left" delay={0.08}>
              <div className="flex flex-col gap-5">

                {/* Email card */}
                <div className="flex gap-4 p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <span
                    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)]"
                    aria-hidden="true"
                  >
                    <Mail size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                      Email Us
                    </p>
                    <a
                      href={`mailto:${contact.info.email}`}
                      className="text-[var(--color-text-body)] hover:text-[var(--color-gold)] transition-colors text-sm focus-visible:outline-none focus-visible:underline"
                    >
                      {contact.info.email}
                    </a>
                  </div>
                </div>

                {/* Book a call card */}
                <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-5">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                    {contact.info.bookCallLabel}
                  </p>
                  <p className="text-sm text-[var(--color-text-muted)] mb-4">
                    {contact.info.bookCallSubtext}
                  </p>
                  {/* Calendly embed placeholder */}
                  <div
                    className="rounded-lg border-2 border-dashed border-[var(--color-border)] bg-[var(--color-bg-tertiary)] p-6 text-center"
                    aria-label="Calendly embed placeholder"
                  >
                    <p className="text-xs text-[var(--color-text-muted)] leading-relaxed">
                      {contact.info.calendlyNote}
                    </p>
                  </div>
                </div>

                {/* Location card */}
                <div className="flex gap-4 p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <span
                    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)]"
                    aria-hidden="true"
                  >
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                      {contact.info.locationLabel}
                    </p>
                    <p className="text-sm text-[var(--color-text-body)]">
                      {contact.info.locationValue}
                    </p>
                  </div>
                </div>

                {/* Social icons */}
                <div className="p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                    Follow Us
                  </p>
                  <div className="flex items-center gap-3" aria-label="Social media links">
                    {footer.socialLinks.map((social) => {
                      const Icon = SOCIAL_ICON_MAP[social.icon as keyof typeof SOCIAL_ICON_MAP];
                      if (!Icon) return null;
                      return (
                        <a
                          key={social.platform}
                          href={social.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${agencyName} on ${social.platform}`}
                          className="flex items-center justify-center w-9 h-9 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-gold)] hover:bg-[var(--color-bg-tertiary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                        >
                          <Icon size={17} aria-hidden="true" />
                        </a>
                      );
                    })}
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── FAQ strip ────────────────────────────────────────────────────── */}
      <FAQSection
        items={contact.faq.items}
        headline={contact.faq.headline}
      />
    </>
  );
}
