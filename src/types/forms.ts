import type { BeltLevel } from "@/constants/belts";

export type TimingPreference = "Morning" | "Evening" | "Weekend";

export type FreeTrialFormData = {
  firstName: string;
  phone: string;
  age: number;
  parentName?: string;
  email?: string;
  beltInterest: BeltLevel;
  timingPreference: TimingPreference;
  specialNeeds?: string;
};

export type ContactFormData = {
  name: string;
  email: string;
  phone?: string;
  message: string;
};

export type PaymentMethod = "Cash" | "Bank Transfer" | "Online";

export type EnrollmentFormData = {
  fullName: string;
  age: number;
  parentName?: string;
  phone: string;
  email: string;
  beltLevel: BeltLevel;
  batchTiming: TimingPreference;
  emergencyContact: string;
  emergencyPhone: string;
  paymentMethod: PaymentMethod;
  termsAccepted: boolean;
};
