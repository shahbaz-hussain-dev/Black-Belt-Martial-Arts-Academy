// Rules follow FORM_SPECIFICATIONS.md. Each validator returns true or an error message.

export const PHONE_PATTERN = /^(\+92|0)[0-9]{10}$/;
export const NAME_PATTERN = /^[a-zA-Z\s]*$/;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function normalizePhone(value: string): string {
  return value.replace(/[\s-]/g, "");
}

export function validatePhone(value: string): true | string {
  return (
    PHONE_PATTERN.test(normalizePhone(value)) ||
    "Enter a valid Pakistan number, e.g. 03001234567 or +923001234567"
  );
}

export function validateAge(value: number): true | string {
  if (Number.isNaN(value)) return "Age is required";
  if (!Number.isInteger(value)) return "Age must be a whole number";
  return (value >= 5 && value <= 100) || "Age must be between 5 and 100";
}

export function validateEmail(value: string | undefined): true | string {
  if (!value) return true;
  return EMAIL_PATTERN.test(value) || "Enter a valid email address";
}
