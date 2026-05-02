import { FadeIn } from "@/components/ui/FadeIn";
import type { PricingCategory } from "@/content/site-content";

interface PricingMatrixSectionProps {
  categories: PricingCategory[];
  disclaimer: string;
}

export function PricingMatrixSection({ categories, disclaimer }: PricingMatrixSectionProps) {
  return (
    <section className="py-16 lg:py-20" aria-label="Repair pricing matrix">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8 space-y-14">
        {categories.map((category, ci) => (
          <FadeIn key={category.id} delay={ci * 0.04} direction="up">
            <div id={category.id}>
              <h3 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-2xl mb-1">
                {category.title}
              </h3>
              {category.description && (
                <p className="text-sm text-[var(--color-text-muted)] mb-4">
                  {category.description}
                </p>
              )}

              {/* Desktop table */}
              <div className="hidden md:block overflow-hidden rounded-[var(--radius-card)] border border-[var(--color-border)]">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-[var(--color-border)] bg-[var(--color-bg-tertiary)]">
                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
                        Device
                      </th>
                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
                        Service
                      </th>
                      <th className="text-left px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
                        Time
                      </th>
                      <th className="text-right px-5 py-3 text-xs font-semibold uppercase tracking-widest text-[var(--color-text-muted)]">
                        Price
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {category.items.map((item, ii) => (
                      <tr
                        key={ii}
                        className={
                          ii % 2 === 0
                            ? "bg-[var(--color-bg-primary)]"
                            : "bg-[var(--color-bg-secondary)]"
                        }
                      >
                        <td className="px-5 py-3.5 text-[var(--color-text-body)]">
                          {item.device}
                        </td>
                        <td className="px-5 py-3.5 text-[var(--color-text-body)]">
                          {item.service}
                        </td>
                        <td className="px-5 py-3.5 text-[var(--color-text-muted)]">
                          {item.timeEstimate ?? "—"}
                        </td>
                        <td className="px-5 py-3.5 text-right font-semibold text-[var(--color-brand-primary)]">
                          {item.price}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Mobile card list */}
              <div className="md:hidden space-y-2">
                {category.items.map((item, ii) => (
                  <div
                    key={ii}
                    className="rounded-[var(--radius-button)] border border-[var(--color-border)] bg-[var(--color-bg-tertiary)] px-4 py-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-[var(--color-text-heading)] text-sm leading-snug">
                          {item.service}
                        </p>
                        <p className="text-xs text-[var(--color-text-muted)] mt-0.5">
                          {item.device}
                          {item.timeEstimate && ` · ${item.timeEstimate}`}
                        </p>
                      </div>
                      <span className="shrink-0 font-bold text-[var(--color-brand-primary)] text-sm">
                        {item.price}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        ))}

        {/* Disclaimer */}
        <p className="text-xs text-[var(--color-text-muted)] leading-relaxed border-t border-[var(--color-border)] pt-6">
          {disclaimer}
        </p>
      </div>
    </section>
  );
}
