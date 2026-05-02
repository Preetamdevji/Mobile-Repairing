import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";

const { stats } = siteContent.home;

export function StatsSection() {
  return (
    <section
      className="border-y border-[var(--color-border)] bg-[var(--color-bg-secondary)] py-14"
      aria-label="QuickFix Tech statistics"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <dl className="grid grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-6 text-center">
          {stats.map((stat, i) => (
            <FadeIn key={stat.label} delay={i * 0.08} direction="up">
              <div className="flex flex-col items-center gap-2">
                <dt className="text-[var(--color-text-muted)] text-sm font-medium order-2">
                  {stat.label}
                </dt>
                <dd
                  className="text-brand-gradient [font-family:var(--font-heading)] font-bold text-4xl sm:text-5xl leading-none order-1"
                  aria-label={`${stat.value} — ${stat.label}`}
                >
                  {stat.value}
                </dd>
              </div>
            </FadeIn>
          ))}
        </dl>
      </div>
    </section>
  );
}
