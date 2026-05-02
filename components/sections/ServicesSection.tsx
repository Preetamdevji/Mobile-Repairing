import Link from "next/link";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";
import { getIcon } from "@/lib/icons";

const { services } = siteContent.home;

export function ServicesSection() {
  return (
    <section
      className="py-20 lg:py-28"
      aria-labelledby="services-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <FadeIn className="text-center mb-14">
          <h2
            id="services-heading"
            className="text-brand-gradient [font-family:var(--font-heading)] font-bold mb-4"
          >
            {services.headline}
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-[540px] mx-auto">
            {services.subheadline}
          </p>
        </FadeIn>

        {/* Responsive grid — supports 5 cards cleanly */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.cards.map((card, i) => {
            const Icon = getIcon(card.icon);
            return (
              <FadeIn key={card.id} delay={i * 0.07} direction="up">
                <Link
                  href={card.href}
                  className="group flex flex-col gap-4 p-7 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] transition-all duration-300 hover:border-[var(--color-brand-primary)]/35 hover:[box-shadow:0_0_28px_rgba(59,130,246,0.08)] hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]"
                  aria-label={`${card.title} — learn more`}
                >
                  {/* Icon */}
                  {Icon && (
                    <span
                      className="flex items-center justify-center w-12 h-12 rounded-xl bg-[var(--color-brand-primary)]/10 border border-[var(--color-brand-primary)]/20 text-[var(--color-brand-primary)] transition-colors duration-200 group-hover:bg-[var(--color-brand-primary)]/15"
                      aria-hidden="true"
                    >
                      <Icon size={22} />
                    </span>
                  )}

                  <div>
                    <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-xl mb-2">
                      {card.title}
                    </h3>
                    <p className="text-[var(--color-text-muted)] text-sm leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <span className="mt-auto text-xs font-medium text-[var(--color-brand-primary)] flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                    Learn more
                    <span aria-hidden="true">→</span>
                  </span>
                </Link>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
