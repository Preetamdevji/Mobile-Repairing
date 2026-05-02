import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const textareaVariants = cva(
  // Same visual language as Input, but block-level and resizable
  [
    "w-full",
    "bg-[var(--color-bg-tertiary)]",
    "border border-[var(--color-border)]",
    "rounded-[var(--radius-button)]",
    "px-4 py-3",
    "text-[var(--color-text-body)] text-base leading-relaxed",
    "placeholder:text-[var(--color-text-muted)]",
    "transition-colors duration-150",
    "outline-none",
    "focus:border-[var(--color-gold)]/60",
    "focus:[box-shadow:0_0_0_3px_rgba(255,215,0,0.15)]",
    "aria-invalid:border-red-500",
    "aria-invalid:focus:[box-shadow:0_0_0_3px_rgba(239,68,68,0.2)]",
    "disabled:opacity-50 disabled:cursor-not-allowed",
    // Vertical resize only — prevents horizontal overflow breaking layouts
    "resize-y",
    "min-h-[120px]",
  ],
  {
    variants: {
      size: {
        sm: "min-h-[80px] text-sm",
        md: "min-h-[120px] text-base",
        lg: "min-h-[180px] text-base",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export type TextareaVariants = VariantProps<typeof textareaVariants>;

export type TextareaProps = ComponentPropsWithoutRef<"textarea"> &
  TextareaVariants;

/**
 * Multi-line text input. Same dark styling and gold focus ring as Input.
 * Resize is vertical-only to prevent horizontal layout breakage.
 *
 * Usage:
 *   <Textarea placeholder="Tell us about your project…" size="lg" />
 */
export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea({ className, size, ...props }, ref) {
    return (
      <textarea
        ref={ref}
        className={cn(textareaVariants({ size }), className)}
        {...props}
      />
    );
  }
);

Textarea.displayName = "Textarea";
