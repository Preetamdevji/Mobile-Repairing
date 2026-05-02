import { cva, type VariantProps } from "class-variance-authority";
import { ChevronDown } from "lucide-react";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const selectVariants = cva(
  [
    "w-full",
    "bg-[var(--color-bg-tertiary)]",
    "border border-[var(--color-border)]",
    "rounded-[var(--radius-button)]",
    "text-[var(--color-text-body)] text-base leading-none",
    "transition-colors duration-150",
    "outline-none",
    "focus:border-[var(--color-brand-primary)]/60",
    "focus:[box-shadow:0_0_0_3px_rgba(59,130,246,0.15)]",
    "aria-invalid:border-red-500",
    "appearance-none",
    "pr-10",
    "cursor-pointer",
    "disabled:opacity-50 disabled:cursor-not-allowed",
  ],
  {
    variants: {
      size: {
        sm: "h-9 pl-3 text-sm",
        md: "h-11 pl-4 text-base",
        lg: "h-13 pl-5 text-lg",
      },
    },
    defaultVariants: {
      size: "md",
    },
  }
);

export type SelectVariants = VariantProps<typeof selectVariants>;

export type SelectProps = Omit<ComponentPropsWithoutRef<"select">, "size"> &
  SelectVariants;

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  function Select({ className, size, children, ...props }, ref) {
    return (
      <div className="relative w-full">
        <select
          ref={ref}
          className={cn(selectVariants({ size }), className)}
          {...props}
        >
          {children}
        </select>
        <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[var(--color-text-muted)]">
          <ChevronDown size={16} aria-hidden="true" />
        </span>
      </div>
    );
  }
);

Select.displayName = "Select";
