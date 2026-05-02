"use client";

import { useState } from "react";
import { Button } from "@/components/ui";

const QUOTE_DATA: Record<string, Record<string, string>> = {
  "iPhone 15": {
    "Screen Replacement": "$229 · 45 min",
    "Battery Replacement": "$99 · 30 min",
    "Charging Port": "$89 · 1 hr",
  },
  "iPhone 14": {
    "Screen Replacement": "$199 · 45 min",
    "Battery Replacement": "$89 · 30 min",
    "Charging Port": "$89 · 1 hr",
  },
  "iPhone 13 / Older": {
    "Screen Replacement": "$129-$179 · 30 min",
    "Battery Replacement": "$79-$89 · 30 min",
    "Charging Port": "$89 · 1 hr",
  },
  "Samsung Galaxy": {
    "Screen Replacement": "$179-$269 · 1 hr",
    "Battery Replacement": "$129 · 45 min",
    "Charging Port": "$129 · 1 hr",
  },
  "iPad Pro": {
    "Screen Replacement": "$279-$329 · 2-3 hrs",
    "Battery Replacement": "$179 · 2 hrs",
  },
  "iPad / Tablet": {
    "Screen Replacement": "$179-$199 · 2 hrs",
    "Battery Replacement": "$129 · 2 hrs",
  },
  "MacBook Pro": {
    "Screen Replacement": "$649+ · 1-2 days",
    "Battery Replacement": "$249 · same day",
    "Keyboard Repair": "$199+ · 1 day",
  },
  "MacBook Air": {
    "Screen Replacement": "$499 · 1-2 days",
    "Battery Replacement": "$199 · same day",
    "Keyboard Repair": "$199+ · 1 day",
  },
  "Windows Laptop": {
    "Screen Replacement": "$199-$329 · 1-2 days",
    "Battery Replacement": "$149 · same day",
    "Slow Performance": "$79 · 1-2 hrs",
  },
  "Desktop PC": {
    "Won't Boot Diagnostic": "FREE · 30 min",
    "Slow Performance": "$99 · 1-2 hrs",
    "Virus Removal": "$129 · 1-2 hrs",
  },
  "Apple Watch": {
    "Screen Replacement": "$179-$249 · 2-3 days",
    "Battery Replacement": "$99 · 1-2 days",
  },
};

const DEVICE_ORDER = [
  "iPhone 15",
  "iPhone 14",
  "iPhone 13 / Older",
  "Samsung Galaxy",
  "iPad Pro",
  "iPad / Tablet",
  "MacBook Pro",
  "MacBook Air",
  "Windows Laptop",
  "Desktop PC",
  "Apple Watch",
];

export function QuoteCalculator() {
  const [device, setDevice] = useState("");
  const [service, setService] = useState("");

  const availableServices = device ? Object.keys(QUOTE_DATA[device] ?? {}) : [];
  const result = device && service ? QUOTE_DATA[device]?.[service] : null;

  const [price, time] = result ? result.split(" · ") : [null, null];

  function handleDeviceChange(val: string) {
    setDevice(val);
    setService("");
  }

  return (
    <div className="rounded-[var(--radius-card)] border border-[var(--color-brand-primary)]/25 bg-[var(--color-bg-secondary)] p-6 sm:p-8 [box-shadow:0_0_40px_rgba(59,130,246,0.08)]">
      <h2 className="[font-family:var(--font-heading)] font-bold text-[var(--color-text-heading)] text-2xl mb-1">
        Get an Instant Quote
      </h2>
      <p className="text-sm text-[var(--color-text-muted)] mb-6">
        Pick your device + issue. We&apos;ll give you a price right now.
      </p>

      {/* Device dropdown */}
      <div className="mb-4">
        <label
          htmlFor="quote-device"
          className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5"
        >
          Device
        </label>
        <div className="relative">
          <select
            id="quote-device"
            value={device}
            onChange={(e) => handleDeviceChange(e.target.value)}
            className="w-full h-11 pl-4 pr-10 rounded-[var(--radius-button)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-body)] text-sm appearance-none outline-none focus:border-[var(--color-brand-primary)]/60 focus:[box-shadow:0_0_0_3px_rgba(59,130,246,0.15)] transition-colors cursor-pointer"
          >
            <option value="">Select a device…</option>
            {DEVICE_ORDER.map((d) => (
              <option key={d} value={d}>{d}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[var(--color-text-muted)]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>

      {/* Service dropdown */}
      <div className="mb-6">
        <label
          htmlFor="quote-service"
          className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5"
        >
          Issue / Service
        </label>
        <div className="relative">
          <select
            id="quote-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            disabled={!device}
            className="w-full h-11 pl-4 pr-10 rounded-[var(--radius-button)] bg-[var(--color-bg-tertiary)] border border-[var(--color-border)] text-[var(--color-text-body)] text-sm appearance-none outline-none focus:border-[var(--color-brand-primary)]/60 focus:[box-shadow:0_0_0_3px_rgba(59,130,246,0.15)] transition-colors cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <option value="">{device ? "Select a service…" : "Select a device first…"}</option>
            {availableServices.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
          <span className="pointer-events-none absolute inset-y-0 right-3 flex items-center text-[var(--color-text-muted)]">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M4 6l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </span>
        </div>
      </div>

      {/* Result */}
      {device && service && (
        <div className="rounded-[var(--radius-button)] border border-[var(--color-brand-primary)]/30 bg-[var(--color-brand-primary)]/5 p-5 mb-5">
          {result ? (
            <div className="flex flex-col sm:flex-row sm:items-center gap-4">
              <div className="flex-1">
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="text-2xl font-bold [font-family:var(--font-heading)] text-[var(--color-brand-primary)]">
                    {price}
                  </span>
                </div>
                <p className="text-sm text-[var(--color-text-muted)]">
                  Est. time: <span className="text-[var(--color-text-body)]">{time}</span>
                </p>
              </div>
              <Button href="/contact" size="sm">
                Walk In Today
              </Button>
            </div>
          ) : (
            <p className="text-sm text-[var(--color-text-muted)]">
              Call us at{" "}
              <a
                href="tel:5553456789"
                className="text-[var(--color-brand-primary)] font-semibold hover:underline"
              >
                (555) 345-6789
              </a>{" "}
              for a custom quote on this repair.
            </p>
          )}
        </div>
      )}

      {!device && (
        <p className="text-xs text-[var(--color-text-muted)] text-center">
          Don&apos;t see your device?{" "}
          <a href="tel:5553456789" className="text-[var(--color-brand-primary)] hover:underline">
            Call (555) 345-6789
          </a>
          {" "}— we quote in 60 seconds.
        </p>
      )}
    </div>
  );
}
