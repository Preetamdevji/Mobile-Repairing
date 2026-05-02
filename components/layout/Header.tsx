"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui";
import { siteContent } from "@/content/site-content";
import { cn } from "@/lib/utils";

const { nav } = siteContent;

export function Header() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Gain backdrop-blur background after scrolling past the hero fold
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll(); // set correct state on mount (e.g. page refreshed mid-scroll)
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close drawer on route change (back button, programmatic navigation)
  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  // Prevent body scroll while drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-black/85 backdrop-blur-md border-b border-[var(--color-border)]"
          : "bg-transparent border-b border-transparent"
      )}
    >
      {/* ── Main bar ──────────────────────────────────────────────────────── */}
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-8">

          {/* Logo */}
          <Link
            href="/"
            onClick={close}
            className="text-gold-gradient shrink-0 text-xl font-bold [font-family:var(--font-heading)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] rounded-sm"
            aria-label={`${nav.logo} — home`}
          >
            {nav.logo}
          </Link>

          {/* Desktop nav — hidden below md */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {nav.items.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "relative px-3 py-2 text-sm rounded-md transition-colors duration-150",
                    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]",
                    isActive
                      ? "text-white"
                      : "text-[var(--color-text-muted)] hover:text-white"
                  )}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                  {/* Active underline */}
                  {isActive && (
                    <span
                      className="absolute inset-x-3 -bottom-px h-px bg-[var(--color-gold)]"
                      aria-hidden="true"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <Button
            href={nav.ctaHref}
            size="sm"
            className="hidden md:inline-flex shrink-0"
          >
            {nav.ctaLabel}
          </Button>

          {/* Mobile hamburger — visible below md */}
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            className={cn(
              "md:hidden flex items-center justify-center w-10 h-10 rounded-md",
              "text-[var(--color-text-body)] hover:text-white hover:bg-[var(--color-bg-tertiary)]",
              "transition-colors duration-150",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]"
            )}
          >
            {isOpen ? (
              <X size={22} aria-hidden="true" />
            ) : (
              <Menu size={22} aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ─────────────────────────────────────────────────── */}
      {/*
        AnimatePresence lets framer-motion animate the drawer out on close.
        height: 0 → "auto" gives a natural accordion feel without needing
        a fixed pixel height (content length varies).
      */}
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id="mobile-nav"
            key="mobile-nav"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22, ease: "easeInOut" }}
            className="md:hidden overflow-hidden border-t border-[var(--color-border)] bg-black/95 backdrop-blur-md"
          >
            <nav
              className="flex flex-col px-4 pt-3 pb-5 gap-0.5"
              aria-label="Mobile navigation"
            >
              {nav.items.map((item) => {
                const isActive =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={close}
                    aria-current={isActive ? "page" : undefined}
                    className={cn(
                      "flex items-center px-3 py-3 rounded-md text-base font-medium",
                      "transition-colors duration-150",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)]",
                      isActive
                        ? "text-white bg-[var(--color-bg-tertiary)]"
                        : "text-[var(--color-text-muted)] hover:text-white hover:bg-[var(--color-bg-tertiary)]/60"
                    )}
                  >
                    {item.label}
                    {isActive && (
                      <span
                        className="ml-auto w-1.5 h-1.5 rounded-full bg-[var(--color-gold)]"
                        aria-hidden="true"
                      />
                    )}
                  </Link>
                );
              })}

              {/* CTA — full width in drawer */}
              <div className="mt-3 pt-3 border-t border-[var(--color-border)]">
                <Button
                  href={nav.ctaHref}
                  size="md"
                  onClick={close}
                  className="w-full"
                >
                  {nav.ctaLabel}
                </Button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
