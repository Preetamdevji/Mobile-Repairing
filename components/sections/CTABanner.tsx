import { Button } from "@/components/ui";
import { FadeIn } from "@/components/ui/FadeIn";
import type { CTABannerContent } from "@/content/site-content";

interface CTABannerProps {
  content: CTABannerContent;
}

/**
 * Reusable CTA banner — used on every page before the footer.
 * Receives its content as a prop so each page can pass its own variant
 * from site-content.ts without duplicating the component.
 */
export function CTABanner({ content }: CTABannerProps) {
  return (
    <section
      className="py-16 lg:py-20 relative overflow-hidden"
      aria-labelledby="cta-banner-heading"
    >
      {/* Gold glow behind the panel */}
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 60% 80% at 50% 50%, rgba(255,215,0,0.06) 0%, transparent 70%)",
        }}
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <FadeIn direction="up">
          <div className="rounded-[var(--radius-card)] border border-[var(--color-gold)]/20 bg-[var(--color-bg-tertiary)] px-8 py-14 lg:px-16 text-center [box-shadow:0_0_60px_rgba(255,215,0,0.07)]">
            <h2
              id="cta-banner-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-4 max-w-[600px] mx-auto"
            >
              {content.headline}
            </h2>
            <p className="text-[var(--color-text-muted)] text-lg mb-8 max-w-[500px] mx-auto leading-relaxed">
              {content.subheadline}
            </p>
            <Button href={content.ctaHref} size="lg">
              {content.ctaLabel}
            </Button>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
