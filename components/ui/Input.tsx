import { cva, type VariantProps } from "class-variance-authority";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const inputVariants = cva(
  [
    "w-full",
    "bg-[var(--color-bg-tertiary)]",
    "border border-[var(--color-border)]",
    "rounded-[var(--radius-button)]",
    "text-[var(--color-text-body)] text-base leading-none",
    "placeholder:text-[var(--color-text-muted)]",
    "transition-colors duration-150",
    "outline-none",
    "focus:border-[var(--color-brand-primary)]/60",
    "focus:[box-shadow:0_0_0_3px_rgba(59,130,246,0.15)]",
    "aria-invalid:border-red-500",
    "aria-invalid:focus:[box-shadow:0_0_0_3px_rgba(239,68,68,0.2)]",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ],
  {
    variants: {
      size: {
        sm: "h-9 px-3 text-sm",
        md: "h-11 px-4 text-base",
        lg: "h-13 px-5 text-lg",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export type InputVariants = VariantProps<typeof inputVariants>;

export type InputProps = Omit<ComponentPropsWithoutRef<"input">, "size"> &
  InputVariants;

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { className, size, ...props },
  ref
) {
  return (
    <input
      ref={ref}
      className={cn(inputVariants({ size }), className)}
      {...props}
    />
  );
});

Input.displayName = "Input";
