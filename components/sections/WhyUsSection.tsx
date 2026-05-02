import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";
import { getIcon } from "@/lib/icons";

const { whyUs } = siteContent.home;

export function WhyUsSection() {
  return (
    <section
      className="py-20 lg:py-28"
      aria-labelledby="why-us-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <FadeIn className="text-center mb-14">
          <h2
            id="why-us-heading"
            className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4"
          >
            {whyUs.headline}
          </h2>
          <p className="text-[var(--color-text-muted)] text-lg max-w-[540px] mx-auto">
            {whyUs.subheadline}
          </p>
        </FadeIn>

        {/* 2×2 grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {whyUs.items.map((item, i) => {
            const Icon = getIcon(item.icon);
            return (
              <FadeIn key={item.title} delay={i * 0.07} direction="up">
                <div className="flex gap-5 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                  {/* Icon */}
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
  );
}
