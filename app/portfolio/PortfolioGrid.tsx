"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { Badge } from "@/components/ui";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";
import { getSortedProjects } from "@/lib/portfolio";
import { cn } from "@/lib/utils";

const filterLabel = siteContent.portfolio.filterLabel;
const emptyMessage = siteContent.portfolio.emptyStateMessage;

const sortedProjects = getSortedProjects();

// Derive unique industry list once at module level
const INDUSTRIES = [
  "All",
  ...Array.from(new Set(sortedProjects.map((p) => p.industry))),
];

export function PortfolioGrid() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const pathname = usePathname();

  const activeIndustry = searchParams.get("industry") ?? "All";

  const filtered =
    activeIndustry === "All"
      ? sortedProjects
      : sortedProjects.filter((p) => p.industry === activeIndustry);

  function setFilter(industry: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (industry === "All") {
      params.delete("industry");
    } else {
      params.set("industry", industry);
    }
    const qs = params.toString();
    router.push(qs ? `${pathname}?${qs}` : pathname, { scroll: false });
  }

  return (
    <>
      {/* Filter pills */}
      <div className="flex flex-wrap items-center gap-2 mb-10">
        <span className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] mr-1">
          {filterLabel}
        </span>
        {INDUSTRIES.map((industry) => {
          const isActive = activeIndustry === industry;
          return (
            <button
              key={industry}
              type="button"
              onClick={() => setFilter(industry)}
              aria-pressed={isActive}
              className={cn(
                "rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
              )}
            >
              <Badge
                variant={isActive ? "gold" : "subtle"}
                interactive
                active={isActive}
              >
                {industry}
              </Badge>
            </button>
          );
        })}
      </div>

      {/* Empty state */}
      {filtered.length === 0 ? (
        <FadeIn>
          <p className="text-center py-20 text-[var(--color-text-muted)]">
            {emptyMessage}
          </p>
        </FadeIn>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full">
          {filtered.map((project, i) => (
            <FadeIn key={project.slug} delay={i * 0.07} direction="up">
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      )}
    </>
  );
}
