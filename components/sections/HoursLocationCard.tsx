import { Clock, Mail, MapPin, Phone } from "lucide-react";

export function HoursLocationCard() {
  return (
    <section
      className="py-16 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]"
      aria-label="Store hours and location"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

          {/* Hours */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <Clock size={18} className="text-[var(--color-brand-primary)]" aria-hidden="true" />
              <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg">
                Hours
              </h3>
            </div>
            <table className="text-sm w-full">
              <tbody>
                <tr>
                  <td className="text-[var(--color-text-muted)] py-0.5 pr-4">Mon – Sat</td>
                  <td className="text-[var(--color-text-body)] font-medium">9 AM – 8 PM</td>
                </tr>
                <tr>
                  <td className="text-[var(--color-text-muted)] py-0.5 pr-4">Sunday</td>
                  <td className="text-[var(--color-text-body)] font-medium">11 AM – 6 PM</td>
                </tr>
              </tbody>
            </table>
            <p className="text-xs text-[var(--color-text-muted)]">
              Walk-ins welcome. No appointment needed.
            </p>
          </div>

          {/* Location */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <MapPin size={18} className="text-[var(--color-brand-primary)]" aria-hidden="true" />
              <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg">
                Location
              </h3>
            </div>
            <address className="not-italic text-sm text-[var(--color-text-body)] leading-relaxed">
              456 Tech Avenue<br />
              [City], TX 75001
            </address>
            <a
              href="https://maps.google.com/?q=456+Tech+Avenue"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-brand-primary)] hover:underline focus-visible:outline-none focus-visible:underline"
            >
              Get Directions
              <span aria-hidden="true">→</span>
            </a>
            <p className="text-xs text-[var(--color-text-muted)]">
              Free 2-hr parking lot in front.
            </p>
          </div>

          {/* Contact */}
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2 mb-1">
              <Phone size={18} className="text-[var(--color-brand-primary)]" aria-hidden="true" />
              <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg">
                Contact
              </h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-[var(--color-text-muted)] shrink-0" aria-hidden="true" />
                <a
                  href="tel:5553456789"
                  className="text-[var(--color-text-body)] hover:text-[var(--color-brand-primary)] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  (555) 345-6789
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-[var(--color-text-muted)] shrink-0" aria-hidden="true" />
                <a
                  href="mailto:hello@quickfixtech.com"
                  className="text-[var(--color-text-body)] hover:text-[var(--color-brand-primary)] transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  hello@quickfixtech.com
                </a>
              </div>
            </div>
            <p className="text-xs text-[var(--color-text-muted)]">
              We respond within 1 hr during business hours.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}
