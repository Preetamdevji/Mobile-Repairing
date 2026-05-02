import { Button } from "@/components/ui";
import { siteContent } from "@/content/site-content";

const { hero } = siteContent.home;

export function HeroSection() {
  return (
    <section
      className="relative overflow-hidden flex items-center min-h-[88vh]"
      aria-labelledby="hero-heading"
    >
      {/* ── Background layers (CSS-only, non-distracting) ─────────────────── */}

      {/* Dot grid */}
      <div
        className="absolute inset-0 opacity-[0.035] pointer-events-none"
        aria-hidden="true"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, white 1px, transparent 0)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Gold radial glow from top-center */}
      <div
        className="absolute inset-x-0 top-0 h-[520px] pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(ellipse 70% 45% at 50% 0%, rgba(255,215,0,0.09) 0%, transparent 100%)",
        }}
      />

      {/* Subtle bottom fade into next section */}
      <div
        className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[var(--color-bg-primary)] to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* ── Content ───────────────────────────────────────────────────────── */}
      <div className="relative z-10 mx-auto w-full max-w-[1200px] px-4 sm:px-6 lg:px-8 py-24 lg:py-36 text-center">

        {/* Pre-heading badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-8 rounded-full border border-[var(--color-gold)]/20 bg-[var(--color-gold)]/5 text-xs font-medium text-[var(--color-gold)] tracking-wide uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] animate-pulse" aria-hidden="true" />
          {hero.badgeText}
        </div>

        {/* H1 — gold gradient, hero only */}
        <h1
          id="hero-heading"
          className="text-gold-gradient [font-family:var(--font-heading)] font-bold max-w-[900px] mx-auto mb-7 leading-[1.1] tracking-tight"
        >
          {hero.headline}
        </h1>

        {/* Subheadline */}
        <p className="text-[var(--color-text-body)] text-lg sm:text-xl max-w-[640px] mx-auto mb-10 leading-relaxed">
          {hero.subheadline}
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Button href={hero.primaryCta.href} size="lg">
            {hero.primaryCta.label}
          </Button>
          <Button href={hero.secondaryCta.href} size="lg" variant="secondary">
            {hero.secondaryCta.label}
          </Button>
        </div>

        {/* Social proof micro-line */}
        <p className="mt-10 text-xs text-[var(--color-text-muted)]">
          {hero.socialProof}
        </p>
      </div>
    </section>
  );
}
