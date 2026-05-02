"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { FadeIn } from "@/components/ui/FadeIn";
import { siteContent } from "@/content/site-content";
import { cn } from "@/lib/utils";

interface FAQSectionProps {
  /** Override which FAQ data to show. Defaults to siteContent.home.faq. */
  items?: typeof siteContent.home.faq.items;
  headline?: string;
}

export function FAQSection({
  items = siteContent.home.faq.items,
  headline = siteContent.home.faq.headline,
}: FAQSectionProps) {
  /*
   * Set<number> rather than a single active index — each FAQ item manages
   * its open state independently so multiple can be open simultaneously.
   * Toggle: if the index is already in the Set, remove it; otherwise add it.
   */
  const [openItems, setOpenItems] = useState<Set<number>>(new Set());

  function toggle(index: number) {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  }

  return (
    <section
      className="py-20 lg:py-28 bg-[var(--color-bg-secondary)]"
      aria-labelledby="faq-heading"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <FadeIn className="text-center mb-12">
          <h2
            id="faq-heading"
            className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)]"
          >
            {headline}
          </h2>
        </FadeIn>

        {/* FAQ items */}
        <FadeIn direction="none">
          <dl className="mx-auto max-w-[780px] space-y-3">
            {items.map((item, index) => {
              const isOpen = openItems.has(index);
              const itemId = `faq-answer-${index}`;
              const triggerId = `faq-trigger-${index}`;

              return (
                <div
                  key={index}
                  className={cn(
                    "rounded-[var(--radius-card)] border transition-colors duration-200",
                    isOpen
                      ? "border-[var(--color-gold)]/30 bg-[var(--color-bg-tertiary)]"
                      : "border-[var(--color-border)] bg-[var(--color-bg-tertiary)]"
                  )}
                >
                  {/* Trigger button */}
                  <dt>
                    <button
                      id={triggerId}
                      type="button"
                      onClick={() => toggle(index)}
                      aria-expanded={isOpen}
                      aria-controls={itemId}
                      className={cn(
                        "w-full flex items-center justify-between gap-4 px-6 py-5 text-left",
                        "rounded-[var(--radius-card)]",
                        "transition-colors duration-150",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--color-gold)] focus-visible:ring-inset",
                        isOpen ? "text-white" : "text-[var(--color-text-body)] hover:text-white"
                      )}
                    >
                      <span className="font-medium text-base leading-snug pr-2">
                        {item.question}
                      </span>

                      {/* Plus / Minus icon — animates rotation */}
                      <span
                        className={cn(
                          "shrink-0 flex items-center justify-center w-7 h-7 rounded-full border transition-all duration-200",
                          isOpen
                            ? "border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 text-[var(--color-gold)]"
                            : "border-[var(--color-border)] text-[var(--color-text-muted)]"
                        )}
                        aria-hidden="true"
                      >
                        {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                      </span>
                    </button>
                  </dt>

                  {/* Answer — animated height */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.dd
                        id={itemId}
                        role="region"
                        aria-labelledby={triggerId}
                        key={itemId}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <p className="px-6 pb-5 text-sm text-[var(--color-text-muted)] leading-relaxed">
                          {item.answer}
                        </p>
                      </motion.dd>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </dl>
        </FadeIn>
      </div>
    </section>
  );
}
