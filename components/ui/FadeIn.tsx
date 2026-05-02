"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { cn } from "@/lib/utils";

interface FadeInProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  /** Direction the element slides in from. Defaults to "up". */
  direction?: "up" | "down" | "left" | "right" | "none";
  /** Viewport margin before the animation triggers. Defaults to "0px". */
  margin?: string;
}

const OFFSETS: Record<NonNullable<FadeInProps["direction"]>, object> = {
  up:    { y: 28 },
  down:  { y: -28 },
  left:  { x: 28 },
  right: { x: -28 },
  none:  {},
};

/**
 * Wraps children in a motion.div that fades + slides in once when scrolled
 * into view. Animates only once (once: true) so re-scrolling doesn't replay.
 *
 * Usage:
 *   <FadeIn delay={0.1} direction="up">
 *     <Card>...</Card>
 *   </FadeIn>
 */
export function FadeIn({
  children,
  className,
  delay = 0,
  direction = "up",
  margin = "0px",
}: FadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin } as Parameters<typeof useInView>[1]);

  return (
    <motion.div
      ref={ref}
      variants={{
        hidden: { opacity: 0, ...OFFSETS[direction] },
        visible: { opacity: 1, x: 0, y: 0 },
      }}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      transition={{ duration: 0.5, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(className)}
    >
      {children}
    </motion.div>
  );
}
