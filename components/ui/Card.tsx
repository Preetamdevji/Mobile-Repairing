import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const cardVariants = cva(
  // Base — dark elevated surface with subtle border
  [
    "bg-[var(--color-bg-tertiary)]",
    "border border-[var(--color-border)]",
    "rounded-[var(--radius-card)]",
    "overflow-hidden",
  ],
  {
    variants: {
      hover: {
        // No hover effect — for static info blocks
        none: "",
        // Subtle lift + gold glow — for clickable project/blog cards
        lift: [
          "transition-all duration-300 ease-out",
          "hover:-translate-y-1",
          "hover:[box-shadow:0_0_32px_rgba(255,215,0,0.12)]",
          "hover:border-[var(--color-gold)]/30",
          "cursor-pointer",
        ],
        // Gold border brighten — for feature/service cards
        glow: [
          "transition-all duration-300 ease-out",
          "hover:border-[var(--color-gold)]/40",
          "hover:[box-shadow:0_0_24px_rgba(255,215,0,0.08)]",
        ],
      },
      padding: {
        none: "",
        sm: "p-4",
        md: "p-6",
        lg: "p-8",
      },
    },
    defaultVariants: {
      hover: "none",
      padding: "md",
    },
  }
);

export type CardVariants = VariantProps<typeof cardVariants>;

export type CardProps = ComponentPropsWithoutRef<"div"> & CardVariants;

/**
 * Elevated surface card — dark background, subtle border, optional hover effect.
 *
 * Usage:
 *   <Card padding="lg">...</Card>
 *   <Card hover="lift" padding="none">...</Card>
 */
export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  { className, hover, padding, ...props },
  ref
) {
  return (
    <div
      ref={ref}
      className={cn(cardVariants({ hover, padding }), className)}
      {...props}
    />
  );
});

Card.displayName = "Card";

// ─── Card sub-components for consistent composition ──────────────────────────

export type CardHeaderProps = ComponentPropsWithoutRef<"div">;

export const CardHeader = forwardRef<HTMLDivElement, CardHeaderProps>(
  function CardHeader({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn("flex flex-col gap-1.5", className)}
        {...props}
      />
    );
  }
);
CardHeader.displayName = "CardHeader";

export type CardTitleProps = ComponentPropsWithoutRef<"h3">;

export const CardTitle = forwardRef<HTMLHeadingElement, CardTitleProps>(
  function CardTitle({ className, ...props }, ref) {
    return (
      <h3
        ref={ref}
        className={cn(
          "font-[var(--font-heading)] font-bold text-[var(--color-text-heading)] leading-tight",
          className
        )}
        {...props}
      />
    );
  }
);
CardTitle.displayName = "CardTitle";

export type CardDescriptionProps = ComponentPropsWithoutRef<"p">;

export const CardDescription = forwardRef<
  HTMLParagraphElement,
  CardDescriptionProps
>(function CardDescription({ className, ...props }, ref) {
  return (
    <p
      ref={ref}
      className={cn("text-sm text-[var(--color-text-muted)] leading-relaxed", className)}
      {...props}
    />
  );
});
CardDescription.displayName = "CardDescription";

export type CardBodyProps = ComponentPropsWithoutRef<"div">;

export const CardBody = forwardRef<HTMLDivElement, CardBodyProps>(
  function CardBody({ className, ...props }, ref) {
    return (
      <div ref={ref} className={cn("text-[var(--color-text-body)]", className)} {...props} />
    );
  }
);
CardBody.displayName = "CardBody";

export type CardFooterProps = ComponentPropsWithoutRef<"div">;

export const CardFooter = forwardRef<HTMLDivElement, CardFooterProps>(
  function CardFooter({ className, ...props }, ref) {
    return (
      <div
        ref={ref}
        className={cn(
          "flex items-center gap-3 pt-4 border-t border-[var(--color-border)] mt-4",
          className
        )}
        {...props}
      />
    );
  }
);
CardFooter.displayName = "CardFooter";
