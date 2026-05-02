import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { CTABanner } from "@/components/sections";
import { Badge, Button, FadeIn } from "@/components/ui";
import { ProjectCard } from "@/components/portfolio/ProjectCard";
import { portfolioProjects } from "@/content/portfolio";
import { siteContent } from "@/content/site-content";

const { agencyName, siteUrl } = siteContent;

// ─── Static generation ─────────────────────────────────────────────────────

// dynamicParams = false means unknown slugs return 404 at the routing layer.
// In dev (Turbopack), this shows a "missing param" runtime error — expected.
// In production build, Next.js generates a proper 404.html instead.
export const dynamicParams = false;

export async function generateStaticParams() {
  return portfolioProjects.map((p) => ({ slug: p.slug }));
}

// ─── Metadata ──────────────────────────────────────────────────────────────

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) return {};

  const description =
    project.challenge.length > 155
      ? project.challenge.slice(0, 152) + "…"
      : project.challenge;

  return {
    title: `${project.title} — ${agencyName}`,
    description,
    alternates: { canonical: `${siteUrl}/portfolio/${slug}` },
    openGraph: {
      title: project.title,
      description,
      url: `${siteUrl}/portfolio/${slug}`,
      images: [
        {
          url: `${siteUrl}${project.coverImage}`,
          width: 1200,
          height: 675,
          alt: project.title,
        },
      ],
    },
    twitter: {
      title: project.title,
      description,
      images: [`${siteUrl}${project.coverImage}`],
    },
  };
}

// ─── Page ──────────────────────────────────────────────────────────────────

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = portfolioProjects.find((p) => p.slug === slug);
  if (!project) notFound();

  const currentIndex = portfolioProjects.indexOf(project);
  const total = portfolioProjects.length;
  const prevProject = portfolioProjects[(currentIndex - 1 + total) % total]!;
  const nextProject = portfolioProjects[(currentIndex + 1) % total]!;
  const relatedProjects = portfolioProjects
    .filter((p) => p.slug !== slug)
    .slice(0, 3);

  // Structured data
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Portfolio", item: `${siteUrl}/portfolio` },
      { "@type": "ListItem", position: 3, name: project.title, item: `${siteUrl}/portfolio/${slug}` },
    ],
  };

  const creativeWorkSchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.challenge,
    image: `${siteUrl}${project.coverImage}`,
    url: `${siteUrl}/portfolio/${slug}`,
    author: { "@type": "Organization", name: agencyName, url: siteUrl },
    keywords: project.servicesProvided.join(", "),
    genre: project.projectType === "sample" ? "Concept Design" : "Case Study",
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(creativeWorkSchema) }}
      />

      {/* ── Full-width cover image ────────────────────────────────────────── */}
      <div className="relative w-full aspect-[21/9] overflow-hidden bg-[var(--color-bg-secondary)]">
        <Image
          src={project.coverImage}
          alt={`${project.title} cover`}
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        {/* Gradient overlay so text beneath doesn't clash */}
        <div
          className="absolute inset-0 bg-gradient-to-t from-[var(--color-bg-primary)] via-transparent to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* ── Hero text ────────────────────────────────────────────────────── */}
      <section
        className="pt-10 pb-14 lg:pb-20"
        aria-labelledby="project-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="mb-8">
            <ol className="flex flex-wrap items-center gap-2 text-sm text-[var(--color-text-muted)]">
              <li>
                <Link
                  href="/"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Home
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li>
                <Link
                  href="/portfolio"
                  className="hover:text-white transition-colors focus-visible:outline-none focus-visible:underline"
                >
                  Portfolio
                </Link>
              </li>
              <li aria-hidden="true">/</li>
              <li className="text-[var(--color-text-body)]" aria-current="page">
                {project.title}
              </li>
            </ol>
          </nav>

          <FadeIn>
            <h1
              id="project-heading"
              className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] mb-6 max-w-[800px]"
            >
              {project.title}
            </h1>

            {/* Meta row */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--color-text-muted)]">
              <span className="font-medium text-[var(--color-text-heading)]">{project.clientName}</span>
              <span aria-hidden="true" className="text-[var(--color-border)]">·</span>
              <span>{project.industry}</span>
              <span aria-hidden="true" className="text-[var(--color-border)]">·</span>
              {project.projectType === "sample" ? (
                <span className="text-[var(--color-text-muted)]">Sample Project</span>
              ) : (
                <span className="text-emerald-300">Case Study</span>
              )}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Sample project disclaimer ─────────────────────────────────────── */}
      {project.projectType === "sample" && (
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 mb-0 -mt-4">
          <div className="mb-12 rounded-2xl border border-[var(--color-border)] bg-[var(--color-bg-secondary)]/50 px-6 py-4">
            <p className="text-sm text-[var(--color-text-muted)]">
              <span className="font-medium text-[var(--color-text-heading)]">ⓘ Concept Project</span>
              {" — "}This is a sample design demonstrating our approach to {project.industry.toLowerCase()} clients. Want to be the first featured case study in this category?{" "}
              <Link href="/contact" className="text-[var(--color-gold)] hover:underline">
                Book a free call →
              </Link>
            </p>
          </div>
        </div>
      )}

      {/* ── Overview: Challenge / Solution / Results ───────────────────────── */}
      <section
        className="py-16 lg:py-20 bg-[var(--color-bg-secondary)]"
        aria-label="Project overview"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

            {/* Challenge */}
            <FadeIn direction="up" delay={0}>
              <div className="flex flex-col gap-4 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] h-full">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)] shrink-0" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></svg>
                  </span>
                  <h2 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg">
                    The Challenge
                  </h2>
                </div>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {project.challenge}
                </p>
              </div>
            </FadeIn>

            {/* Solution */}
            <FadeIn direction="up" delay={0.08}>
              <div className="flex flex-col gap-4 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] h-full">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)] shrink-0" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>
                  </span>
                  <h2 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg">
                    Our Solution
                  </h2>
                </div>
                <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                  {project.solution}
                </p>
              </div>
            </FadeIn>

            {/* Results */}
            <FadeIn direction="up" delay={0.16}>
              <div className="flex flex-col gap-4 p-6 rounded-[var(--radius-card)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] h-full">
                <div className="flex items-center gap-3">
                  <span className="flex items-center justify-center w-9 h-9 rounded-lg bg-[var(--color-gold)]/10 border border-[var(--color-gold)]/20 text-[var(--color-gold)] shrink-0" aria-hidden="true">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>
                  </span>
                  <h2 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-lg">
                    Results
                  </h2>
                </div>
                <ul className="space-y-2.5" role="list">
                  {project.results.map((result, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--color-gold)] shrink-0" aria-hidden="true" />
                      <span className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                        {result}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* ── Gallery ───────────────────────────────────────────────────────── */}
      {project.galleryImages.length > 0 && (
        <section className="py-16 lg:py-20" aria-labelledby="gallery-heading">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-8">
              <h2
                id="gallery-heading"
                className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)]"
              >
                Project Gallery
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {project.galleryImages.map((src, i) => (
                <FadeIn key={src} delay={i * 0.07} direction="up">
                  <div className="relative aspect-video rounded-[var(--radius-card)] overflow-hidden border border-[var(--color-border)]">
                    <Image
                      src={src}
                      alt={`${project.title} — gallery image ${i + 1}`}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="object-cover"
                    />
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Tech Stack ────────────────────────────────────────────────────── */}
      <section
        className="py-12 bg-[var(--color-bg-secondary)] border-y border-[var(--color-border)]"
        aria-labelledby="tech-heading"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <FadeIn className="flex flex-wrap items-center gap-4">
            <h2
              id="tech-heading"
              className="text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)] shrink-0"
            >
              Built With
            </h2>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <Badge key={tech} variant="outline">
                  {tech}
                </Badge>
              ))}
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ── Live Site ────────────────────────────────────────────────────── */}
      {project.liveUrl && (
        <section className="py-12" aria-label="Live site link">
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <FadeIn className="flex items-center gap-4">
              <span className="text-sm text-[var(--color-text-muted)]">
                See it live:
              </span>
              <Button
                href={project.liveUrl}
                variant="secondary"
                size="sm"
              >
                Visit Live Site
                <ArrowRight size={14} aria-hidden="true" className="ml-1.5" />
              </Button>
            </FadeIn>
          </div>
        </section>
      )}

      {/* ── Related Projects ─────────────────────────────────────────────── */}
      {relatedProjects.length > 0 && (
        <section
          className="py-16 lg:py-20 bg-[var(--color-bg-secondary)]"
          aria-labelledby="related-heading"
        >
          <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
            <FadeIn className="mb-10">
              <h2
                id="related-heading"
                className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)]"
              >
                More Work
              </h2>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProjects.map((related, i) => (
                <FadeIn key={related.slug} delay={i * 0.07} direction="up">
                  <ProjectCard project={related} />
                </FadeIn>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ── Prev / Next navigation ───────────────────────────────────────── */}
      <nav
        className="py-10 border-t border-[var(--color-border)]"
        aria-label="Project navigation"
      >
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            {/* Previous */}
            <Link
              href={`/portfolio/${prevProject.slug}`}
              className="group flex flex-col gap-1 max-w-[45%] focus-visible:outline-none focus-visible:underline"
            >
              <span className="text-xs text-[var(--color-text-muted)] group-hover:text-white transition-colors">
                ← Previous Project
              </span>
              <span className="text-sm font-medium text-[var(--color-text-body)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-1">
                {prevProject.title}
              </span>
            </Link>

            {/* Next */}
            <Link
              href={`/portfolio/${nextProject.slug}`}
              className="group flex flex-col items-end gap-1 max-w-[45%] text-right focus-visible:outline-none focus-visible:underline"
            >
              <span className="text-xs text-[var(--color-text-muted)] group-hover:text-white transition-colors">
                Next Project →
              </span>
              <span className="text-sm font-medium text-[var(--color-text-body)] group-hover:text-[var(--color-gold)] transition-colors line-clamp-1">
                {nextProject.title}
              </span>
            </Link>
          </div>
        </div>
      </nav>

      {/* ── CTA ──────────────────────────────────────────────────────────── */}
      <CTABanner content={siteContent.portfolio.ctaBanner} />
    </>
  );
}
