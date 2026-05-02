import type { Metadata } from "next";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { FAQSection, HoursLocationCard } from "@/components/sections";
import { FadeIn } from "@/components/ui";
import { siteContent } from "@/content/site-content";
import { ContactForm } from "./ContactForm";

const { contact, agencyName, siteUrl } = siteContent;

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

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
    { "@type": "ListItem", position: 2, name: "Contact", item: `${siteUrl}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Hero */}
      <section
        className="relative py-20 lg:py-28 overflow-hidden"
        aria-labelledby="contact-hero-heading"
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
              <li className="text-[var(--color-text-body)]" aria-current="page">Contact</li>
            </ol>
          </nav>

          <FadeIn className="text-center max-w-[640px] mx-auto">
            <h1
              id="contact-hero-heading"
              className="text-brand-gradient [font-family:var(--font-heading)] font-bold mb-6"
            >
              {contact.hero.headline}
            </h1>
            <p className="text-lg text-[var(--color-text-body)] leading-relaxed">
              {contact.hero.subheadline}
            </p>
          </FadeIn>
        </div>
      </section>

      {/* Form + Info */}
      <section className="pb-20 lg:pb-28" aria-label="Contact form and information">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-[3fr_2fr] gap-10 lg:gap-14">

            {/* Left: Form */}
            <FadeIn direction="right">
              <div className="rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)] p-6 sm:p-8">
                <h2 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-2xl mb-6">
                  Send Us a Message
                </h2>
                <ContactForm />
              </div>
            </FadeIn>

            {/* Right: Info */}
            <FadeIn direction="left" delay={0.08}>
              <div className="flex flex-col gap-5">

                {/* Call card */}
                <div className="flex gap-4 p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <span
                    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)]"
                    aria-hidden="true"
                  >
                    <Phone size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                      {contact.info.bookCallLabel}
                    </p>
                    <a
                      href="tel:5553456789"
                      className="text-[var(--color-text-body)] hover:text-[var(--color-brand-primary)] transition-colors text-sm font-medium focus-visible:outline-none focus-visible:underline"
                    >
                      (555) 345-6789
                    </a>
                    <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                      {contact.info.calendlyPlaceholderText}
                    </p>
                  </div>
                </div>

                {/* Email card */}
                <div className="flex gap-4 p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <span
                    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)]"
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
                      className="text-[var(--color-text-body)] hover:text-[var(--color-brand-primary)] transition-colors text-sm focus-visible:outline-none focus-visible:underline"
                    >
                      {contact.info.email}
                    </a>
                  </div>
                </div>

                {/* Location card */}
                <div className="flex gap-4 p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <span
                    className="shrink-0 flex items-center justify-center w-10 h-10 rounded-lg bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)]"
                    aria-hidden="true"
                  >
                    <MapPin size={18} />
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-1">
                      Walk In
                    </p>
                    <p className="text-sm text-[var(--color-text-body)]">
                      {contact.info.location}
                    </p>
                    <a
                      href="https://maps.google.com/?q=456+Tech+Avenue"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 mt-1 text-xs text-[var(--color-brand-primary)] hover:underline"
                    >
                      Get Directions →
                    </a>
                  </div>
                </div>

                {/* Hours quick-view */}
                <div className="p-5 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-secondary)]">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-3">
                    Hours
                  </p>
                  <div className="space-y-1 text-sm" id="hours">
                    <div className="flex justify-between">
                      <span className="text-[var(--color-text-muted)]">Mon – Sat</span>
                      <span className="text-[var(--color-text-body)] font-medium">9 AM – 8 PM</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-[var(--color-text-muted)]">Sunday</span>
                      <span className="text-[var(--color-text-body)] font-medium">11 AM – 6 PM</span>
                    </div>
                  </div>
                  <p className="text-xs text-[var(--color-text-muted)] mt-2">No appointment needed.</p>
                </div>

              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* Hours/Location card */}
      <HoursLocationCard />

      {/* FAQ */}
      <FAQSection
        items={contact.faq.items}
        headline={contact.faq.headline}
      />
    </>
  );
}
