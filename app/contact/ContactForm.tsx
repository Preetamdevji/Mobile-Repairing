"use client";

import { useState } from "react";
import { Button, Input, Select, Textarea } from "@/components/ui";
import { siteContent } from "@/content/site-content";

const { form } = siteContent.contact;

interface FormState {
  name: string;
  email: string;
  company: string;
  phone: string;
  service: string;
  budget: string;
  message: string;
  botcheck: boolean;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMPTY: FormState = {
  name: "",
  email: "",
  company: "",
  phone: "",
  service: "",
  budget: "",
  message: "",
  botcheck: false,
};

function validateEmail(v: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
}

export function ContactForm() {
  const [fields, setFields] = useState<FormState>(EMPTY);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");

  function update(field: keyof FormState) {
    return (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
      setFields((prev) => ({ ...prev, [field]: e.target.value }));
      // Clear error on change
      if (errors[field as keyof FormErrors]) {
        setErrors((prev) => ({ ...prev, [field]: undefined }));
      }
    };
  }

  function validate(): boolean {
    const next: FormErrors = {};
    if (!fields.name.trim()) next.name = "Full name is required.";
    if (!fields.email.trim()) {
      next.email = "Email address is required.";
    } else if (!validateEmail(fields.email)) {
      next.email = "Please enter a valid email address.";
    }
    if (fields.message.trim().length < 20) {
      next.message = "Message must be at least 20 characters.";
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY,
          subject: `New contact form submission from ${fields.name}`,
          from_name: "Agency Website",
          name: fields.name,
          email: fields.email,
          company: fields.company,
          phone: fields.phone,
          service: fields.service,
          budget: fields.budget,
          message: fields.message,
          botcheck: fields.botcheck,
        }),
      });
      const data = (await res.json()) as { success: boolean };
      if (data.success) {
        setStatus("success");
        setFields(EMPTY);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  if (status === "success") {
    return (
      <div className="rounded-[var(--radius-card)] border border-[var(--color-gold)]/30 bg-[var(--color-bg-tertiary)] p-8 text-center">
        <p className="text-[var(--color-gold)] font-semibold text-lg mb-2">Message sent!</p>
        <p className="text-[var(--color-text-muted)] text-sm">{form.successMessage}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm text-[var(--color-text-muted)] underline hover:text-white transition-colors focus-visible:outline-none"
        >
          Send another message
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate aria-label="Contact form">
      <div className="space-y-5">
        {/* Name + Email row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="cf-name" className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5">
              {form.nameLabel} <span className="text-[var(--color-gold)]" aria-hidden="true">*</span>
            </label>
            <Input
              id="cf-name"
              type="text"
              placeholder={form.namePlaceholder}
              value={fields.name}
              onChange={update("name")}
              autoComplete="name"
              required
              aria-required="true"
              aria-invalid={!!errors.name || undefined}
              aria-describedby={errors.name ? "cf-name-error" : undefined}
            />
            {errors.name && (
              <p id="cf-name-error" className="mt-1.5 text-xs text-red-400" role="alert">{errors.name}</p>
            )}
          </div>

          <div>
            <label htmlFor="cf-email" className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5">
              {form.emailLabel} <span className="text-[var(--color-gold)]" aria-hidden="true">*</span>
            </label>
            <Input
              id="cf-email"
              type="email"
              placeholder={form.emailPlaceholder}
              value={fields.email}
              onChange={update("email")}
              autoComplete="email"
              required
              aria-required="true"
              aria-invalid={!!errors.email || undefined}
              aria-describedby={errors.email ? "cf-email-error" : undefined}
            />
            {errors.email && (
              <p id="cf-email-error" className="mt-1.5 text-xs text-red-400" role="alert">{errors.email}</p>
            )}
          </div>
        </div>

        {/* Company + Phone row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="cf-company" className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5">
              {form.companyLabel}
            </label>
            <Input
              id="cf-company"
              type="text"
              placeholder={form.companyPlaceholder}
              value={fields.company}
              onChange={update("company")}
              autoComplete="organization"
            />
          </div>

          <div>
            <label htmlFor="cf-phone" className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5">
              {form.phoneLabel}
            </label>
            <Input
              id="cf-phone"
              type="tel"
              placeholder={form.phonePlaceholder}
              value={fields.phone}
              onChange={update("phone")}
              autoComplete="tel"
            />
          </div>
        </div>

        {/* Service + Budget row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div>
            <label htmlFor="cf-service" className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5">
              {form.serviceLabel}
            </label>
            <Select
              id="cf-service"
              value={fields.service}
              onChange={update("service")}
            >
              <option value="">Select a service…</option>
              {form.serviceOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </Select>
          </div>

          <div>
            <label htmlFor="cf-budget" className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5">
              {form.budgetLabel}
            </label>
            <Select
              id="cf-budget"
              value={fields.budget}
              onChange={update("budget")}
            >
              <option value="">Select a budget range…</option>
              {form.budgetOptions.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </Select>
          </div>
        </div>

        {/* Message */}
        <div>
          <label htmlFor="cf-message" className="block text-sm font-medium text-[var(--color-text-body)] mb-1.5">
            {form.messageLabel} <span className="text-[var(--color-gold)]" aria-hidden="true">*</span>
          </label>
          <Textarea
            id="cf-message"
            placeholder={form.messagePlaceholder}
            value={fields.message}
            onChange={update("message")}
            rows={5}
            required
            aria-required="true"
            aria-invalid={!!errors.message || undefined}
            aria-describedby={errors.message ? "cf-message-error" : undefined}
          />
          {errors.message && (
            <p id="cf-message-error" className="mt-1.5 text-xs text-red-400" role="alert">{errors.message}</p>
          )}
        </div>

        {/* Honeypot — must remain unchecked; bots autofill it and Web3Forms rejects silently */}
        <input
          type="checkbox"
          name="botcheck"
          tabIndex={-1}
          autoComplete="off"
          style={{ display: "none" }}
          checked={fields.botcheck}
          onChange={(e) => setFields((prev) => ({ ...prev, botcheck: e.target.checked }))}
        />

        {/* Error banner */}
        {status === "error" && (
          <p className="text-sm text-red-400 rounded-md border border-red-500/30 bg-red-500/10 px-4 py-3" role="alert">
            {form.errorMessage}
          </p>
        )}

        {/* Submit */}
        <Button
          type="submit"
          size="lg"
          loading={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {form.submitLabel}
        </Button>
      </div>
    </form>
  );
}
