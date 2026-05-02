import Link from "next/link";
import {
  FaFacebook,
  FaInstagram,
  FaYelp,
} from "react-icons/fa6";
import type { IconType } from "react-icons";
import { Wrench } from "lucide-react";
import { siteContent } from "@/content/site-content";

const SOCIAL_ICON_MAP: Record<string, IconType> = {
  FaInstagram,
  FaFacebook,
  FaYelp,
};

const { agencyName, footer } = siteContent;

export function Footer() {
  return (
    <footer
      className="border-t border-[var(--color-border)] bg-[var(--color-bg-secondary)]"
      aria-label="Site footer"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 py-14 lg:py-16">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">

          {/* Column 1 — Logo + tagline */}
          <div className="sm:col-span-2 lg:col-span-1">
            <Link
              href="/"
              className="inline-flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)] rounded-sm"
              aria-label={`${agencyName} — home`}
            >
              <Wrench className="h-5 w-5 text-[var(--color-brand-primary)]" aria-hidden="true" />
              <span className="font-bold text-xl [font-family:var(--font-heading)] text-[var(--color-text-heading)]">
                {agencyName}
              </span>
            </Link>
            <p className="mt-3 text-sm text-[var(--color-text-muted)] leading-relaxed max-w-[260px]">
              {footer.tagline}
            </p>
          </div>

          {/* Column 2 — Services */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-4">
              Services
            </h3>
            <ul className="space-y-2.5" role="list">
              {footer.servicesLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-body)] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 — Company */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-4">
              Company
            </h3>
            <ul className="space-y-2.5" role="list">
              {footer.companyLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--color-text-body)] hover:text-white transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 — Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mb-4">
              Contact
            </h3>
            <ul className="space-y-3" role="list">
              <li>
                <a
                  href={`mailto:${footer.contactEmail}`}
                  className="text-sm text-[var(--color-text-body)] hover:text-[var(--color-brand-primary)] transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                >
                  {footer.contactEmail}
                </a>
              </li>
              <li>
                <a
                  href="tel:5553456789"
                  className="text-sm text-[var(--color-text-body)] hover:text-[var(--color-brand-primary)] transition-colors duration-150 focus-visible:outline-none focus-visible:underline"
                >
                  (555) 345-6789
                </a>
              </li>
              <li>
                <div
                  className="flex items-center gap-3 pt-1"
                  role="list"
                  aria-label="Social media links"
                >
                  {footer.socialLinks.map((social) => {
                    const Icon = SOCIAL_ICON_MAP[social.icon];
                    if (!Icon) return null;
                    return (
                      <a
                        key={social.platform}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${agencyName} on ${social.platform}`}
                        className="flex items-center justify-center w-8 h-8 rounded-md text-[var(--color-text-muted)] hover:text-[var(--color-brand-primary)] hover:bg-[var(--color-bg-tertiary)] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                      >
                        <Icon size={16} aria-hidden="true" className="w-4 h-4" />
                      </a>
                    );
                  })}
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-12 pt-6 border-t border-[var(--color-border)] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-[var(--color-text-muted)]">
            {footer.copyright}
          </p>
          <nav aria-label="Legal links" className="flex items-center gap-4">
            <Link
              href="/privacy-policy"
              className="text-xs text-[var(--color-text-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-xs text-[var(--color-text-muted)] hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
            >
              Terms of Service
            </Link>
          </nav>
        </div>

      </div>
    </footer>
  );
}
