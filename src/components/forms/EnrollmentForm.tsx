"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import Button from "@/components/ui/Button";
import { FormField, Input, Select } from "@/components/ui/Form";
import { BELT_LEVELS } from "@/constants/belts";
import { appendSubmission } from "@/lib/storage";
import { trackEvent } from "@/lib/analytics";
import type { EnrollmentFormData, PaymentMethod, TimingPreference } from "@/types/forms";
import { sanitizeText } from "@/utils/sanitize";
import {
  NAME_PATTERN,
  normalizePhone,
  validateAge,
  validateEmail,
  validatePhone,
} from "@/utils/validation";

const TIMINGS: TimingPreference[] = ["Morning", "Evening", "Weekend"];
const PAYMENT_METHODS: PaymentMethod[] = ["Cash", "Bank Transfer", "Online"];

export default function EnrollmentForm() {
  const [submitted, setSubmitted] = useState(false);
  const [saveError, setSaveError] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    getValues,
    formState: { errors, isSubmitting },
  } = useForm<EnrollmentFormData>({
    mode: "onTouched",
    defaultValues: { beltLevel: "White", batchTiming: "Evening", paymentMethod: "Cash" },
  });

  const age = watch("age");
  const isMinor = Number.isFinite(age) && age < 18;

  const onSubmit = (data: EnrollmentFormData) => {
    const cleaned = {
      ...data,
      fullName: sanitizeText(data.fullName),
      phone: normalizePhone(data.phone),
      parentName: sanitizeText(data.parentName),
      email: sanitizeText(data.email),
      emergencyContact: sanitizeText(data.emergencyContact),
      emergencyPhone: normalizePhone(data.emergencyPhone),
    };

    if (!appendSubmission("enrollmentForm", { ...cleaned })) {
      setSaveError(true);
      return;
    }
    setSaveError(false);
    setSubmitted(true);
    trackEvent("enrollment_submit", { belt: cleaned.beltLevel, payment: cleaned.paymentMethod });
  };

  if (submitted) {
    return (
      <div role="status" className="rounded-md bg-white p-6 text-center shadow-md">
        <p className="mb-2 text-lg font-semibold text-primary-black">Enrollment request received</p>
        <p className="text-neutral-mediumGray">
          The academy will contact you on WhatsApp with fee details and payment instructions.
        </p>
      </div>
    );
  }

  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)} className="rounded-md bg-white p-6 shadow-md">
      <FormField label="Full name" error={errors.fullName?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            autoComplete="name"
            aria-describedby={describedBy}
            invalid={!!errors.fullName}
            {...register("fullName", {
              required: "Full name is required",
              minLength: { value: 3, message: "Minimum 3 characters" },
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
            invalid={!!errors.age}
            {...register("age", { required: "Age is required", valueAsNumber: true, validate: validateAge })}
          />
        )}
      </FormField>

      {isMinor && (
        <FormField label="Parent or guardian name" error={errors.parentName?.message} required>
          {(id, describedBy) => (
            <Input
              id={id}
              aria-describedby={describedBy}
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
            invalid={!!errors.phone}
            {...register("phone", { required: "Phone number is required", validate: validatePhone })}
          />
        )}
      </FormField>

      <FormField label="Email (for your invoice)" error={errors.email?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            type="email"
            autoComplete="email"
            aria-describedby={describedBy}
            invalid={!!errors.email}
            {...register("email", { required: "Email is required", validate: validateEmail })}
          />
        )}
      </FormField>

      <FormField label="Belt level" error={errors.beltLevel?.message} required>
        {(id, describedBy) => (
          <Select
            id={id}
            aria-describedby={describedBy}
            invalid={!!errors.beltLevel}
            {...register("beltLevel", { required: "Please select a belt level" })}
          >
            {BELT_LEVELS.map((belt) => (
              <option key={belt} value={belt}>
                {belt}
              </option>
            ))}
          </Select>
        )}
      </FormField>

      <FormField label="Batch timing" error={errors.batchTiming?.message} required>
        {(id, describedBy) => (
          <Select
            id={id}
            aria-describedby={describedBy}
            invalid={!!errors.batchTiming}
            {...register("batchTiming", { required: "Please select a batch timing" })}
          >
            {TIMINGS.map((timing) => (
              <option key={timing} value={timing}>
                {timing}
              </option>
            ))}
          </Select>
        )}
      </FormField>

      <FormField label="Emergency contact name" error={errors.emergencyContact?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            aria-describedby={describedBy}
            invalid={!!errors.emergencyContact}
            {...register("emergencyContact", {
              required: "Emergency contact name is required",
              minLength: { value: 2, message: "Minimum 2 characters" },
              validate: (value) =>
                value.trim().toLowerCase() !== getValues("fullName")?.trim().toLowerCase() ||
                "Emergency contact must be a different person",
            })}
          />
        )}
      </FormField>

      <FormField label="Emergency contact phone" error={errors.emergencyPhone?.message} required>
        {(id, describedBy) => (
          <Input
            id={id}
            type="tel"
            aria-describedby={describedBy}
            invalid={!!errors.emergencyPhone}
            {...register("emergencyPhone", {
              required: "Emergency contact phone is required",
              validate: validatePhone,
            })}
          />
        )}
      </FormField>

      <fieldset className="mb-4">
        <legend className="mb-2 text-sm font-semibold text-neutral-darkGray">
          Payment method <span className="text-primary-red">*</span>
        </legend>
        <div className="flex flex-wrap gap-4">
          {PAYMENT_METHODS.map((method) => (
            <label key={method} className="inline-flex min-h-12 items-center gap-2">
              <input
                type="radio"
                value={method}
                className="h-5 w-5 accent-primary-gold"
                {...register("paymentMethod", { required: "Please select a payment method" })}
              />
              {method}
            </label>
          ))}
        </div>
        {errors.paymentMethod && (
          <p role="alert" className="mt-1 text-[13px] text-primary-red">
            {errors.paymentMethod.message}
          </p>
        )}
      </fieldset>

      <div className="mb-6">
        <label className="flex min-h-12 items-start gap-3">
          <input
            type="checkbox"
            aria-invalid={!!errors.termsAccepted || undefined}
            className="mt-1 h-5 w-5 accent-primary-gold"
            {...register("termsAccepted", { validate: (value) => value === true || "You must accept the terms to enroll" })}
          />
          <span className="text-sm">I agree to the academy&apos;s terms and conditions.</span>
        </label>
        {errors.termsAccepted && (
          <p role="alert" className="mt-1 text-[13px] text-primary-red">
            {errors.termsAccepted.message}
          </p>
        )}
      </div>

      {saveError && (
        <p role="alert" className="mb-4 text-sm text-primary-red">
          We could not save your enrollment. Please try again, or message us on WhatsApp.
        </p>
      )}

      <Button type="submit" disabled={isSubmitting} className="w-full">
        {isSubmitting ? "Submitting..." : "Submit Enrollment"}
      </Button>
    </form>
  );
}
