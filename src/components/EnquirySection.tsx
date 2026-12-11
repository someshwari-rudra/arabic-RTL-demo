"use client";

import React, { useId, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  Phone,
  X,
} from "lucide-react";
import { Locale, SiteContent } from "@/lib/dictionary";
import { WireframeGlobe } from "@/components/ui/wireframe-globe";

interface EnquirySectionProps {
  locale: Locale;
  content: SiteContent;
  selectedService?: string | null;
  onClearService?: () => void;
}

interface FormValues {
  fullName: string;
  phone: string;
  email: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
  form?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_REGEX = /^[+\d\s().-]{7,20}$/;

export function EnquirySection({
  locale,
  content,
  selectedService,
  onClearService,
}: EnquirySectionProps) {
  const isRtl = locale === "ar";
  const DirectionalArrow = isRtl ? ArrowLeft : ArrowRight;
  const formIdPrefix = useId();

  const [values, setValues] = useState<FormValues>({
    fullName: "",
    phone: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [demoReference, setDemoReference] = useState<string | null>(null);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const phoneRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const validate = (nextValues: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    const { errors: errCopy } = content.contact.form;

    if (!nextValues.fullName.trim()) {
      nextErrors.fullName = errCopy.fullNameRequired;
    }

    const trimmedPhone = nextValues.phone.trim();
    if (!trimmedPhone) {
      nextErrors.phone = errCopy.phoneRequired;
    } else if (!PHONE_REGEX.test(trimmedPhone)) {
      nextErrors.phone = errCopy.phoneInvalid;
    }

    const trimmedEmail = nextValues.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = errCopy.emailRequired;
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = errCopy.emailInvalid;
    }

    if (!nextValues.message.trim()) {
      nextErrors.message = errCopy.messageRequired;
    }

    return nextErrors;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (demoReference) {
      setDemoReference(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      if (validationErrors.fullName) fullNameRef.current?.focus();
      else if (validationErrors.phone) phoneRef.current?.focus();
      else if (validationErrors.email) emailRef.current?.focus();
      else if (validationErrors.message) messageRef.current?.focus();
      return;
    }

    setIsSubmitting(true);
    setErrors({});
    setDemoReference(null);

    try {
      const response = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...values,
          service: selectedService ?? undefined,
          locale,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        referenceId?: string;
      };

      if (!response.ok || !data.ok || !data.referenceId) {
        setErrors({ form: content.contact.form.errors.submitFailed });
        return;
      }

      setDemoReference(data.referenceId);
      setValues({
        fullName: "",
        phone: "",
        email: "",
        message: "",
      });
    } catch {
      setErrors({ form: content.contact.form.errors.submitFailed });
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputBaseClass =
    "w-full min-h-[48px] px-3.5 py-2.5 rounded-[var(--radius-control)] border bg-[var(--color-paper)] text-[var(--color-ink)] placeholder:text-[var(--color-muted)] text-[0.95rem] transition-colors duration-150";

  return (
    <section
      id="contact"
      className="pt-16 md:pt-24 lg:pt-28 pb-16 md:pb-24 bg-[var(--color-paper)]"
    >
      <div className="container-editorial">
        {/* Centered section header */}
        <div className="text-center max-w-[54ch] mx-auto mb-12 lg:mb-16">
          <div
            className="w-14 h-[2px] bg-[var(--color-accent)] mx-auto mb-4"
            aria-hidden="true"
          />
          <h2
            className={`font-semibold text-[var(--color-primary)] ${
              isRtl
                ? "text-[2rem] sm:text-[2.5rem] lg:text-[3rem]"
                : "text-[2rem] sm:text-[2.625rem] lg:text-[3.125rem] tracking-[-0.025em] leading-[1.08]"
            }`}
          >
            {content.contact.heading}
          </h2>
          <p className="mt-4 text-[1rem] md:text-[1.0625rem] text-[var(--color-ink-2)]">
            {content.contact.supporting}
          </p>
        </div>

        {/* Two-column layout: Direct channels + rotating globe | Send a message card */}
        <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,0.88fr)_minmax(0,1.12fr)] gap-10 lg:gap-14 items-stretch">
          {/* Start column: Get in touch + infinitely rotating wireframe globe */}
          <div className="flex flex-col justify-between pt-2">
            <div>
              <h3
                className={`text-[1.375rem] font-semibold text-[var(--color-primary)] ${
                  isRtl ? "" : "tracking-[-0.015em]"
                }`}
              >
                {content.contact.directLabel}
              </h3>
              <p className="mt-2 text-[0.95rem] text-[var(--color-ink-2)] max-w-[40ch]">
                {content.contact.hoursLabel}: {content.contact.hoursValue}
              </p>

              <dl className="mt-7 space-y-4">
                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-[var(--radius-control)] bg-[var(--color-paper-2)] border border-[var(--color-rule)] flex items-center justify-center shrink-0">
                    <Mail
                      className="w-4 h-4 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <dt className="sr-only">{content.contact.emailLabel}</dt>
                    <dd className="font-medium text-[var(--color-primary)]">
                      <a
                        href={`mailto:${content.contact.emailValue}`}
                        dir="ltr"
                        className="inline-block hover:text-[var(--color-accent)] transition-colors duration-150 break-all"
                      >
                        {content.contact.emailValue}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-[var(--radius-control)] bg-[var(--color-paper-2)] border border-[var(--color-rule)] flex items-center justify-center shrink-0">
                    <Phone
                      className="w-4 h-4 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <dt className="sr-only">{content.contact.phoneLabel}</dt>
                    <dd className="font-medium text-[var(--color-primary)]">
                      <a
                        href={`tel:${content.contact.phoneValue.replace(/\s+/g, "")}`}
                        dir="ltr"
                        className="inline-block hover:text-[var(--color-accent)] transition-colors duration-150 tabular-nums"
                      >
                        {content.contact.phoneValue}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-[var(--radius-control)] bg-[var(--color-paper-2)] border border-[var(--color-rule)] flex items-center justify-center shrink-0">
                    <MapPin
                      className="w-4 h-4 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <dt className="sr-only">{content.contact.addressLabel}</dt>
                    <dd className="text-[var(--color-ink)]">
                      {content.contact.addressValue}
                    </dd>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <span className="w-10 h-10 rounded-[var(--radius-control)] bg-[var(--color-paper-2)] border border-[var(--color-rule)] flex items-center justify-center shrink-0">
                    <Clock
                      className="w-4 h-4 text-[var(--color-accent)]"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <dt className="sr-only">{content.contact.hoursLabel}</dt>
                    <dd className="text-[var(--color-ink-2)] text-[0.9375rem]">
                      {content.contact.hoursValue}
                    </dd>
                  </div>
                </div>
              </dl>
            </div>

            {/* Infinitely rotating wireframe globe anchored at bottom */}
            <div className="mt-6 lg:mt-4 max-h-[220px] sm:max-h-[280px] lg:max-h-[340px] overflow-hidden flex items-start justify-center">
              <WireframeGlobe size={480} className="w-full max-w-[320px] sm:max-w-[420px] lg:max-w-[480px]" />
            </div>
          </div>

          {/* End column: Send a message card */}
          <div className="bg-[var(--color-paper-2)] border border-[var(--color-rule)] rounded-[16px] p-6 sm:p-8 lg:p-10">
            <div className="pb-5 mb-6 border-b border-dotted border-[var(--color-rule-strong)]">
              <h3
                className={`text-[1.375rem] font-semibold text-[var(--color-primary)] ${
                  isRtl ? "" : "tracking-[-0.015em]"
                }`}
              >
                {isRtl ? "أرسل رسالة" : "Send a message"}
              </h3>
              <p className="mt-1.5 text-[0.9375rem] text-[var(--color-ink-2)]">
                {isRtl
                  ? "أكمل النموذج وسيتواصل معك فريقنا الاستشاري في أقرب وقت."
                  : "Fill out the form and our advisory desk will get back to you promptly."}
              </p>
            </div>

            {selectedService && (
              <div className="mb-6 flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-[var(--radius-control)] bg-[var(--color-paper)] border border-[var(--color-rule-strong)] text-[0.875rem]">
                <span className="text-[var(--color-ink-2)]">
                  {content.contact.form.selectedServiceLabel}:{" "}
                  <strong className="font-medium text-[var(--color-primary)]">
                    {selectedService}
                  </strong>
                </span>
                {onClearService && (
                  <button
                    type="button"
                    onClick={onClearService}
                    aria-label={content.contact.form.clearServiceLabel}
                    className="inline-flex items-center gap-1 text-[var(--color-muted)] hover:text-[var(--color-primary)] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{content.contact.form.clearServiceLabel}</span>
                  </button>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {/* Full Name & Phone row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor={`${formIdPrefix}-fullName`}
                    className={`block text-[0.8125rem] font-medium text-[var(--color-primary)] mb-1.5 ${
                      isRtl ? "" : "uppercase tracking-[0.04em]"
                    }`}
                  >
                    {content.contact.form.fullNameLabel}{" "}
                    <span className="text-[var(--color-accent)]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    ref={fullNameRef}
                    id={`${formIdPrefix}-fullName`}
                    name="fullName"
                    type="text"
                    autoComplete="name"
                    required
                    value={values.fullName}
                    onChange={(e) => handleChange("fullName", e.target.value)}
                    placeholder={content.contact.form.fullNamePlaceholder}
                    aria-invalid={Boolean(errors.fullName)}
                    aria-describedby={
                      errors.fullName ? `${formIdPrefix}-fullName-err` : undefined
                    }
                    className={`${inputBaseClass} ${
                      errors.fullName
                        ? "border-[var(--color-error)]"
                        : "border-[var(--color-rule-strong)] focus:border-[var(--color-accent)]"
                    }`}
                  />
                  <p
                    id={`${formIdPrefix}-fullName-err`}
                    role={errors.fullName ? "alert" : undefined}
                    className="mt-1 min-h-[1.125rem] text-[0.8125rem] text-[var(--color-error)]"
                  >
                    {errors.fullName ?? ""}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor={`${formIdPrefix}-phone`}
                    className={`block text-[0.8125rem] font-medium text-[var(--color-primary)] mb-1.5 ${
                      isRtl ? "" : "uppercase tracking-[0.04em]"
                    }`}
                  >
                    {content.contact.form.phoneLabel}{" "}
                    <span className="text-[var(--color-accent)]" aria-hidden="true">
                      *
                    </span>
                  </label>
                  <input
                    ref={phoneRef}
                    id={`${formIdPrefix}-phone`}
                    name="phone"
                    type="tel"
                    inputMode="tel"
                    autoComplete="tel"
                    dir="ltr"
                    required
                    value={values.phone}
                    onChange={(e) => handleChange("phone", e.target.value)}
                    placeholder={content.contact.form.phonePlaceholder}
                    aria-invalid={Boolean(errors.phone)}
                    aria-describedby={
                      errors.phone ? `${formIdPrefix}-phone-err` : undefined
                    }
                    className={`${inputBaseClass} ${
                      isRtl ? "text-right" : "text-left"
                    } ${
                      errors.phone
                        ? "border-[var(--color-error)]"
                        : "border-[var(--color-rule-strong)] focus:border-[var(--color-accent)]"
                    }`}
                  />
                  <p
                    id={`${formIdPrefix}-phone-err`}
                    role={errors.phone ? "alert" : undefined}
                    className="mt-1 min-h-[1.125rem] text-[0.8125rem] text-[var(--color-error)]"
                  >
                    {errors.phone ?? ""}
                  </p>
                </div>
              </div>

              {/* Email */}
              <div>
                <label
                  htmlFor={`${formIdPrefix}-email`}
                  className={`block text-[0.8125rem] font-medium text-[var(--color-primary)] mb-1.5 ${
                    isRtl ? "" : "uppercase tracking-[0.04em]"
                  }`}
                >
                  {content.contact.form.emailLabel}{" "}
                  <span className="text-[var(--color-accent)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <input
                  ref={emailRef}
                  id={`${formIdPrefix}-email`}
                  name="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  dir="ltr"
                  required
                  value={values.email}
                  onChange={(e) => handleChange("email", e.target.value)}
                  placeholder={content.contact.form.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={
                    errors.email ? `${formIdPrefix}-email-err` : undefined
                  }
                  className={`${inputBaseClass} ${
                    isRtl ? "text-right" : "text-left"
                  } ${
                    errors.email
                      ? "border-[var(--color-error)]"
                      : "border-[var(--color-rule-strong)] focus:border-[var(--color-accent)]"
                  }`}
                />
                <p
                  id={`${formIdPrefix}-email-err`}
                  role={errors.email ? "alert" : undefined}
                  className="mt-1 min-h-[1.125rem] text-[0.8125rem] text-[var(--color-error)]"
                >
                  {errors.email ?? ""}
                </p>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor={`${formIdPrefix}-message`}
                  className={`block text-[0.8125rem] font-medium text-[var(--color-primary)] mb-1.5 ${
                    isRtl ? "" : "uppercase tracking-[0.04em]"
                  }`}
                >
                  {content.contact.form.messageLabel}{" "}
                  <span className="text-[var(--color-accent)]" aria-hidden="true">
                    *
                  </span>
                </label>
                <textarea
                  ref={messageRef}
                  id={`${formIdPrefix}-message`}
                  name="message"
                  rows={4}
                  required
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  placeholder={content.contact.form.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={
                    errors.message ? `${formIdPrefix}-message-err` : undefined
                  }
                  className={`${inputBaseClass} min-h-[120px] resize-y ${
                    errors.message
                      ? "border-[var(--color-error)]"
                      : "border-[var(--color-rule-strong)] focus:border-[var(--color-accent)]"
                  }`}
                />
                <p
                  id={`${formIdPrefix}-message-err`}
                  role={errors.message ? "alert" : undefined}
                  className="mt-1 min-h-[1.125rem] text-[0.8125rem] text-[var(--color-error)]"
                >
                  {errors.message ?? ""}
                </p>
              </div>

              {/* Submit + Demo notice */}
              <div className="pt-2 flex flex-col gap-3">
                <div>
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    aria-busy={isSubmitting}
                    className="btn-primary group w-full sm:w-auto"
                  >
                    <span>
                      {isSubmitting
                        ? content.contact.form.submittingButton
                        : content.contact.form.submitButton}
                    </span>
                    <DirectionalArrow
                      className="w-4 h-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>

                <p className="text-[0.8125rem] text-[var(--color-muted)]">
                  {content.contact.form.demoNotice}
                </p>
              </div>

              {/* Server-level error or documented demo confirmation */}
              {errors.form && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 p-3.5 rounded-[var(--radius-control)] border border-[var(--color-error)] bg-[var(--color-error-surface)] text-[var(--color-error)] text-[0.9375rem]"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{errors.form}</span>
                </div>
              )}

              {demoReference && (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex items-start gap-2.5 p-3.5 rounded-[var(--radius-control)] border border-[var(--color-success)] bg-[var(--color-success-surface)] text-[var(--color-success)] text-[0.9375rem]"
                >
                  <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <span>
                    {content.contact.form.demoSuccessPrefix}{" "}
                    <strong dir="ltr" className="font-semibold tabular-nums">
                      {demoReference}
                    </strong>
                    {content.contact.form.demoSuccessSuffix}
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
