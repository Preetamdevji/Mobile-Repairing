"use client";

import { PhoneCall } from "lucide-react";

export function StickyCallButton() {
  return (
    <a
      href="tel:5553456789"
      aria-label="Call QuickFix Tech at (555) 345-6789"
      className="md:hidden fixed bottom-6 right-6 z-50 flex items-center justify-center w-14 h-14 rounded-full bg-[var(--color-brand-primary)] text-white shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--color-brand-primary)]"
      style={{
        animation: "qf-pulse 2s ease-in-out infinite",
        boxShadow: "0 4px 20px rgba(59,130,246,0.45)",
      }}
    >
      <PhoneCall size={22} aria-hidden="true" />
      <style>{`
        @keyframes qf-pulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.05); }
        }
      `}</style>
    </a>
  );
}
