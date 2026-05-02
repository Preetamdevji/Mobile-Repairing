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
    "focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]",
    "focus-visible:ring-offset-2 focus-visible:ring-offset-black",
  ],
  {
    variants: {
      variant: {
        primary: [
          "bg-[var(--color-gold)] text-black",
          "[box-shadow:0_0_24px_rgba(255,215,0,0.25)]",
          "hover:scale-[1.02] hover:[box-shadow:0_0_36px_rgba(255,215,0,0.45)]",
          "active:scale-[0.99]",
        ],
        secondary: [
          "bg-transparent border border-white/70 text-white",
          "hover:bg-[var(--color-gold)]/10 hover:border-white hover:scale-[1.02]",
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

// ─── <button> form ────────────────────────────────────────────────────────────

type ButtonElementProps = ComponentPropsWithoutRef<"button"> &
  ButtonVariants & {
    href?: undefined;
    /**
     * Shows a spinner and blocks interaction while true.
     * Sets aria-busy so screen readers announce the pending state.
     * Only available on <button> — not on the Link form, where navigation
     * is instantaneous and a loading state doesn't apply.
     */
    loading?: boolean;
  };

// ─── <a> / Link form ──────────────────────────────────────────────────────────

type ButtonLinkProps = Omit<ComponentPropsWithoutRef<typeof Link>, "href"> &
  ButtonVariants & {
    href: string;
  };

export type ButtonProps = ButtonElementProps | ButtonLinkProps;

/**
 * Primary interactive element for all CTAs.
 *
 * Renders a <button> when no `href` is given, or a Next.js <Link> when
 * `href` is a string — correct HTML semantics without a separate component.
 *
 * The `loading` prop (button form only) shows a Loader2 spinner, sets
 * aria-busy, and disables pointer events until the async action resolves.
 *
 * Usage:
 *   <Button variant="primary" size="lg" loading={isPending}>Send Message</Button>
 *   <Button href="/portfolio" variant="secondary">See Our Work</Button>
 */
export const Button = forwardRef<
  HTMLButtonElement | HTMLAnchorElement,
  ButtonProps
>(function Button({ className, variant, size, ...props }, ref) {
  const classes = cn(buttonVariants({ variant, size }), className);

  // ── Link path ──────────────────────────────────────────────────────────────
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

  // ── Button path ────────────────────────────────────────────────────────────
  // Safe to destructure `loading` here — the href guard above narrows the type.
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
