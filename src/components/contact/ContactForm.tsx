"use client";

import React, { useState, useRef, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import { Send, CheckCircle2, AlertCircle, Loader2 } from "lucide-react";
import ShinyButton from "@/components/ui/ShinyButton";
import { validateContactForm, type ContactFormInput } from "@/lib/validation";
import { SERVICE_PAGES } from "@/data/services";
import { SITE_CONFIG } from "@/lib/utils";

type FieldErrors = Partial<Record<keyof ContactFormInput, string>>;

const SERVICE_OPTIONS = [
  ...SERVICE_PAGES.map((s) => ({ value: s.slug, label: s.title })),
  { value: "other", label: "Other" },
];

export default function ContactForm() {
  const searchParams = useSearchParams();
  const startedAtRef = useRef<number>(Date.now());

  const [selectedService, setSelectedService] = useState<string>("");
  const [formData, setFormData] = useState<ContactFormInput>({
    name: "",
    email: "",
    subject: "",
    message: "",
    website: "",
  });

  useEffect(() => {
    const param = searchParams.get("service");
    if (param) {
      const match = SERVICE_OPTIONS.find((opt) => opt.value === param);
      if (match) {
        setSelectedService(match.value);
        setFormData((prev) =>
          prev.subject ? prev : { ...prev, subject: `${match.label} Enquiry` }
        );
      }
    }
  }, [searchParams]);

  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [feedbackMessage, setFeedbackMessage] = useState<string>("");

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof ContactFormInput]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedbackMessage("");

    const validation = validateContactForm(formData);
    if (!validation.valid) {
      setErrors(validation.errors);
      setStatus("error");
      setFeedbackMessage("Please fix the highlighted fields before sending.");
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          service: selectedService || "other",
          startedAt: startedAtRef.current,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: FieldErrors;
      };

      if (!response.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setStatus("error");
        setFeedbackMessage(
          data.message ||
            `Something went wrong. Please email ${SITE_CONFIG.email} directly.`
        );
        return;
      }

      setStatus("success");
      setFeedbackMessage(
        data.message || "Thank you! Your message has been received."
      );
      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
        website: "",
      });
      startedAtRef.current = Date.now();
    } catch {
      setStatus("error");
      setFeedbackMessage(
        `Network error. Please try again or email ${SITE_CONFIG.email} directly.`
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="relative overflow-hidden rounded-3xl border border-[#292929] bg-[#171717] p-6 shadow-2xl sm:p-8"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-[#FF6B2C]/10 blur-3xl"
      />

      <h2 className="font-[family-name:var(--font-space-grotesk)] text-2xl font-bold text-[#F5F5F5]">
        Send a Message
      </h2>
      <p className="mt-1.5 text-sm text-[#A1A1A1]">
        Tell me about your brand, campaign goals, or website needs.
      </p>

      {/* Honeypot field for spam protection */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={formData.website}
          onChange={handleChange}
        />
      </div>

      <div className="mt-6 space-y-5">
        {/* Name */}
        <div>
          <label
            htmlFor="contact-name"
            className="block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
          >
            Name <span className="text-[#FF6B2C]">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="mt-2 w-full rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1A1]/50 transition-colors focus:border-[#FF6B2C] focus:outline-none"
          />
          {errors.name && (
            <p
              id="contact-name-error"
              role="alert"
              className="mt-1.5 text-xs text-[#FF8A45]"
            >
              {errors.name}
            </p>
          )}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="contact-email"
            className="block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
          >
            Email <span className="text-[#FF6B2C]">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={formData.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="mt-2 w-full rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1A1]/50 transition-colors focus:border-[#FF6B2C] focus:outline-none"
          />
          {errors.email && (
            <p
              id="contact-email-error"
              role="alert"
              className="mt-1.5 text-xs text-[#FF8A45]"
            >
              {errors.email}
            </p>
          )}
        </div>

        {/* Service */}
        <div>
          <label
            htmlFor="contact-service"
            className="block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
          >
            Service
          </label>
          <select
            id="contact-service"
            name="service"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="mt-2 w-full rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 text-sm text-[#F5F5F5] transition-colors focus:border-[#FF6B2C] focus:outline-none"
          >
            <option value="">Select a service (optional)</option>
            {SERVICE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Subject */}
        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
          >
            Subject <span className="text-[#FF6B2C]">*</span>
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            placeholder="e.g. Social Media Strategy, Meta Ads, SEO, Website"
            value={formData.subject}
            onChange={handleChange}
            aria-invalid={Boolean(errors.subject)}
            aria-describedby={
              errors.subject ? "contact-subject-error" : undefined
            }
            className="mt-2 w-full rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1A1]/50 transition-colors focus:border-[#FF6B2C] focus:outline-none"
          />
          {errors.subject && (
            <p
              id="contact-subject-error"
              role="alert"
              className="mt-1.5 text-xs text-[#FF8A45]"
            >
              {errors.subject}
            </p>
          )}
        </div>

        {/* Message */}
        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-semibold tracking-wider text-[#F5F5F5] uppercase"
          >
            Message <span className="text-[#FF6B2C]">*</span>
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            placeholder="Share a bit about your business, goals, and timeline..."
            value={formData.message}
            onChange={handleChange}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={
              errors.message ? "contact-message-error" : undefined
            }
            className="mt-2 w-full resize-y rounded-xl border border-[#292929] bg-[#111111] px-4 py-3 text-sm text-[#F5F5F5] placeholder-[#A1A1A1]/50 transition-colors focus:border-[#FF6B2C] focus:outline-none"
          />
          {errors.message && (
            <p
              id="contact-message-error"
              role="alert"
              className="mt-1.5 text-xs text-[#FF8A45]"
            >
              {errors.message}
            </p>
          )}
        </div>
      </div>

      {/* Status Feedback */}
      {status === "success" && feedbackMessage && (
        <div
          role="status"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
        >
          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {status === "error" && feedbackMessage && (
        <div
          role="alert"
          className="mt-5 flex items-start gap-2.5 rounded-xl border border-[#FF6B2C]/45 bg-[#FF6B2C]/10 p-3.5 text-sm text-[#FF8A45]"
        >
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#FF6B2C]" />
          <span>{feedbackMessage}</span>
        </div>
      )}

      {/* Submit Button */}
      <div className="mt-6">
        <ShinyButton
          type="submit"
          variant="primary"
          disabled={status === "submitting"}
          className="w-full"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <span>Send Message</span>
              <Send className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </>
          )}
        </ShinyButton>
      </div>
    </form>
  );
}
