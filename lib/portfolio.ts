import type { PortfolioProject } from "@/content/portfolio";
import { portfolioProjects } from "@/content/portfolio";

/**
 * Sorts projects with case studies first (by completedDate desc),
 * then sample projects. Real client work auto-promotes to top
 * when added.
 */
export function getSortedProjects(): PortfolioProject[] {
  return [...portfolioProjects].sort((a, b) => {
    if (a.projectType === "case-study" && b.projectType === "sample") return -1;
    if (a.projectType === "sample" && b.projectType === "case-study") return 1;

    if (a.completedDate && b.completedDate) {
      return new Date(b.completedDate).getTime() - new Date(a.completedDate).getTime();
    }
    if (a.completedDate && !b.completedDate) return -1;
    if (!a.completedDate && b.completedDate) return 1;
    return 0;
  });
}

export function getFeaturedProjects(limit = 3): PortfolioProject[] {
  return getSortedProjects()
    .filter((p) => p.featured)
    .slice(0, limit);
}
