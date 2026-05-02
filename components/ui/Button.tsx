import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { type ComponentPropsWithoutRef, forwardRef } from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  [
    "inline-flex items-center justify-center gap-2",
    "font-medium leading-none whitespace-nowrap",
    "rounded-[var(--radius-button)]",
    "transition-all duration-200 ease-out",
    "cursor-pointer select-none",
    "disabled:opacity-50 disabled:pointer-events-none",
    "focus-visible:outline-none",
    "focus-visible:ring-2 focus-visible:ring-[var(--color-brand-primary)]",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-black",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-[var(--color-brand-primary)] text-white",
          "[box-shadow:0_0_24px_rgba(59,130,246,0.25)]",
          "hover:bg-[var(--color-brand-primary-hover)] hover:scale-[1.02] hover:[box-shadow:0_0_36px_rgba(59,130,246,0.45)]",
          "active:scale-[0.99]",
        ],
        secondary: [
          "bg-transparent border border-white/70 text-white",
          "hover:bg-[var(--color-brand-primary)]/10 hover:border-white hover:scale-[1.02]",
          "active:scale-[0.99]",
        ],
        ghost: [
          "bg-transparent text-[var(--color-text-body)]",
          "hover:bg-[var(--color-bg-tertiary)] hover:text-white",
        ],
        danger: [
          "bg-red-600 text-white",
          "hover:bg-red-500 hover:scale-[1.02]",
          "active:scale-[0.99]",
        ],
      },
      size: {
        sm: "h-9 px-4 text-sm",
        md: "h-11 px-6 text-base",
        lg: "h-13 px-8 text-lg",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "md",
    },
  }
);

export type ButtonVariants = VariantProps<typeof buttonVariants>;

type ButtonElementProps = ComponentPropsWithoutRef<"button"> &
  ButtonVariants & {
    href?: undefined;
    loading?: boolean;
  };

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> &
  ButtonVariants & {
    href: string;
  };

export type ButtonProps = ButtonElementProps | ButtonLinkProps;

export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button({ className, variant, size, ...props }, ref) {
  const classes = cn(buttonVariants({ variant, size }), className);

  if ("href" in props && props.href !== undefined) {
    const { href, ...linkProps } = props;
    return (
      <Link
        href={href}
        className={classes}
        ref={ref as React.Ref<HTMLAnchorElement>}
        {...linkProps}
      />
    );
  }

  const {
    loading,
    disabled,
    children,
    ...buttonRest
  } = props as ButtonElementProps;

  return (
    <button
      ref={ref as React.Ref<HTMLButtonElement>}
      className={classes}
      disabled={disabled ?? loading}
      aria-busy={loading ?? undefined}
      {...buttonRest}
    >
      {loading && (
        <Loader2
          size={16}
          className="animate-spin shrink-0"
          aria-hidden="true"
        />
      )}
      {children}
    </button>
  );
});

Button.displayName = "Button";
