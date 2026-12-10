"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import { FormField, Input, Textarea } from "@/components/ui/Form";
import { appendSubmission } from "@/lib/storage";
import { trackEvent } from "@/lib/analytics";
import type { ContactFormData } from "@/types/forms";
import { sanitizeText } from "@/utils/sanitize";
import { normalizePhone, validateEmail, validatePhone } from "@/utils/validation";

export default function ContactForm() {
  const [sent, setSent] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ mode: "onTouched" });

  const onSubmit = (data: ContactFormData) => {
    const cleaned: ContactFormData = {
      name: sanitizeText(data.name),
      email: sanitizeText(data.email),
      phone: data.phone ? normalizePhone(data.phone) : "",
      message: sanitizeText(data.message),
    };

    if (!appendSubmission("contactForm", { ...cleaned })) {
      setSaveError(true);
      return;
    }
    setSaveError(false);
    setSent(true);
    trackEvent("contact_submit");
    reset();
  };

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="rounded-md bg-white p-6 shadow-md">
      {sent && (
        <p role="status" className="mb-4 rounded-md bg-accent-green/20 p-3 font-semibold text-neutral-darkGray">
          Message sent! We&apos;ll reply within 24 hours.
        </p>
      )}

      <FormField label="Name" error={errors.name?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            autoComplete="name"
            aria-describedby={describedBy}
            invalid={!!errors.name}
            {...register("name", {
              required: "Name is required",
              minLength: { value: 2, message: "Minimum 2 characters" },
            })}
          />
        )}
      </FormField>

      <FormField label="Email" error={errors.email?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            aria-describedby={describedBy}
            invalid={!!errors.email}
            {...register("email", {
              required: "Email is required",
              validate: validateEmail,
            })}
          />
        )}
      </FormField>

      <FormField label="Phone (optional)" error={errors.phone?.message}>
        {(id, describedBy) => (
          <Input
            id={id}
            type="tel"
            autoComplete="tel"
            aria-describedby={describedBy}
            invalid={!!errors.phone}
            {...register("phone", {
              validate: (value) => !value || validatePhone(value),
            })}
          />
        )}
      </FormField>

      <FormField label="Message" error={errors.message?.message} required>
        {(id, describedBy) => (
          <Textarea
            id={id}
            aria-describedby={describedBy}
            maxLength={1000}
            invalid={!!errors.message}
            {...register("message", {
              required: "Message is required",
              minLength: { value: 10, message: "Minimum 10 characters" },
              maxLength: { value: 1000, message: "Maximum 1000 characters" },
            })}
          />
        )}
      </FormField>

      {saveError && (
        <p role="alert" className="mb-4 text-sm text-primary-red">
          We could not send your message. Please try again, or message us on WhatsApp.
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
