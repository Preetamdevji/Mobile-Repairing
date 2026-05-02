import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";
import { getFeaturedProjects } from "@/lib/portfolio";

const { portfolio } = siteContent.home;

// Sorted and filtered once at module level — runs at build time in static export
const featuredProjects = getFeaturedProjects(3);

export function FeaturedPortfolio() {
  if (featuredProjects.length === 0) return null;

  return (
    <section
      className="py-20 lg:py-28 bg-[var(--color-bg-secondary)]"
      aria-labelledby="portfolio-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Heading row */}
        <FadeIn className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
          <div>
            <h2
              id="portfolio-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-2"
            >
              {portfolio.headline}
            </h2>
            <p className="text-[var(--color-text-muted)]">{portfolio.subheadline}</p>
          </div>
          <Link
            href={portfolio.ctaHref}
            className="shrink-0 text-sm font-medium text-[var(--color-gold)] hover:text-[var(--color-gold-mid)] transition-colors flex items-center gap-1.5 focus-visible:outline-none focus-visible:underline"
          >
            {portfolio.ctaLabel}
          </Link>
        </FadeIn>

        {/* Project cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {featuredProjects.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.08} direction="up">
              <Link
                href={`/portfolio/${project.slug}`}
                className="group flex flex-col rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] overflow-hidden transition-all duration-300 hover:border-[var(--color-gold)]/35 hover:[box-shadow:0_0_32px_rgba(255,215,0,0.1)] hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
                aria-label={`View project: ${project.title}`}
              >
                {/* Cover image — 16:9 */}
                <div className="relative aspect-video overflow-hidden bg-[var(--color-bg-secondary)]">
                  <Image
                    src={project.coverImage}
                    alt={`${project.title} cover image`}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 400px"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  {/* Industry tag overlay */}
                  <span className="absolute top-3 left-3">
                    <Badge variant="gold">{project.industry}</Badge>
                  </span>
                </div>

                {/* Card body */}
                <div className="flex flex-col gap-2 p-5 flex-1">
                  <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg leading-snug line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-sm text-[var(--color-text-muted)]">
                    {project.clientName}
                  </p>

                  {/* Service badges */}
                  <div className="flex flex-wrap gap-1.5 mt-auto pt-3">
                    {project.servicesProvided.map((s) => (
                      <Badge key={s} variant="subtle">
                        {s}
                      </Badge>
                    ))}
                  </div>
                </div>
              </Link>
            </FadeIn>
          ))}
        </div>

        {/* Bottom CTA link — mobile-visible */}
        <FadeIn className="text-center mt-10 sm:hidden">
          <Link
            href={portfolio.ctaHref}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-gold)] hover:text-[var(--color-gold-mid)] transition-colors"
          >
            {portfolio.ctaLabel} <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </FadeIn>
      </div>
    </section>
  );
}
