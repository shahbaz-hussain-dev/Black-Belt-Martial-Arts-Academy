import { forwardRef, useId } from "react";

const CONTROL_CLASSES =
  "w-full rounded-md border border-[#E0E0E0] px-4 py-3 text-base font-body transition-colors duration-normal placeholder:text-[#999] focus:border-primary-gold focus:shadow-[0_0_0_3px_rgba(212,175,55,0.1)] focus:outline-none aria-[invalid=true]:border-primary-red";

type FormFieldProps = {
  label: string;
  error?: string;
  required?: boolean;
  children: (id: string, describedBy: string | undefined) => React.ReactNode;
};

export function FormField({ label, error, required, children }: FormFieldProps) {
  const id = useId();
  const errorId = `${id}-error`;
  const describedBy = error ? errorId : undefined;

  return (
    <div className="mb-4">
      <label htmlFor={id} className="mb-2 block text-sm font-semibold text-neutral-darkGray">
        {label}
        {required && <span className="text-primary-red"> *</span>}
      </label>
      {children(id, describedBy)}
      {error && (
        <p id={errorId} role="alert" className="mt-1 text-[13px] text-primary-red">
          {error}
        </p>
      )}
    </div>
  );
}

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  invalid?: boolean;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { invalid, className = "", ...rest },
  ref,
) {
  return (
    <input
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`${CONTROL_CLASSES} ${className}`}
      {...rest}
    />
  );
});

type SelectProps = React.SelectHTMLAttributes<HTMLSelectElement> & {
  invalid?: boolean;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { invalid, className = "", children, ...rest },
  ref,
) {
  return (
    <select
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`${CONTROL_CLASSES} ${className}`}
      {...rest}
    >
      {children}
    </select>
  );
});

type TextareaProps = React.TextareaHTMLAttributes<HTMLTextAreaElement> & {
  invalid?: boolean;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid, className = "", ...rest },
  ref,
) {
  return (
    <textarea
      ref={ref}
      aria-invalid={invalid || undefined}
      className={`${CONTROL_CLASSES} min-h-28 ${className}`}
      {...rest}
    />
  );
});
