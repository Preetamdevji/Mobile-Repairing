import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";

const { process } = siteContent.home;

export function ProcessSection() {
  return (
    <section
      className="py-20 lg:py-28 bg-[var(--color-bg-secondary)]"
      aria-labelledby="process-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        <FadeIn className="text-center mb-16">
          <h2
            id="process-heading"
            className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4"
          >
            {process.headline}
          </h2>
        </FadeIn>

        <div className="relative">
          <div
            className="hidden lg:block absolute top-7 left-[12.5%] right-[12.5%] h-px bg-[var(--color-border)]"
            aria-hidden="true"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {process.steps.map((step, i) => (
              <FadeIn key={step.number} delay={i * 0.1} direction="up">
                <div className="flex flex-col">
                  <span
                    className="text-brand-gradient [font-family:var(--font-heading)] font-bold text-5xl leading-none mb-5 relative z-10"
                    aria-hidden="true"
                  >
                    {step.number}
                  </span>

                  <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-xl mb-2">
                    {step.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                    {step.description}
                  </p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
