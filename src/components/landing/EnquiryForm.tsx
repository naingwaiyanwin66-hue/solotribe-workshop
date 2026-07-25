"use client";

import { FormEvent, useMemo, useState } from "react";
import { AlertCircle, CheckCircle2, Loader2 } from "lucide-react";
import { businessConfig } from "@/config/business";
import type { EnquiryFormData } from "@/types/lead";

type FormState = "idle" | "loading" | "success" | "error";

const initialFormData: EnquiryFormData = {
  fullName: "",
  email: "",
  phone: "",
  company: "",
  message: "",
};

function validateClientForm(data: EnquiryFormData): Partial<EnquiryFormData> {
  const errors: Partial<EnquiryFormData> = {};

  if (!data.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  if (!data.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!data.message.trim()) {
    errors.message = "Please enter a message.";
  }

  return errors;
}

export function EnquiryForm() {
  const [formData, setFormData] = useState<EnquiryFormData>(initialFormData);
  const [fieldErrors, setFieldErrors] = useState<Partial<EnquiryFormData>>({});
  const [formState, setFormState] = useState<FormState>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const isSubmitting = formState === "loading";

  const requiredLabel = useMemo(
    () => businessConfig.enquiry.fields,
    [],
  );

  const handleChange = (
    field: keyof EnquiryFormData,
    value: string,
  ) => {
    setFormData((current) => ({ ...current, [field]: value }));
    setFieldErrors((current) => ({ ...current, [field]: undefined }));
    if (formState === "error") {
      setFormState("idle");
      setErrorMessage("");
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) {
      return;
    }

    const clientErrors = validateClientForm(formData);
    if (Object.keys(clientErrors).length > 0) {
      setFieldErrors(clientErrors);
      return;
    }

    setFormState("loading");
    setErrorMessage("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = (await response.json()) as {
        message?: string;
        errors?: Partial<EnquiryFormData>;
      };

      if (!response.ok) {
        if (result.errors) {
          setFieldErrors(result.errors);
        }
        setFormState("error");
        setErrorMessage(
          result.message ??
            "Something went wrong while submitting your enquiry. Please try again.",
        );
        return;
      }

      setFormState("success");
      setFormData(initialFormData);
      setFieldErrors({});
    } catch {
      setFormState("error");
      setErrorMessage(
        "We could not connect to the server. Please check your connection and try again.",
      );
    }
  };

  return (
    <section id="contact" className="py-16 sm:py-20">
      <div className="mx-auto max-w-2xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="mb-4 text-3xl font-bold text-slate-900 sm:text-4xl">
            {businessConfig.enquiry.heading}
          </h2>
          <p className="text-lg leading-relaxed text-slate-600">
            {businessConfig.enquiry.supportingMessage}
          </p>
        </div>

        {formState === "success" ? (
          <div
            role="status"
            className="rounded-2xl border border-green-200 bg-green-50 p-6 text-green-800"
          >
            <div className="flex items-start gap-3">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{businessConfig.enquiry.successMessage}</p>
            </div>
          </div>
        ) : null}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 space-y-6 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
        >
          {formState === "error" && errorMessage ? (
            <div
              role="alert"
              className="flex items-start gap-3 rounded-lg border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
              <p>{errorMessage}</p>
            </div>
          ) : null}

          <div>
            <label htmlFor="fullName" className="mb-2 block text-sm font-medium text-slate-700">
              {requiredLabel.fullName.label}
              <span className="text-red-600"> *</span>
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              autoComplete="name"
              value={formData.fullName}
              onChange={(event) => handleChange("fullName", event.target.value)}
              aria-invalid={Boolean(fieldErrors.fullName)}
              aria-describedby={fieldErrors.fullName ? "fullName-error" : undefined}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
            {fieldErrors.fullName ? (
              <p id="fullName-error" className="mt-2 text-sm text-red-600">
                {fieldErrors.fullName}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-700">
              {requiredLabel.email.label}
              <span className="text-red-600"> *</span>
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={formData.email}
              onChange={(event) => handleChange("email", event.target.value)}
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
            {fieldErrors.email ? (
              <p id="email-error" className="mt-2 text-sm text-red-600">
                {fieldErrors.email}
              </p>
            ) : null}
          </div>

          <div>
            <label htmlFor="phone" className="mb-2 block text-sm font-medium text-slate-700">
              {requiredLabel.phone.label}
              <span className="text-slate-400"> (optional)</span>
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              autoComplete="tel"
              value={formData.phone}
              onChange={(event) => handleChange("phone", event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="company" className="mb-2 block text-sm font-medium text-slate-700">
              {requiredLabel.company.label}
              <span className="text-slate-400"> (optional)</span>
            </label>
            <input
              id="company"
              name="company"
              type="text"
              autoComplete="organization"
              value={formData.company}
              onChange={(event) => handleChange("company", event.target.value)}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
          </div>

          <div>
            <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-700">
              {requiredLabel.message.label}
              <span className="text-red-600"> *</span>
            </label>
            <textarea
              id="message"
              name="message"
              rows={5}
              value={formData.message}
              onChange={(event) => handleChange("message", event.target.value)}
              aria-invalid={Boolean(fieldErrors.message)}
              aria-describedby={fieldErrors.message ? "message-error" : undefined}
              className="w-full rounded-lg border border-slate-300 px-4 py-3 text-slate-900 focus:border-blue-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600"
            />
            {fieldErrors.message ? (
              <p id="message-error" className="mt-2 text-sm text-red-600">
                {fieldErrors.message}
              </p>
            ) : null}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:bg-blue-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                Submitting...
              </>
            ) : (
              businessConfig.enquiry.submitButton
            )}
          </button>
        </form>
      </div>
    </section>
  );
}
