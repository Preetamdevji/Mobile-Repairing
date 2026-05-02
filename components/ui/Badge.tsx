import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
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
        brand: "bg-[var(--color-brand-primary)]/10 text-[var(--color-brand-primary)] border border-[var(--color-brand-primary)]/20",
        subtle: [
          "bg-[var(--color-bg-tertiary)] text-[var(--color-text-muted)]",
          "border border-[var(--color-border)]",
        ],
        outline: [
          "bg-transparent text-[var(--color-text-body)]",
          "border border-[var(--color-border)]",
        ],
        solid: "bg-white/10 text-white border border-white/20",
      },
      interactive: {
        true: "cursor-pointer transition-colors duration-150",
        false: "",
      },
    },
    compoundVariants: [
      {
        variant: "brand",
        interactive: true,
        className: "hover:bg-[var(--color-brand-primary)]/20 hover:border-[var(--color-brand-primary)]/40",
      },
      {
        variant: "subtle",
        interactive: true,
        className: "hover:bg-[var(--color-bg-tertiary)]/80 hover:text-white",
      },
      {
        variant: "outline",
        interactive: true,
        className: "hover:border-[var(--color-brand-primary)]/40 hover:text-[var(--color-brand-primary)]",
      },
    ],
    defaultVariants: {
      variant: "subtle",
      interactive: false,
    },
  }
);

const badgeActiveClasses: Record<
  NonNullable<VariantProps<typeof badgeVariants>["variant"]>,
  string
> = {
  brand: "bg-[var(--color-brand-primary)] text-white border-[var(--color-brand-primary)]",
  subtle: "bg-[var(--color-bg-tertiary)] text-white border-[var(--color-brand-primary)]/60",
  outline: "border-[var(--color-brand-primary)] text-[var(--color-brand-primary)]",
  solid: "bg-white text-black border-white",
};

export type BadgeVariants = VariantProps<typeof badgeVariants>;

export type BadgeProps = ComponentPropsWithoutRef<"span"> &
  BadgeVariants & {
    active?: boolean;
  };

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
