"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import { FormField, Input, Select, Textarea } from "@/components/ui/Form";
import { BELT_LEVELS } from "@/constants/belts";
import { appendSubmission } from "@/lib/storage";
import { trackEvent } from "@/lib/analytics";
import type { FreeTrialFormData, TimingPreference } from "@/types/forms";
import { sanitizeText } from "@/utils/sanitize";
import { getWhatsAppLink } from "@/utils/whatsapp";
import {
  NAME_PATTERN,
  normalizePhone,
  validateAge,
  validateEmail,
  validatePhone,
} from "@/utils/validation";

const TIMINGS: TimingPreference[] = ["Morning", "Evening", "Weekend"];

function buildInquiryMessage(data: FreeTrialFormData): string {
  return [
    "Hi, I'd like to book a free trial class.",
    `Name: ${data.firstName}`,
    `Age: ${data.age}`,
    `Phone: ${data.phone}`,
    `Interested in: ${data.beltInterest} Belt, ${data.timingPreference} classes`,
  ].join("\n");
}

export default function FreeTrialForm() {
  const [submitted, setSubmitted] = useState<FreeTrialFormData | null>(null);
  const [saveError, setSaveError] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<FreeTrialFormData>({
    mode: "onTouched",
    defaultValues: { beltInterest: "White", timingPreference: "Evening" },
  });

  const age = watch("age");
  const isMinor = Number.isFinite(age) && age < 18;

  const onSubmit = (data: FreeTrialFormData) => {
    const cleaned: FreeTrialFormData = {
      ...data,
      firstName: sanitizeText(data.firstName),
      phone: normalizePhone(data.phone),
      parentName: sanitizeText(data.parentName),
      email: sanitizeText(data.email),
      specialNeeds: sanitizeText(data.specialNeeds),
    };

    if (!appendSubmission("freeTrialForm", { ...cleaned })) {
      setSaveError(true);
      return;
    }
    setSaveError(false);
    setSubmitted(cleaned);
    trackEvent("free_trial_submit", { belt: cleaned.beltInterest, timing: cleaned.timingPreference });
  };

  if (submitted) {
    return (
      <div role="status" className="text-center">
        <p className="mb-2 text-lg font-semibold text-primary-black">Thank you!</p>
        <p className="mb-6 text-neutral-mediumGray">
          We&apos;ll contact you within 2 hours via WhatsApp.
        </p>
        <a
          href={getWhatsAppLink(buildInquiryMessage(submitted))}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-12 items-center justify-center rounded-md border-2 border-primary-gold px-6 font-semibold text-primary-black hover:bg-primary-black hover:text-white"
        >
          Send your details on WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <FormField label="Full name" error={errors.firstName?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            aria-describedby={describedBy}
            placeholder="Your full name"
            autoComplete="name"
            invalid={!!errors.firstName}
            {...register("firstName", {
              required: "First name is required",
              minLength: { value: 2, message: "Minimum 2 characters" },
              maxLength: { value: 50, message: "Maximum 50 characters" },
              pattern: { value: NAME_PATTERN, message: "Letters only" },
            })}
          />
        )}
      </FormField>

      <FormField label="Age" error={errors.age?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            type="number"
            inputMode="numeric"
            aria-describedby={describedBy}
            placeholder="Your age"
            invalid={!!errors.age}
            {...register("age", {
              required: "Age is required",
              valueAsNumber: true,
              validate: validateAge,
            })}
          />
        )}
      </FormField>

      {isMinor && (
        <FormField label="Parent or guardian name" error={errors.parentName?.message} required>
          {(id, describedBy) => (
            <Input
              id={id}
              aria-describedby={describedBy}
              placeholder="Parent or guardian name"
              invalid={!!errors.parentName}
              {...register("parentName", {
                validate: (value) =>
                  (value?.trim().length ?? 0) >= 2 || "Parent name is required (minimum 2 characters)",
              })}
            />
          )}
        </FormField>
      )}

      <FormField label="Phone number" error={errors.phone?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            type="tel"
            autoComplete="tel"
            aria-describedby={describedBy}
            placeholder="03001234567"
            invalid={!!errors.phone}
            {...register("phone", {
              required: "Phone number is required",
              validate: validatePhone,
            })}
          />
        )}
      </FormField>

      <FormField label="Email" error={errors.email?.message}>
        {(id, describedBy) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            aria-describedby={describedBy}
            placeholder="your@email.com"
            invalid={!!errors.email}
            {...register("email", { validate: validateEmail })}
          />
        )}
      </FormField>

      <FormField label="Interested belt level" error={errors.beltInterest?.message} required>
        {(id, describedBy) => (
          <Select
            id={id}
            aria-describedby={describedBy}
            invalid={!!errors.beltInterest}
            {...register("beltInterest", { required: "Please select a belt level" })}
          >
            {BELT_LEVELS.map((belt) => (
              <option key={belt} value={belt}>
                {belt}
              </option>
            ))}
          </Select>
        )}
      </FormField>

      <FormField label="Preferred timing" error={errors.timingPreference?.message} required>
        {(id, describedBy) => (
          <Select
            id={id}
            aria-describedby={describedBy}
            invalid={!!errors.timingPreference}
            {...register("timingPreference", { required: "Please select preferred timing" })}
          >
            {TIMINGS.map((timing) => (
              <option key={timing} value={timing}>
                {timing}
              </option>
            ))}
          </Select>
        )}
      </FormField>

      <FormField label="Any special needs? (optional)" error={errors.specialNeeds?.message}>
        {(id, describedBy) => (
          <Textarea
            id={id}
            aria-describedby={describedBy}
            maxLength={200}
            invalid={!!errors.specialNeeds}
            {...register("specialNeeds")}
          />
        )}
      </FormField>

      {saveError && (
        <p role="alert" className="mb-4 text-sm text-primary-red">
          We could not save your request. Please try again, or message us on WhatsApp.
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Sending..." : "Book Free Trial"}
      </Button>
    </form>
  );
}
