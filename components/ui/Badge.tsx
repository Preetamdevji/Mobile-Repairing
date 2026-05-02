import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  // Base — small pill, non-interactive by default
  [
    "inline-flex items-center gap-1",
    "px-2.5 py-0.5",
    "rounded-full",
    "text-xs font-medium leading-none whitespace-nowrap",
    "select-none",
  ],
  {
    variants: {
      variant: {
        // Gold — used for industry tags on portfolio cards, primary tag on blog posts
        gold: "bg-[var(--color-gold)]/10 text-[var(--color-gold)] border border-[var(--color-gold)]/20",
        // Subtle — secondary tags, service badges
        subtle: [
          "bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]",
          "border border-[var(--color-border)]",
        ],
        // Outline — used on portfolio project detail tech stack badges
        outline: [
          "bg-transparent text-[var(--color-text-body)]",
          "border border-[var(--color-border)]",
        ],
        // Solid white — high-contrast labels on dark images
        solid: "bg-white/10 text-white border border-white/20",
      },
      // Clickable variants add a hover state (used for filter pills)
      interactive: {
        true: "cursor-pointer transition-colors duration-150",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "gold",
        interactive: true,
        className: "hover:bg-[var(--color-gold)]/20 hover:border-[var(--color-gold)]/40",
      },
      {
        variant: "subtle",
        interactive: true,
        className: "hover:bg-[var(--color-bg-tertiary)]/80 hover:text-white",
      },
      {
        variant: "outline",
        interactive: true,
        className: "hover:border-[var(--color-gold)]/40 hover:text-[var(--color-gold)]",
      },
    ],
    defaultVariants: {
      variant: "subtle",
      interactive: false,
    },
  }
);

// ─── Active/selected state for filter pills ────────────────────────────────

const badgeActiveClasses: Record<
  NonNullable<VariantProps<typeof badgeVariants>["variant"]>,
  string
> = {
  gold: "bg-[var(--color-gold)] text-black border-[var(--color-gold)]",
  subtle:
    "bg-[var(--color-bg-tertiary)] text-white border-[var(--color-gold)]/60",
  outline: "border-[var(--color-gold)] text-[var(--color-gold)]",
  solid: "bg-white text-black border-white",
};

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export type BadgeProps = ComponentPropsWithoutRef<"span"> &
  BadgeVariants & {
    /** When true, applies the selected/active visual state (for filter pills) */
    active?: boolean;
  };

/**
 * Small pill label for tags, categories, and filter controls.
 *
 * Usage:
 *   <Badge variant="gold">Home Services</Badge>
 *   <Badge variant="subtle" interactive>SEO</Badge>
 *   <Badge variant="subtle" interactive active>All</Badge>  ← selected filter pill
 */
export const Badge = forwardRef<HTMLSpanElement, BadgeProps>(function Badge(
  { className, variant = "subtle", interactive = false, active = false, ...props },
  ref
) {
  const activeClass =
    active && variant ? badgeActiveClasses[variant] : undefined;

  return (
    <span
      ref={ref}
      className={cn(
        badgeVariants({ variant, interactive }),
        active && activeClass,
        className
      )}
      {...props}
    />
  );
});

Badge.displayName = "Badge";
