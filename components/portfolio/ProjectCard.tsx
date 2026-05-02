import Image from "next/image";
import Link from "next/link";
import { Badge } from "@/components/ui";
import type { PortfolioProject } from "@/content/portfolio";

interface ProjectCardProps {
  project: PortfolioProject;
}

/**
 * Reusable portfolio project card — used on the listing page,
 * the homepage FeaturedPortfolio section, and the detail page
 * "More Work" related-projects grid.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  return (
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
        {/* Industry + project type badges */}
        <span className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
          <Badge variant="gold">{project.industry}</Badge>
          {project.projectType === "sample" ? (
            <Badge variant="subtle">Sample</Badge>
          ) : (
            <Badge variant="outline" className="border-emerald-500/40 text-emerald-300">
              Case Study
            </Badge>
          )}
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
  );
}
